{{-- A mentor's review and the work it is about (ReviewModerationResource, "Abrir"). Opening it is recorded in the audit log. --}}
<div class="grid gap-6">
    <x-filament::section heading="A revisão" :description="$minor ? 'O trabalho é de um menor: a pessoa só vê a revisão depois de a aprovares.' : null">
        <p class="font-semibold">{{ $review->mentor_name }} · {{ $review->mentor_role }} · {{ $review->score }}/5</p>
        <p class="mt-1 whitespace-pre-wrap">{{ $review->comment }}</p>
        @if ($review->reported_at)
            <p class="kaye-muted mt-3">Denunciada a {{ $review->reported_at->format('d/m/Y H:i') }} ({{ $review->report_reason }}){{ $review->report_text ? ': '.$review->report_text : '' }}</p>
        @endif
    </x-filament::section>

    <x-filament::section heading="O trabalho revisto">
        <div class="grid gap-4">
            @foreach ($sections as $section)
                <div>
                    <p class="font-semibold">{{ $section['title'] }}</p>
                    @foreach ($section['lines'] as $line)
                        <p class="mt-1 whitespace-pre-wrap">{{ $line }}</p>
                    @endforeach
                </div>
            @endforeach
        </div>
    </x-filament::section>
</div>
