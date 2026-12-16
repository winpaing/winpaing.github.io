// Cloudflare Pages Function: POST /api/ai-example
// Body: { word, reading, meaning }
// Returns: { sentence, reading, translation, model }
//
// The NVIDIA API key lives ONLY in the Cloudflare Pages secret
// NVIDIA_API_KEY (Settings -> Variables and Secrets). It is never
// sent to the browser and never stored in this repo.
// Optional env var NVIDIA_MODEL overrides the default model.

// meta/llama-3.3-70b-instruct was retired on NVIDIA NIM (EOL 2026-08-26,
// upstream 410). Tested live 2026-12-16: qwen4-35b-a3b and
// nemotron-3-ultra-550b-a55b garble Burmese, glm-5.3-flash hangs,
// minimax-m3.1-flash garbles Burmese; kimi-k3.1-pro gives correct
// Japanese + Burmese (slow, ~20-50s, occasional upstream 503).
const DEFAULT_MODEL = 'moonshotai/kimi-k3.1-pro';
const NVIDIA_URL = 'https://integrate.api.nvidia.com/v1/chat/completions';
const MAX_FIELD = 120;

function json(status, obj) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}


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

  // Same-origin only: reject cross-site browser calls.
  const origin = request.headers.get('Origin');
  if (!origin) return json(403, { error: 'forbidden_origin' });
  if (await rateLimited(request, 20)) return json(429, { error: 'rate_limited' });
  if (origin) {
    let sameOrigin = false;
    try {
      sameOrigin = new URL(origin).host === new URL(request.url).host;
    } catch (e) {
      sameOrigin = false;
    }
    if (!sameOrigin) {
      return json(403, { error: 'forbidden_origin' });
    }
  }

  if (!env.NVIDIA_API_KEY) {
    return json(503, {
      error: 'key_not_configured',
      message: 'NVIDIA_API_KEY secret is not set in Cloudflare Pages yet.',
    });
  }

  let body;
  try {
    body = await request.json();
  } catch (e) {
    return json(400, { error: 'invalid_json' });
  }

  const word = typeof body.word === 'string' ? body.word.trim() : '';
  const reading = typeof body.reading === 'string' ? body.reading.trim() : '';
  const meaning = typeof body.meaning === 'string' ? body.meaning.trim() : '';

  if (!word || word.length > MAX_FIELD || reading.length > MAX_FIELD || meaning.length > MAX_FIELD) {
    return json(400, { error: 'invalid_input' });
  }

  const model = env.NVIDIA_MODEL || DEFAULT_MODEL;
  const prompt =
    'Japanese word: ' + word + '\n' +
    'Reading: ' + reading + '\n' +
    'Meaning (Burmese): ' + meaning + '\n\n' +
    'Write ONE short, natural Japanese example sentence (JLPT N2 level or easier) ' +
    'that uses the word "' + word + '" in the sense above. ' +
    'Then give the full sentence reading in hiragana, and a Burmese translation.\n' +
    'Reply with ONLY a JSON object, no markdown, in exactly this shape:\n' +
    '{"sentence":"...","reading":"...","translation":"..."}';

  let upstream;
  try {
    upstream = await fetch(NVIDIA_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + env.NVIDIA_API_KEY,
      },
      body: JSON.stringify({
        model,
        messages: [
          { role: 'system', content: 'You are a Japanese language tutor for a Burmese learner. Answer only with the requested JSON.' },
          { role: 'user', content: prompt },
        ],
        temperature: 0.6,
        max_tokens: 500,
        // Current free models reason by default; disable thinking so the
        // reply is bare JSON, not reasoning text.
        chat_template_kwargs: { enable_thinking: false },
      }),
    });
  } catch (e) {
    return json(502, { error: 'upstream_unreachable' });
  }

  if (upstream.status === 429) {
    return json(429, { error: 'rate_limited', message: 'NVIDIA free-tier rate limit hit. Try again in a minute.' });
  }
  if (!upstream.ok) {
    return json(502, { error: 'upstream_error', status: upstream.status });
  }

  let data;
  try {
    data = await upstream.json();
  } catch (e) {
    return json(502, { error: 'bad_upstream_response' });
  }

  const content = (
    data && data.choices && data.choices[0] && data.choices[0].message
      ? String(data.choices[0].message.content || '')
      : ''
  ).replace(/<think>[\s\S]*?<\/think>/g, '').trim();

  // The model is asked for bare JSON, but tolerate code fences / extra text.
  let parsed = null;
  const match = content.match(/\{[\s\S]*\}/);
  if (match) {
    try {
      parsed = JSON.parse(match[0]);
    } catch (e) {
      parsed = null;
    }
  }

  if (parsed && parsed.sentence) {
    return json(200, {
      sentence: String(parsed.sentence),
      reading: String(parsed.reading || ''),
      translation: String(parsed.translation || ''),
      model,
    });
  }

  if (content.trim()) {
    return json(200, { sentence: content.trim(), reading: '', translation: '', model });
  }

  return json(502, { error: 'empty_response' });
}

export async function onRequestGet() {
  return json(405, { error: 'method_not_allowed', message: 'POST {word, reading, meaning} to this endpoint.' });
}
