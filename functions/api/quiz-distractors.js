// Cloudflare Pages Function: POST /api/quiz-distractors
// Body: { word, reading, meaning, type: "reading" | "meaning" }
// Returns: { options: [3 wrong-but-plausible strings], model }
//
// Generates confusable quiz distractors with AI so options are NOT just
// other cards from the learner's deck (too easy to guess).
// Key lives only in Cloudflare secret NVIDIA_API_KEY. Optional env
// NVIDIA_QUIZ_MODEL overrides the model.
//
// Model choice (tested live 2026-12-16 for ai-example): kimi-k3.1-pro
// has best Burmese but 20-50s — too slow mid-quiz. qwen4-35b-a3b is
// 8-30s with mostly-OK Burmese; nemotron-3-ultra is ~5s but garbles
// Burmese semantics. Client caches per word+type and prefetches the
// next question, so qwen latency is mostly hidden after question 1.
const DEFAULT_MODEL = 'qwen/qwen4-35b-a3b';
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

  const origin = request.headers.get('Origin');
  if (!origin) return json(403, { error: 'forbidden_origin' });
  if (await rateLimited(request, 60)) return json(429, { error: 'rate_limited' });
  if (origin) {
    let sameOrigin = false;
    try {
      sameOrigin = new URL(origin).host === new URL(request.url).host;
    } catch (e) {
      sameOrigin = false;
    }
    if (!sameOrigin) return json(403, { error: 'forbidden_origin' });
  }

  if (!env.NVIDIA_API_KEY) {
    return json(503, { error: 'key_not_configured' });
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
  const type = body.type === 'meaning' ? 'meaning' : body.type === 'reading' ? 'reading' : '';

  if (!word || !type || word.length > MAX_FIELD || reading.length > MAX_FIELD || meaning.length > MAX_FIELD) {
    return json(400, { error: 'invalid_input' });
  }
  const correct = type === 'reading' ? reading : meaning;
  if (!correct) return json(400, { error: 'invalid_input' });

  const model = env.NVIDIA_QUIZ_MODEL || DEFAULT_MODEL;
  const task = type === 'reading'
    ? 'Generate exactly 3 WRONG hiragana readings for this word, as quiz distractors. ' +
      'Each must look/sound similar to the correct reading "' + reading + '" ' +
      '(e.g. same first kana, similar length, one kana changed, long/short vowel swap, ' +
      'dakuten difference, or a reading of a visually similar kanji), plausible for a JLPT N2 learner, ' +
      'but clearly not the correct reading. Hiragana only, no kanji, no romaji.'
    : 'Generate exactly 3 WRONG Burmese meanings for this word, as quiz distractors. ' +
      'Each must be the Burmese meaning of a similar or confusable Japanese word ' +
      '(visually similar kanji, same kanji different compound, or same topic area), ' +
      'plausible for a JLPT N2 learner, similar length/style to the correct meaning "' + meaning + '", ' +
      'but NOT correct and NOT a synonym of it. Burmese language only.';

  const prompt =
    'Japanese word: ' + word + '\n' +
    'Correct reading: ' + reading + '\n' +
    'Correct meaning (Burmese): ' + meaning + '\n\n' +
    task + '\n' +
    'Reply with ONLY a JSON object, no markdown, exactly: {"options":["...","...","..."]}';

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
          { role: 'system', content: 'You create JLPT quiz distractors for a Burmese learner. Answer only with the requested JSON.' },
          { role: 'user', content: prompt },
        ],
        temperature: 0.8,
        max_tokens: 220,
        chat_template_kwargs: { enable_thinking: false },
      }),
    });
  } catch (e) {
    return json(502, { error: 'upstream_unreachable' });
  }

  if (upstream.status === 429) return json(429, { error: 'rate_limited' });
  if (!upstream.ok) return json(502, { error: 'upstream_error', status: upstream.status });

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

  let options = null;
  const match = content.match(/\{[\s\S]*\}/);
  if (match) {
    try {
      const parsed = JSON.parse(match[0]);
      if (Array.isArray(parsed.options)) options = parsed.options;
    } catch (e) { /* fall through */ }
  }
  if (!options) {
    const arr = content.match(/\[[\s\S]*\]/);
    if (arr) {
      try { options = JSON.parse(arr[0]); } catch (e) { options = null; }
    }
  }

  if (Array.isArray(options)) {
    const seen = new Set([correct]);
    const clean = [];
    for (const o of options) {
      const s = String(o || '').trim();
      if (s && s.length <= MAX_FIELD && !seen.has(s)) {
        seen.add(s);
        clean.push(s);
      }
      if (clean.length === 3) break;
    }
    if (clean.length === 3) return json(200, { options: clean, model });
  }

  return json(502, { error: 'bad_options' });
}

export async function onRequestGet() {
  return json(405, { error: 'method_not_allowed', message: 'POST {word, reading, meaning, type} to this endpoint.' });
}
