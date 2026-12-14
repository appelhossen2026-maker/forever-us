// Password lock for the whole site (Cloudflare Pages Functions)
export async function onRequest(context) {
  const { request, env, next } = context;
  const user = env.SITE_USER, pass = env.SITE_PASS;
  if (!user || !pass) return new Response('Site is not configured yet.', { status: 503 });
  const h = request.headers.get('Authorization') || '';
  if (h.startsWith('Basic ')) {
    let dec = '';
    try { dec = atob(h.slice(6)); } catch (e) {}
    const i = dec.indexOf(':');
    if (i > -1 && same(dec.slice(0, i), user) && same(dec.slice(i + 1), pass)) return next();
  }
  return new Response('Password required', {
    status: 401,
    headers: { 'WWW-Authenticate': 'Basic realm="Private", charset="UTF-8"', 'Cache-Control': 'no-store' }
  });
}
function same(a, b) {
  if (a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}
