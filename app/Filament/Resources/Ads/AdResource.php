<?php

namespace App\Filament\Resources\Ads;

use App\Filament\Resources\Ads\Pages\ListAds;
use App\Filament\Resources\MentorWork\MentorWorkResource;
use App\Models\Ad;
use App\Support\AuditLog;
use BackedEnum;
use Filament\Actions\Action;
use Filament\Support\Icons\Heroicon;
use Filament\Tables\Columns\TextColumn;
use UnitEnum;

/**
 * "Formações e ofertas" (ADR 0030): the ads of institutions and mentors, with a link to their own site. An editor
 * checks who announces, opens the link and reads the text before publishing; refusing or taking down leaves a note
 * they read. The text never changes here, and nothing paid makes an ad come first.
 *
 * @extends MentorWorkResource<Ad>
 */
class AdResource extends MentorWorkResource
{
    protected static ?string $model = Ad::class;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::Megaphone;

    protected static string|UnitEnum|null $navigationGroup = 'Moderação';

    protected static ?int $navigationSort = 7;

    protected static ?string $modelLabel = 'anúncio';

    protected static ?string $pluralModelLabel = 'anúncios';

    protected static ?string $slug = 'anuncios';

    protected static function states(): array
    {
        return [Ad::RECEIVED => 'À espera', Ad::PUBLISHED => 'Publicado', Ad::REFUSED => 'Recusado'];
    }

    protected static function extraColumns(): array
    {
        return [
            TextColumn::make('institution.name')->label('Instituição')->placeholder('—'),
            TextColumn::make('url')->label('Ligação')->url(fn (Ad $record): string => $record->url, shouldOpenInNewTab: true)->limit(40),
            TextColumn::make('ends_on')->label('Até')->date('d/m/Y'),
        ];
    }

    protected static function actions(): array
    {
        return [
            Action::make('publish')->label('Publicar')->icon(Heroicon::Check)
                ->visible(fn (Ad $record): bool => $record->status === Ad::RECEIVED)
                ->requiresConfirmation()
                ->modalDescription(fn (Ad $record): string => "{$record->body} — {$record->url}")
                ->authorize(fn (Ad $record): bool => self::canDecide($record))
                ->action(function (Ad $record): void {
                    $record->forceFill(['status' => Ad::PUBLISHED, 'published_at' => now(), 'note' => null] + self::decided())->save();
                    AuditLog::admin('ad_published', $record);
                }),
            self::refusalAction('refuse', 'Recusar', Ad::RECEIVED, Ad::REFUSED, 'ad_refused'),
            self::refusalAction('takeDown', 'Retirar', Ad::PUBLISHED, Ad::REFUSED, 'ad_taken_down', ['published_at' => null]),
        ];
    }

    public static function getPages(): array
    {
        return ['index' => ListAds::route('/')];
    }
}
