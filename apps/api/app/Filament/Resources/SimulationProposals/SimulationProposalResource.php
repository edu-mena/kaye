<?php

namespace App\Filament\Resources\SimulationProposals;

use App\Enums\ContentStatus;
use App\Filament\Resources\MentorWork\MentorWorkResource;
use App\Filament\Resources\SimulationProposals\Pages\ListSimulationProposals;
use App\Models\Agent;
use App\Models\Mentor;
use App\Models\Simulation;
use App\Models\SimulationProposal;
use App\Support\AuditLog;
use BackedEnum;
use Filament\Actions\Action;
use Filament\Forms\Components\Select;
use Filament\Notifications\Notification;
use Filament\Support\Enums\Width;
use Filament\Support\Icons\Heroicon;
use Illuminate\Contracts\View\View;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use UnitEnum;

/**
 * The working days the mentors propose (ADR 0030): read one, then accept it, which writes a draft simulation with
 * the mentor as its author (a reviewer publishes it, and the agent with it), or refuse it with a note the mentor
 * reads. The text never changes here: what needs changing, the editor does in the simulation.
 *
 * @extends MentorWorkResource<SimulationProposal>
 */
class SimulationProposalResource extends MentorWorkResource
{
    protected static ?string $model = SimulationProposal::class;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::LightBulb;

    protected static string|UnitEnum|null $navigationGroup = 'Carreiras';

    protected static ?int $navigationSort = 11;

    protected static ?string $modelLabel = 'proposta de simulação';

    protected static ?string $pluralModelLabel = 'propostas de simulações';

    protected static ?string $slug = 'propostas-de-simulacoes';

    /** The 13 areas of the Mercado, as an agent has one. */
    private const AREAS = [
        'technology' => 'Tecnologia', 'engineering' => 'Engenharia', 'oil_mining' => 'Petróleo e minas', 'health' => 'Saúde',
        'education' => 'Educação', 'business' => 'Negócios', 'legal' => 'Direito', 'public' => 'Estado',
        'communication' => 'Comunicação', 'agriculture' => 'Agricultura e ambiente', 'hospitality' => 'Hotelaria',
        'logistics' => 'Logística', 'sciences' => 'Ciências',
    ];

    protected static function states(): array
    {
        return [SimulationProposal::RECEIVED => 'À espera', SimulationProposal::ACCEPTED => 'Aceite', SimulationProposal::REFUSED => 'Recusada'];
    }

    protected static function actions(): array
    {
        return [
            Action::make('open')->label('Ler')->icon(Heroicon::Eye)
                ->modalHeading(fn (SimulationProposal $record): string => $record->title)
                ->modalWidth(Width::FourExtraLarge)
                ->modalSubmitAction(false)->modalCancelActionLabel('Fechar')
                ->authorize(fn (SimulationProposal $record): bool => Auth::user()?->can('view', $record) ?? false)
                ->modalContent(fn (SimulationProposal $record): View => view('filament.simulations.proposal', ['proposal' => $record])),
            Action::make('accept')->label('Aceitar')->icon(Heroicon::Check)
                ->visible(fn (SimulationProposal $record): bool => $record->status === SimulationProposal::RECEIVED)
                ->modalDescription('Cria uma simulação em rascunho, com o mentor como autor (um agente em rascunho). Um revisor publica as duas. O texto é só em português: as outras línguas vêm depois.')
                ->schema([Select::make('area')->label('Área do mentor (para o agente)')->options(self::AREAS)->required()])
                ->authorize(fn (SimulationProposal $record): bool => self::canDecide($record))
                ->action(function (SimulationProposal $record, array $data): void {
                    $area = is_string($data['area'] ?? null) ? $data['area'] : '';
                    if (! array_key_exists($area, self::AREAS)) {
                        return;
                    }
                    $simulation = self::accept($record, $area);
                    Notification::make()->title("Simulação criada em rascunho: {$simulation->slug}")->success()->send();
                }),
            self::refusalAction('refuse', 'Recusar', SimulationProposal::RECEIVED, SimulationProposal::REFUSED, 'simulation_proposal_refused'),
        ];
    }

    public static function getPages(): array
    {
        return ['index' => ListSimulationProposals::route('/')];
    }

    /**
     * A draft simulation with the mentor as author. The mentor's agent is reused when there is one by that name and
     * role; otherwise it is written from what the mentor consented to (name, role, company, photo), as a draft.
     */
    private static function accept(SimulationProposal $proposal, string $area): Simulation
    {
        return DB::transaction(function () use ($proposal, $area): Simulation {
            // The list loads only a few columns of the mentor: the agent needs all of what they consented to.
            $mentor = Mentor::query()->findOrFail($proposal->mentor_id);
            $agent = Agent::query()->where('name', $mentor->name)->where('role', $mentor->role)->first()
                ?? Agent::query()->create([
                    'slug' => self::freeSlug(Agent::class, $mentor->name),
                    'status' => ContentStatus::Draft,
                    'name' => $mentor->name,
                    'role' => $mentor->role,
                    'area' => $area,
                    'verified_by' => Auth::user()->name ?? 'Equipa Kayé',
                    'verified_at' => now()->toDateString(),
                    'company' => $mentor->company,
                    'photo' => $mentor->photo,
                    'consent_at' => $mentor->consent_at,
                ]);
            $simulation = Simulation::query()->create([
                'slug' => self::freeSlug(Simulation::class, $proposal->title),
                'status' => ContentStatus::Draft,
                'career_id' => $proposal->career_id,
                'agent_id' => $agent->getKey(),
                'title' => ['pt' => $proposal->title],
                'intro' => ['pt' => $proposal->intro],
                'minutes' => $proposal->minutes,
                'moments' => ['pt' => $proposal->moments],
                'asks' => ['pt' => $proposal->asks],
                'next_steps' => ['pt' => $proposal->next_steps],
                'example' => false,
                'languages' => ['pt'],
            ]);
            $proposal->forceFill([
                'status' => SimulationProposal::ACCEPTED,
                'simulation_id' => $simulation->getKey(),
                'note' => null,
            ] + self::decided())->save();
            AuditLog::admin('simulation_proposal_accepted', $proposal, ['simulation_id' => $simulation->id]);

            return $simulation;
        });
    }

    /**
     * @param  class-string<Model>  $model
     */
    private static function freeSlug(string $model, string $text): string
    {
        $base = Str::limit(Str::slug($text) ?: 'simulacao', 150, '');
        $slug = $base;
        for ($number = 2; $model::query()->withoutGlobalScopes()->where('slug', $slug)->exists(); $number++) {
            $slug = "{$base}-{$number}";
        }

        return $slug;
    }
}
