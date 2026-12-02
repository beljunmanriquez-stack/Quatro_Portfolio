'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabase'; // Or relative path like '../../lib/supabase'

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState('UI/UX & Web Design');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('idle'); // 'idle' | 'loading' | 'success' | 'error'

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus('loading');

    const { error } = await supabase
      .from('inquiries')
      .insert([
        {
          name,
          email,
          service,
          message,
        },
      ]);

    if (error) {
      console.error('Supabase insert error:', error.message);
      setStatus('error');
      return;
    }

    setStatus('success');
    setName('');
    setEmail('');
    setService('UI/UX & Web Design');
    setMessage('');
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="e.g. Alex Reyes"
        required
      />
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="alex@company.com"
        required
      />
      <select value={service} onChange={(e) => setService(e.target.value)}>
        <option value="UI/UX & Web Design">UI/UX & Web Design</option>
        <option value="Next.js Web Development">Next.js Web Development</option>
        <option value="Brand Identity & Vector Art">Brand Identity & Vector Art</option>
        <option value="Graphic & Social Media Assets">Graphic & Social Media Assets</option>
      </select>
      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Tell us about your timeline, goals, and deliverables..."
        required
      />

      <button type="submit" disabled={status === 'loading'}>
        {status === 'loading' ? 'Sending...' : 'Send Inquiry'}
      </button>

      {status === 'success' && <p>Inquiry sent! We will respond within 24 hours.</p>}
      {status === 'error' && <p>Something went wrong. Please try again.</p>}
    </form>
  );
}