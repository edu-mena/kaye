<?php

namespace App\Console\Commands;

use App\Support\NewsCollector;
use Illuminate\Console\Command;

/**
 * Applies today's collection rules (config/news.php) to the news already collected. Only reports unless --apply.
 */
class TidyNews extends Command
{
    protected $signature = 'kaye:tidy-news {--apply : Delete what would not enter now and fix the links (without it, only reports)}';

    protected $description = 'Re-check the collected news with the current sources, sections and words';

    public function handle(NewsCollector $collector): int
    {
        $apply = (bool) $this->option('apply');
        $result = $collector->tidy($apply);
        foreach ($result['removed'] as $title) {
            $this->line(($apply ? 'Deleted: ' : 'Would delete: ').$title);
        }
        $this->info(sprintf('%s %d, %s %d.', $apply ? 'Deleted' : 'To delete', count($result['removed']), $apply ? 'updated' : 'to update', $result['updated']));

        return self::SUCCESS;
    }
}
