@component('mail.html::layout')
    @slot('header')
        <h1>{{ config('app.name') }}</h1>
    @endslot

    {{ $slot }}

    @isset($subcopy)
        @slot('subcopy')
            {{ $subcopy }}
        @endslot
    @endisset

    @isset($footer)
        @slot('footer')
            {{ $footer }}
        @endslot
    @endisset
@endcomponent
