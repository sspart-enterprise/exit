// Exit Trade's public API: the plans, the launch list, consultation requests, franchise applications and premium requests. Staff read them at admin.exitstocks.com.
const base = import.meta.env.VITE_TRADE_API ?? 'https://trade.exitstocks.com/svc/users/api/v1';

export async function getPlans() {
  const r = await fetch(`${base}/plans`);
  if (!r.ok) throw new Error(`plans ${r.status}`);
  const plans = (await r.json()).data?.plans;
  if (!Array.isArray(plans)) throw new Error('plans: unexpected answer');
  return plans.filter((p) => p.funded?.capital).sort((a, b) => a.funded.capital - b.funded.capital);
}

/** null when saved, otherwise the message to show. */
export async function send(path, body) {
  try {
    const r = await fetch(`${base}/${path}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    if (r.ok) return null;
    if (r.status === 429) return 'We already have your details. Please try again in a few minutes.';
    return (await r.json().catch(() => ({}))).error?.message ?? "Couldn't send your details. Please call us or use WhatsApp.";
  } catch {
    return "Couldn't send your details. Please check your connection, or call us.";
  }
}

export const validEmail = (v) => /^\S+@\S+\.\S+$/.test(v.trim());
export const validPhone = (v) => /^\+?\d{10,13}$/.test(v.replace(/[\s()-]/g, ''));
