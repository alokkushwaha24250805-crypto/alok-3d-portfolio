'use client';

import { useState } from 'react';
import { submitContact } from './actions';

export default function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('loading');
    const form = e.currentTarget;
    const formData = new FormData(form);
    const res = await submitContact(formData);

    if (res.success) {
      setStatus('success');
      form.reset();
    } else {
      setStatus('error');
      setErrorMsg(res.error || 'Something went wrong.');
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <input
          name="name"
          required
          placeholder="Your Name"
          className="rounded-lg border border-white/10 bg-zinc-900 px-4 py-3 text-sm text-white placeholder-zinc-500 focus:border-indigo-500 focus:outline-none"
        />
        <input
          name="email"
          type="email"
          required
          placeholder="Your Email"
          className="rounded-lg border border-white/10 bg-zinc-900 px-4 py-3 text-sm text-white placeholder-zinc-500 focus:border-indigo-500 focus:outline-none"
        />
      </div>
      <input
        name="subject"
        required
        placeholder="Subject"
        className="w-full rounded-lg border border-white/10 bg-zinc-900 px-4 py-3 text-sm text-white placeholder-zinc-500 focus:border-indigo-500 focus:outline-none"
      />
      <textarea
        name="message"
        rows={4}
        required
        placeholder="Your Message (minimum 10 characters)..."
        className="w-full rounded-lg border border-white/10 bg-zinc-900 px-4 py-3 text-sm text-white placeholder-zinc-500 focus:border-indigo-500 focus:outline-none"
      />
      <button
        type="submit"
        disabled={status === 'loading'}
        className="rounded-lg bg-indigo-600 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-500 disabled:opacity-50 transition"
      >
        {status === 'loading' ? 'Sending...' : 'Send Message'}
      </button>

      {status === 'success' && (
        <p className="text-sm text-emerald-400">Message saved to Supabase! Check your Table Editor.</p>
      )}
      {status === 'error' && <p className="text-sm text-red-400">{errorMsg}</p>}
    </form>
  );
}