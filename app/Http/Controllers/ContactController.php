<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class ContactController extends Controller
{
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'message' => 'required|string|max:1000',
        ]);

        $contacts = $this->getContacts();
        $contacts[] = array_merge($validated, [
            'id' => uniqid(),
            'created_at' => now()->toDateTimeString(),
        ]);

        Storage::put('contacts.json', json_encode($contacts, JSON_PRETTY_PRINT));

        return back()->with('success', 'Thank you for your message! I will get back to you soon.');
    }

    private function getContacts(): array
    {
        if (! Storage::exists('contacts.json')) {
            return [];
        }

        return json_decode(Storage::get('contacts.json'), true) ?? [];
    }
}
