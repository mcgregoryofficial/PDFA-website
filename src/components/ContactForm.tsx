'use client';

import { useEffect, useState } from 'react';
import { ORG } from '@/data/org';

const TOPICS = [
  'Experimental collaboration',
  'Mentorship',
  'Tools, compute or platform access',
  'Joining PDFA as a student',
  'Media or speaking request',
  'Something else',
];

/**
 * The form opens the visitor's own mail app with everything filled in, and offers the text to
 * copy as a fallback. No mail service, no API key, no custom domain, no account — nothing here
 * costs anything to run, and it works on a purely static host.
 *
 * (A server-side version lives at src/app/api/contact/route.ts. It needs a paid sending domain,
 * so it is not used. Leave it there in case PDFA ever wants it.)
 */
export default function ContactForm() {
  const [topic, setTopic] = useState(TOPICS[0]);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get('topic');
    if (!t) return;
    const match = TOPICS.find((x) => x.toLowerCase().includes(t.toLowerCase().split(' ')[0]));
    if (match) setTopic(match);
  }, []);

  const compose = (form: HTMLFormElement) => {
    const d = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    const body = [
      `Name: ${d.name || ''}`,
      `Email: ${d.email || ''}`,
      d.organisation ? `Organisation: ${d.organisation}` : '',
      '',
      d.message || '',
    ]
      .filter((l) => l !== null)
      .join('\n');
    return { subject: `PDFA enquiry: ${d.topic || 'general'}`, body };
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const { subject, body } = compose(e.currentTarget);
    window.location.href = `mailto:${ORG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const onCopy = async (e: React.MouseEvent<HTMLButtonElement>) => {
    const form = e.currentTarget.closest('form');
    if (!form) return;
    const { subject, body } = compose(form);
    try {
      await navigator.clipboard.writeText(`To: ${ORG.email}\nSubject: ${subject}\n\n${body}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className="card space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-[0.72rem] uppercase tracking-wider text-sand/55">Your name</span>
          <input name="name" required maxLength={120} className="field" autoComplete="name" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-[0.72rem] uppercase tracking-wider text-sand/55">Email</span>
          <input name="email" type="email" required maxLength={200} className="field" autoComplete="email" />
        </label>
      </div>

      <label className="block">
        <span className="mb-1.5 block text-[0.72rem] uppercase tracking-wider text-sand/55">
          Organisation <span className="normal-case text-sand/35">(optional)</span>
        </span>
        <input name="organisation" maxLength={160} className="field" autoComplete="organization" />
      </label>

      <label className="block">
        <span className="mb-1.5 block text-[0.72rem] uppercase tracking-wider text-sand/55">What is this about?</span>
        <select name="topic" value={topic} onChange={(e) => setTopic(e.target.value)} className="field">
          {TOPICS.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </label>

      <label className="block">
        <span className="mb-1.5 block text-[0.72rem] uppercase tracking-wider text-sand/55">Message</span>
        <textarea name="message" required rows={6} maxLength={4000} className="field resize-y" />
      </label>

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <button type="submit" className="btn-primary">
          Open in my email app
        </button>
        <button type="button" onClick={onCopy} className="btn-ghost">
          {copied ? 'Copied' : 'Copy message'}
        </button>
      </div>

      <p className="text-[0.75rem] leading-relaxed text-sand/45">
        Either option sends it to{' '}
        <a className="link" href={`mailto:${ORG.email}`}>
          {ORG.email}
        </a>
        . Nothing is submitted to this website and nothing is stored here.
      </p>
    </form>
  );
}
