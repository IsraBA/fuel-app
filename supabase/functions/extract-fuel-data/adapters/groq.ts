import type { ExtractionResult, FuelExtractor, ImageInput } from '../types.ts';

const MODEL = 'meta-llama/llama-4-maverick-17b-128e-instruct';
const ENDPOINT = 'https://api.groq.com/openai/v1/chat/completions';

const PROMPT = `You are extracting data from two photos taken at a fuel station.
One shows the car's odometer/trip meter (kilometers since the last fill-up).
The other shows the fuel pump display with the LITRES and the total PRICE paid
("This Sale" / "סה"כ לתשלום"). Photos may be in any order; text may be Hebrew or
English on reflective LCD screens.

Respond ONLY with a JSON object of this exact shape:
{ "distanceKm": number|null, "liters": number|null, "price": number|null }
- distanceKm: the kilometers number from the odometer/trip display.
- liters: the litres dispensed.
- price: the total amount paid (NOT price per liter).
Read digits carefully. If a value is not clearly readable, use null — never guess.`;

function imagePart(img: ImageInput) {
  return {
    type: 'image_url',
    image_url: { url: `data:${img.mimeType};base64,${img.base64}` },
  };
}

function buildBody(images: ImageInput[]) {
  return {
    model: MODEL,
    temperature: 0,
    response_format: { type: 'json_object' },
    messages: [
      { role: 'user', content: [{ type: 'text', text: PROMPT }, ...images.map(imagePart)] },
    ],
  };
}

function parseResponse(json: unknown): ExtractionResult {
  const text =
    (json as any)?.choices?.[0]?.message?.content ?? '{}';
  const data = JSON.parse(text);
  return {
    distanceKm: data.distanceKm ?? null,
    liters: data.liters ?? null,
    price: data.price ?? null,
  };
}

export const groqExtractor: FuelExtractor = async (images) => {
  const key = Deno.env.get('GROQ_API_KEY');
  if (!key) throw new Error('GROQ_API_KEY is not set');
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
    body: JSON.stringify(buildBody(images)),
  });
  if (!res.ok) throw new Error(`Groq ${res.status}: ${await res.text()}`);
  return parseResponse(await res.json());
};
