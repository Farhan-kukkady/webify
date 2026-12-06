const { WEBIFY_KNOWLEDGE } = require('./knowledge');

const PREFERRED_MODELS = [
  'gemini-3.5-flash-lite',
  'gemini-3.8-flash',
];

async function generateWithModel(apiKey, model, contents, timeoutMs = 8000) {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;
  const started = Date.now();

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: AbortSignal.timeout(timeoutMs),
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: WEBIFY_KNOWLEDGE }],
        },
        contents,
        generationConfig: {
          temperature: 0.7,
          topP: 0.9,
          maxOutputTokens: 700,
        },
      }),
    });

    const data = await response.json().catch(() => ({}));
    const ms = Date.now() - started;

    if (response.ok) {
      const reply = data?.candidates?.[0]?.content?.parts
        ?.map((p) => p.text || '')
        .join('')
        .trim();

      if (reply) {
        return { ok: true, reply };
      }
      return {
        ok: false,
        status: response.status,
        ms,
        error: `Empty reply (finishReason: ${data?.candidates?.[0]?.finishReason || 'unknown'})`,
      };
    }

    return {
      ok: false,
      status: response.status,
      ms,
      error: data?.error?.message || `HTTP ${response.status}`,
    };
  } catch (err) {
    return {
      ok: false,
      status: 0,
      ms: Date.now() - started,
      error: err?.message || 'Network/timeout error',
    };
  }
}

async function discoverFlashModel(apiKey) {
  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(apiKey)}`,
      { signal: AbortSignal.timeout(4000) },
    );
    if (!res.ok) return null;
    const data = await res.json();
    const models = Array.isArray(data?.models) ? data.models : [];
    const candidate = models.find(
      (m) =>
        Array.isArray(m.supportedGenerationMethods) &&
        m.supportedGenerationMethods.includes('generateContent') &&
        /flash/i.test(m.name || '') &&
        !/tts|image|audio/i.test(m.name || ''),
    );
    return candidate ? candidate.name.replace(/^models\//, '') : null;
  } catch {
    return null;
  }
}

async function callGemini(apiKey, contents) {
  const errors = [];

  for (const model of PREFERRED_MODELS) {
    const result = await generateWithModel(apiKey, model, contents, 8000);
    if (result.ok) {
      return result.reply;
    }

    errors.push(`${model} (${result.status}, ${result.ms}ms): ${result.error}`);
    console.warn(`[Nova Chat] ${model} failed (${result.status}):`, result.error);

    if (result.status === 400 && /API key/i.test(result.error)) break;
    if (result.status === 401 || result.status === 403) break;
  }

  // Fallback discovery only if preferred models all failed
  const discovered = await discoverFlashModel(apiKey);
  if (discovered && !PREFERRED_MODELS.includes(discovered)) {
    const result = await generateWithModel(apiKey, discovered, contents, 8000);
    if (result.ok) {
      return result.reply;
    }
    errors.push(`${discovered} (${result.status}, ${result.ms}ms): ${result.error}`);
  }

  throw new Error(errors.join(' | ') || 'Unable to generate a response.');
}

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const apiKey = (process.env.GEMINI_API_KEY || '').trim().replace(/^["']|["']$/g, '');

  if (req.method === 'GET') {
    return res.status(200).json({
      status: 'ok',
      assistant: 'Nova',
      configured: Boolean(apiKey),
    });
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      body = null;
    }
  }

  if (!body && typeof req.on === 'function') {
    try {
      const chunks = [];
      for await (const chunk of req) {
        chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk);
      }
      const raw = Buffer.concat(chunks).toString('utf8');
      if (raw) {
        body = JSON.parse(raw);
      }
    } catch (err) {
      console.warn('[Nova Chat] Failed to parse stream body:', err.message);
    }
  }

  const rawMessages = Array.isArray(body?.messages) ? body.messages : [];
  const filtered = rawMessages
    .filter(
      (msg) =>
        msg &&
        (msg.role === 'user' || msg.role === 'assistant' || msg.role === 'model') &&
        typeof msg.text === 'string' &&
        msg.text.trim().length > 0,
    )
    .slice(-16)
    .map((msg) => ({
      role: msg.role === 'user' ? 'user' : 'model',
      parts: [{ text: msg.text.trim().slice(0, 1500) }],
    }));

  const firstUserIdx = filtered.findIndex((m) => m.role === 'user');
  const sanitizedHistory = [];
  if (firstUserIdx !== -1) {
    for (const msg of filtered.slice(firstUserIdx)) {
      const prev = sanitizedHistory[sanitizedHistory.length - 1];
      if (prev && prev.role === msg.role) {
        prev.parts[0].text += `\n${msg.parts[0].text}`;
      } else {
        sanitizedHistory.push(msg);
      }
    }
  }

  if (sanitizedHistory.length === 0 || sanitizedHistory[sanitizedHistory.length - 1].role !== 'user') {
    return res.status(400).json({ error: 'Please send a valid message.' });
  }

  if (!apiKey) {
    console.warn('[Nova Chat] GEMINI_API_KEY environment variable is not set.');
    return res.status(503).json({
      error: 'Nova is temporarily offline for configuration. Please reach us directly on WhatsApp (+91 6361861352) or /contact!',
    });
  }

  try {
    const reply = await callGemini(apiKey, sanitizedHistory);
    return res.status(200).json({ reply });
  } catch (err) {
    console.error('[Nova Chat Error]', err.message);
    return res.status(502).json({
      error: 'I ran into a quick connection hiccup! Try sending that again, or chat with our team directly on WhatsApp at https://wa.me/916361861352.',
      diagnostic: err.message,
    });
  }
};
