<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class JobFailedNotification extends Mailable
{
    use Queueable, SerializesModels;

    public $subject;
    public $error;
    public $userName;
    public $data;

    /**
     * Create a new message instance.
     */
    public function __construct($subject, $error, $userName, $data)
    {
        $this->subject = $subject;
        $this->error = $error;
        $this->userName = $userName;
        $this->data = $data;
    }

    /**
     * Get the message envelope.
     */
    public function envelope(): Envelope
    {
        return new Envelope(
            subject: $this->subject ?: 'Job Failed: MultiSeasons',
        );
    }

    /**
     * Get the message content definition.
     */
    public function content(): Content
    {
        return new Content(
            view: 'emails.job-failed',
            with: [
                'error' => $this->error,
                'userName' => $this->userName,
                'data' => $this->data,
                'time' => now()->format('Y-m-d H-i-s')
            ],
        );
    }

    /**
     * Get the attachments for the message.
     *
     * @return array<int, \Illuminate\Mail\Mailables\Attachment>
     */
    public function attachments(): array
    {
        return [];
    }
}
