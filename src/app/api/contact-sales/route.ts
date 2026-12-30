import { NextResponse } from 'next/server';

const FREE_DOMAINS = new Set(['gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com', 'icloud.com']);

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const email = String(body?.email || '').trim().toLowerCase();
    const name = String(body?.name || '').trim();
    const company = String(body?.company || '').trim();

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ ok: false, error: 'Enter a valid email address.' }, { status: 400 });
    }
    const domain = email.split('@')[1] || '';
    if (FREE_DOMAINS.has(domain)) {
      return NextResponse.json(
        { ok: false, error: 'Please use your work email address (e.g. you@company.com).' },
        { status: 400 }
      );
    }

    return NextResponse.json({
      ok: true,
      ticketId: `SF-${Math.floor(100000 + Math.random() * 900000)}`,
      receivedAt: new Date().toISOString(),
      summary: { email, name, company, teamSize: body?.teamSize || '', useCase: body?.useCase || '' },
    });
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid request payload.' }, { status: 400 });
  }
}
