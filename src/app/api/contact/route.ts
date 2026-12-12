import { NextResponse } from 'next/server';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// Very small in-memory rate limit. Good enough to stop casual abuse of a low-traffic
// contact form; it resets on cold start, which is acceptable here. Swap for Upstash or a
// Supabase table if the form ever gets real volume.
const HITS = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;

function limited(ip: string) {
  const now = Date.now();
  const recent = (HITS.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  HITS.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

function clean(v: unknown, max: number) {
  return typeof v === 'string' ? v.trim().slice(0, max) : '';
}

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] as string,
  );
}

export async function POST(req: Request) {
  const ip =
    req.headers.get('x-forwarded-for')?.split(',')[0].trim() ||
    req.headers.get('x-real-ip') ||
    'unknown';

  if (limited(ip)) {
    return NextResponse.json(
      { error: 'Too many messages from this connection. Try again in a few minutes.' },
      { status: 429 },
    );
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Malformed request.' }, { status: 400 });
  }

  // Honeypot: a real person never fills this in.
  if (clean(body.company_website, 50)) {
    return NextResponse.json({ ok: true });
  }

  const name = clean(body.name, 120);
  const email = clean(body.email, 200);
  const organisation = clean(body.organisation, 160);
  const topic = clean(body.topic, 80);
  const message = clean(body.message, 4000);

  if (!name || !email || !message) {
    return NextResponse.json({ error: 'Name, email and message are all required.' }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return NextResponse.json({ error: 'That email address does not look valid.' }, { status: 400 });
  }

  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  const key = process.env.RESEND_API_KEY;

  if (!key || !to || !from) {
    console.error('Contact form is not configured: RESEND_API_KEY, CONTACT_TO_EMAIL or CONTACT_FROM_EMAIL is missing.');
    return NextResponse.json(
      { error: 'The contact form is not configured on this deployment yet.' },
      { status: 503 },
    );
  }

  const html = `
    <h2>New enquiry from the PDFA website</h2>
    <p><strong>Name:</strong> ${escapeHtml(name)}</p>
    <p><strong>Email:</strong> ${escapeHtml(email)}</p>
    <p><strong>Organisation:</strong> ${escapeHtml(organisation) || '—'}</p>
    <p><strong>Topic:</strong> ${escapeHtml(topic) || '—'}</p>
    <hr>
    <p style="white-space:pre-wrap">${escapeHtml(message)}</p>
  `;

  try {
    const { Resend } = await import('resend');
    const resend = new Resend(key);
    const { error } = await resend.emails.send({
      from,
      to: [to],
      replyTo: email,
      subject: `PDFA website: ${topic || 'enquiry'} — ${name}`,
      html,
    });
    if (error) throw new Error(error.message);
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error('Contact form send failed:', e);
    return NextResponse.json(
      { error: 'The message could not be sent. Please email us directly.' },
      { status: 502 },
    );
  }
}
