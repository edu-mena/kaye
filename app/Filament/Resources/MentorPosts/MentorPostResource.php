<?php

namespace App\Filament\Resources\MentorPosts;

use App\Filament\Resources\MentorPosts\Pages\ListMentorPosts;
use App\Filament\Resources\MentorWork\MentorWorkResource;
use App\Models\MentorPost;
use App\Support\AuditLog;
use BackedEnum;
use Filament\Actions\Action;
use Filament\Support\Icons\Heroicon;
use Filament\Tables\Columns\TextColumn;
use UnitEnum;

/**
 * The mentors' posts (ADR 0030): an editor reads each one before anyone else does, then publishes it or refuses it
 * with a note the mentor reads. A published post can be taken down the same way. The text never changes here.
 *
 * @extends MentorWorkResource<MentorPost>
 */
class MentorPostResource extends MentorWorkResource
{
    protected static ?string $model = MentorPost::class;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::Megaphone;

    protected static string|UnitEnum|null $navigationGroup = 'Moderação';

    protected static ?int $navigationSort = 6;

    protected static ?string $modelLabel = 'publicação de mentor';

    protected static ?string $pluralModelLabel = 'publicações de mentores';

    protected static ?string $slug = 'publicacoes-de-mentores';

    protected static function states(): array
    {
        return [MentorPost::RECEIVED => 'À espera', MentorPost::PUBLISHED => 'Publicada', MentorPost::REFUSED => 'Recusada'];
    }

    protected static function extraColumns(): array
    {
        return [TextColumn::make('body')->label('Texto')->wrap()->limit(200)];
    }

    protected static function actions(): array
    {
        return [
            Action::make('publish')->label('Publicar')->icon(Heroicon::Check)
                ->visible(fn (MentorPost $record): bool => $record->status === MentorPost::RECEIVED)
                ->requiresConfirmation()
                ->modalDescription(fn (MentorPost $record): string => $record->body)
                ->authorize(fn (MentorPost $record): bool => self::canDecide($record))
                ->action(function (MentorPost $record): void {
                    $record->forceFill(['status' => MentorPost::PUBLISHED, 'published_at' => now(), 'note' => null] + self::decided())->save();
                    AuditLog::admin('mentor_post_published', $record);
                }),
            self::refusalAction('refuse', 'Recusar', MentorPost::RECEIVED, MentorPost::REFUSED, 'mentor_post_refused'),
            // Taken down after publishing: it leaves the app, and the mentor reads why.
            self::refusalAction('takeDown', 'Retirar', MentorPost::PUBLISHED, MentorPost::REFUSED, 'mentor_post_taken_down', ['published_at' => null]),
        ];
    }

    public static function getPages(): array
    {
        return ['index' => ListMentorPosts::route('/')];
    }
}
