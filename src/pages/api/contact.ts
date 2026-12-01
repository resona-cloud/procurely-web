export const prerender = false;

import type { APIRoute } from 'astro';
import { Resend } from 'resend';

const CONTACT_TO = 'info@procurely.io';
const CONTACT_FROM = import.meta.env.CONTACT_FROM_EMAIL || process.env.CONTACT_FROM_EMAIL || 'Procurely <onboarding@resend.dev>';

export const POST: APIRoute = async ({ request }) => {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return new Response(JSON.stringify({ error: 'Invalid request body' }), { status: 400 });
  }

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const company = typeof body.company === 'string' ? body.company.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';
  const honeypot = typeof body.website === 'string' ? body.website.trim() : '';

  // A real visitor never sees the hidden "website" field. Answer as if it worked so a bot learns nothing.
  if (honeypot) {
    return new Response(JSON.stringify({ ok: true }), { status: 200 });
  }

  if (!name || !email || !message) {
    return new Response(JSON.stringify({ error: 'Name, email, and message are required' }), { status: 400 });
  }

  const emailLooksValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!emailLooksValid || name.length > 200 || email.length > 320 || company.length > 200 || message.length > 5000) {
    return new Response(JSON.stringify({ error: 'Please check your details and try again' }), { status: 400 });
  }

  const apiKey = import.meta.env.RESEND_API_KEY || process.env.RESEND_API_KEY;
  if (!apiKey) {
    return new Response(JSON.stringify({ error: 'Contact form is not configured yet' }), { status: 503 });
  }

  const resend = new Resend(apiKey);

  const { error } = await resend.emails.send({
    from: CONTACT_FROM,
    to: CONTACT_TO,
    replyTo: email,
    subject: `New contact form submission from ${name}`,
    text: [
      `Name: ${name}`,
      `Email: ${email}`,
      company ? `Company: ${company}` : null,
      '',
      message,
    ].filter(Boolean).join('\n'),
  });

  if (error) {
    return new Response(JSON.stringify({ error: 'Failed to send message' }), { status: 502 });
  }

  return new Response(JSON.stringify({ ok: true }), { status: 200 });
};
