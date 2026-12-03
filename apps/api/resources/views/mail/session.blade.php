<x-mail::message>
# {{ __('notices.session.heading', [], $locale) }}

{{ $body }}

<x-mail::button :url="$url">
{{ __('notices.session.action', [], $locale) }}
</x-mail::button>

@include('mail.footer')
</x-mail::message>
