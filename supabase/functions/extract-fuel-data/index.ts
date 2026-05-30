import { geminiExtractor } from './adapters/gemini.ts';
import { extractionResultSchema, EMPTY_RESULT } from './schema.ts';

// 👇 Swap the AI provider here (one line). The rest of the system is unaffected.
const ACTIVE_EXTRACTOR = geminiExtractor;

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, content-type',
};

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...CORS, 'Content-Type': 'application/json' },
  });
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS });
  if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405);

  try {
    const { images } = await req.json();
    if (!Array.isArray(images) || images.length === 0) {
      return json({ error: 'No images provided' }, 400);
    }
    const raw = await ACTIVE_EXTRACTOR(images);
    const parsed = extractionResultSchema.safeParse(raw);
    return json(parsed.success ? parsed.data : EMPTY_RESULT);
  } catch (err) {
    return json({ error: String(err) }, 500);
  }
});
