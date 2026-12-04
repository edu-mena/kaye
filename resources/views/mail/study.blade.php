<x-mail::message>
# {{ __('notices.study.heading', [], $locale) }}

{{ $body }}

<x-mail::button :url="$url">
{{ __('notices.study.action', [], $locale) }}
</x-mail::button>

{{ __('notices.study.stop_hint', [], $locale) }}

@include('mail.footer')
</x-mail::message>
