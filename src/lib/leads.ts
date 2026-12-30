import fs from 'node:fs/promises';
import path from 'node:path';

export interface Lead {
  id: string;
  type: 'contact-sales' | 'portal-access';
  email: string;
  name: string;
  company: string;
  teamSize: string;
  useCase: string;
  receivedAt: string;
}

const storePath = () => process.env.LEADS_STORE_PATH || path.join(process.cwd(), 'data', 'leads.jsonl');
// One file per lead that n8n has not confirmed yet. Removed only after n8n answers 2xx.
const pendingDir = () => path.join(path.dirname(storePath()), 'pending');

/** Durable save: every lead goes to the log, and to the pending folder until it is delivered. */
export async function saveLead(lead: Lead): Promise<void> {
  await fs.mkdir(pendingDir(), { recursive: true });
  await fs.writeFile(path.join(pendingDir(), `${lead.id}.json`), JSON.stringify(lead), 'utf8');
  await fs.appendFile(storePath(), JSON.stringify(lead) + '\n', 'utf8');
}

/** Sends one lead to n8n. Returns true only when n8n confirms that the alert was delivered. */
export async function deliverLead(lead: Lead): Promise<boolean> {
  const url = process.env.CONTACT_WEBHOOK_URL?.trim();
  if (!url) return false;
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(lead),
      signal: AbortSignal.timeout(12000),
    });
    if (!res.ok) {
      console.error(`[leads] n8n answered ${res.status} for ${lead.id}; will retry`);
      return false;
    }
    await fs.rm(path.join(pendingDir(), `${lead.id}.json`), { force: true });
    return true;
  } catch (err) {
    console.error(`[leads] n8n unreachable for ${lead.id}; will retry:`, err instanceof Error ? err.message : err);
    return false;
  }
}

let retrying = false;

/** Retries undelivered leads. Leads younger than 30s are skipped: their first attempt may still be running. */
export async function retryPending(): Promise<void> {
  if (retrying || !process.env.CONTACT_WEBHOOK_URL?.trim()) return;
  retrying = true;
  try {
    const files = (await fs.readdir(pendingDir()).catch(() => [] as string[])).filter((f) => f.endsWith('.json'));
    for (const file of files) {
      const lead = await fs
        .readFile(path.join(pendingDir(), file), 'utf8')
        .then((s) => JSON.parse(s) as Lead)
        .catch(() => null);
      if (!lead || Date.now() - Date.parse(lead.receivedAt) < 30_000) continue;
      if (!(await deliverLead(lead))) break; // n8n is down: wait for the next round
    }
  } finally {
    retrying = false;
  }
}
