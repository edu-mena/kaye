<x-mail::message>
# {{ __('notices.plan.heading', [], $locale) }}

{{ $body }}

<x-mail::button :url="$url">
{{ __('notices.plan.action', [], $locale) }}
</x-mail::button>

{{ __('notices.plan.stop_hint', [], $locale) }} [{{ __('notices.plan.stop', [], $locale) }}]({{ $url }})

@include('mail.footer')
</x-mail::message>
