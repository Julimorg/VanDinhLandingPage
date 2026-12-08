export interface ContactPayload {
  name: string;
  phone: string;
  interest?: string;
  message?: string;
}

/**
 * Placeholder: simulate a network call.
 * Replace with a real endpoint (Google Sheet / Zalo OA / backend) when available.
 */
export async function sendContact(payload: ContactPayload): Promise<{ ok: true }> {
  console.warn('[contact] payload (not sent anywhere yet):', payload);
  await new Promise((r) => setTimeout(r, 800));
  return { ok: true };
}
