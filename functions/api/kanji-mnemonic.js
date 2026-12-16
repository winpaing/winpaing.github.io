// Cloudflare Pages Function: POST /api/kanji-mnemonic
// Breaks a kanji word into radicals/components + a Burmese mnemonic story.
// Key stays server-side in env.NVIDIA_API_KEY (Cloudflare secret).

// Best-effort per-IP rate limit via Cache API (per colo).
async function rateLimited(request, limit) {
  try {
    const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
    const bucket = Math.floor(Date.now() / 600000); // 10 min
    const key = new Request('https://rate-limit.local/' + new URL(request.url).pathname + '/' + ip + '/' + bucket);
    const cache = caches.default;
    const hit = await cache.match(key);
    const count = hit ? parseInt(await hit.text(), 10) || 0 : 0;
    if (count >= limit) return true;
    await cache.put(key, new Response(String(count + 1), { headers: { 'Cache-Control': 'max-age=600' } }));
    return false;
  } catch (e) { return false; }
}

export async function onRequestPost(context) {
  const { request, env } = context;
  const json = (obj, status = 200) =>
    new Response(JSON.stringify(obj), {
      status,
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
    });

  // Same-origin only
  const origin = request.headers.get('Origin');
  if (!origin) return json(403, { error: 'forbidden_origin' });
  if (await rateLimited(request, 20)) return json(429, { error: 'rate_limited' });
  if (origin) {
    try {
      if (new URL(origin).host !== new URL(request.url).host) {
        return json({ error: 'forbidden' }, 403);
      }
    } catch {
      return json({ error: 'forbidden' }, 403);
    }
  }

  if (!env.NVIDIA_API_KEY) {
    return json(
      { error: 'key_not_configured', message: 'NVIDIA_API_KEY secret is not set in Cloudflare Pages yet.' },
      503
    );
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: 'bad_request' }, 400);
  }
  const word = String(body.word || '').trim().slice(0, 60);
  const reading = String(body.reading || '').trim().slice(0, 120);
  const meaning = String(body.meaning || '').trim().slice(0, 200);
  if (!word) return json({ error: 'bad_request', message: 'word is required' }, 400);

  const model = env.NVIDIA_MNEMONIC_MODEL || env.NVIDIA_MODEL || 'moonshotai/kimi-k3.1-pro';
  const prompt =
    'You help a Burmese student memorize Japanese kanji (JLPT N2).\n' +
    'Word: ' + word + '\nReading: ' + reading + '\nBurmese meaning: ' + meaning + '\n\n' +
    'Tasks:\n' +
    '1. Break each kanji character in the word into its radicals/components. For each component give the component character and its meaning in Burmese (short). Skip kana.\n' +
    '2. Write ONE short, fun, vivid mnemonic story in Burmese (2-3 sentences) that connects the components to the meaning AND hints at the reading sound. Simple Burmese a Myanmar speaker understands easily.\n\n' +
    'Reply with ONLY valid JSON, no markdown fences, exactly this shape:\n' +
    '{"radicals":[{"char":"両","meaning":"နှစ်ခု/နှစ်ဖက်"},{"char":"替","meaning":"အစားထိုး လဲလှယ်"}],"mnemonic":"...Burmese story..."}';

  let upstream;
  try {
    upstream = await fetch('https://integrate.api.nvidia.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + env.NVIDIA_API_KEY,
      },
      body: JSON.stringify({
        model,
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.6,
        max_tokens: 700,
        chat_template_kwargs: { enable_thinking: false },
      }),
    });
  } catch {
    return json({ error: 'upstream_error' }, 502);
  }

  if (upstream.status === 429) return json({ error: 'rate_limited' }, 429);
  if (!upstream.ok) return json({ error: 'upstream_error', status: upstream.status }, 502);

  let data;
  try {
    data = await upstream.json();
  } catch {
    return json({ error: 'upstream_error' }, 502);
  }
  let text = (data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content) || '';
  text = text.replace(/<think>[\s\S]*?<\/think>/g, '').trim();
  text = text.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '').trim();
  const start = text.indexOf('{');
  const end = text.lastIndexOf('}');
  if (start >= 0 && end > start) text = text.slice(start, end + 1);

  let parsed;
  try {
    parsed = JSON.parse(text);
  } catch {
    return json({ error: 'parse_error' }, 502);
  }
  const radicals = Array.isArray(parsed.radicals)
    ? parsed.radicals
        .filter((r) => r && r.char)
        .slice(0, 12)
        .map((r) => ({ char: String(r.char).slice(0, 8), meaning: String(r.meaning || '').slice(0, 120) }))
    : [];
  const mnemonic = String(parsed.mnemonic || '').trim().slice(0, 1200);
  if (!mnemonic && !radicals.length) return json({ error: 'parse_error' }, 502);
  return json({ radicals, mnemonic, model });
}

export async function onRequestGet() {
  return new Response(JSON.stringify({ error: 'method_not_allowed' }), {
    status: 405,
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}
