{{-- A working day proposed by a mentor (SimulationProposalResource, "Ler"). --}}
<div class="grid gap-6">
    <x-filament::section heading="Quem propõe" :description="$proposal->minutes.' minutos'">
        <p class="font-semibold">{{ $proposal->mentor->name }} · {{ $proposal->mentor->role }}</p>
        <p class="mt-1 whitespace-pre-wrap">{{ $proposal->intro }}</p>
        @if ($proposal->note)
            <p class="kaye-muted mt-2">Nota da equipa: {{ $proposal->note }}</p>
        @endif
    </x-filament::section>

    <x-filament::section heading="Os momentos">
        <ol class="grid gap-4">
            @foreach ($proposal->moments as $moment)
                <li>
                    <p class="font-semibold">{{ $moment['time'] ?? '' }} · {{ $moment['title'] ?? '' }}</p>
                    <p class="mt-1 whitespace-pre-wrap">{{ $moment['text'] ?? '' }}</p>
                    @if (! empty($moment['decision']))
                        <div class="mt-2 border-l-2 pl-3">
                            <p class="font-semibold">{{ $moment['decision']['question'] ?? '' }}</p>
                            <ul class="mt-1 grid gap-2">
                                @foreach ($moment['decision']['options'] ?? [] as $option)
                                    <li>
                                        <p>{{ $option['text'] ?? '' }}</p>
                                        <p class="kaye-muted">→ {{ $option['result'] ?? '' }}</p>
                                        <p class="kaye-muted">Porquê: {{ $option['why'] ?? '' }}</p>
                                    </li>
                                @endforeach
                            </ul>
                        </div>
                    @endif
                </li>
            @endforeach
        </ol>
    </x-filament::section>

    <x-filament::section heading="O que a profissão pede e o passo seguinte">
        <ul class="list-disc pl-5">
            @foreach ($proposal->asks as $ask)
                <li>{{ $ask }}</li>
            @endforeach
        </ul>
        <ul class="mt-3 list-disc pl-5">
            @foreach ($proposal->next_steps as $step)
                <li>{{ $step['kind'] ?? '' }}: {{ $step['text'] ?? '' }}</li>
            @endforeach
        </ul>
    </x-filament::section>
</div>
