import { randomBytes } from 'node:crypto';
import { NextResponse } from 'next/server';
import { deliverLead, saveLead, type Lead } from '@/lib/leads';

const MAX_BODY_BYTES = 16 * 1024;
const WINDOW_MS = 10 * 60_000;
const MAX_PER_IP = 5;
const MAX_TOTAL = 60;

// In memory is enough: the site runs as a single container.
const hits = new Map<string, number[]>();

function allow(key: string, max: number): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= max) return false;
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) for (const [k, v] of hits) if (now - v[v.length - 1] >= WINDOW_MS) hits.delete(k);
  return true;
}

/** Reads the body but stops as soon as it is larger than allowed. */
async function readLimited(req: Request): Promise<string | null> {
  if (Number(req.headers.get('content-length') || 0) > MAX_BODY_BYTES) return null;
  const reader = req.body?.getReader();
  if (!reader) return '';
  const chunks: Uint8Array[] = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.length;
    if (size > MAX_BODY_BYTES) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }
  return Buffer.concat(chunks).toString('utf8');
}

const fail = (error: string, status: number) => NextResponse.json({ ok: false, error }, { status });
const text = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

export async function POST(req: Request) {
  const raw = await readLimited(req);
  if (raw === null) return fail('Your message is too long. Please shorten it.', 413);

  let body: Record<string, unknown>;
  try {
    body = JSON.parse(raw);
    if (!body || typeof body !== 'object') throw new Error('not an object');
  } catch {
    return fail('Invalid request.', 400);
  }

  const type = body.type === 'portal-access' ? 'portal-access' : 'contact-sales';
  const email = text(body.email, 254).toLowerCase();
  const name = text(body.name, 120);
  const company = text(body.company, 160);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail('Enter a valid email address.', 400);
  if (type === 'contact-sales' && (!name || !company)) return fail('Please enter your name and company or project.', 400);

  // Caddy sets this header; the last entry is the address it saw itself.
  const ip = req.headers.get('x-forwarded-for')?.split(',').pop()?.trim() || 'unknown';
  if (!allow(`ip:${ip}`, MAX_PER_IP) || !allow('total', MAX_TOTAL)) {
    return fail('Too many requests. Please try again in a few minutes.', 429);
  }

  const lead: Lead = {
    id: `SF-${randomBytes(4).toString('hex').toUpperCase()}`,
    type,
    email,
    name,
    company,
    teamSize: text(body.teamSize, 20),
    useCase: text(body.useCase, 3000),
    receivedAt: new Date().toISOString(),
  };

  try {
    await saveLead(lead);
  } catch (err) {
    console.error('[contact-sales] Could not save lead:', err);
    return fail('Unable to save your request. Please try again.', 500);
  }
  // Already saved. If n8n is down, the retry loop (src/instrumentation.ts) delivers it later.
  await deliverLead(lead);
  return NextResponse.json({ ok: true, ticketId: lead.id, receivedAt: lead.receivedAt });
}
