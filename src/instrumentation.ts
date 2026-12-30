/** Runs once when the server starts: keeps retrying leads that n8n has not confirmed. */
export async function register() {
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    const { retryPending } = await import('./lib/leads');
    setInterval(() => void retryPending(), Number(process.env.LEADS_RETRY_MS) || 60_000).unref();
  }
}
