@component('mail.html::message')
# Failed adding to report

**User:** {{ $userName }}
**Failed At:** {{ $time }}

## Error Details
```plaintext
{{ $error }}

## Job Data
<pre>{{ print_r($data, true) }}</pre>

@component('mail.html::button', ['url' => url('/')])
Return to App
@endcomponent

Thanks,<br>
{{ config('app.name') }}
@endcomponent
