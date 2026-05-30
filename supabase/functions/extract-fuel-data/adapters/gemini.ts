import type { ExtractionResult, FuelExtractor, ImageInput } from '../types.ts';

const MODEL = 'gemini-2.0-flash';
const ENDPOINT =
  `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`;

const PROMPT = `You are extracting data from two photos taken at a fuel station.
One photo shows the car's odometer/trip meter (kilometers driven since the last
fill-up). The other shows the fuel pump display with the number of LITRES and the
total PRICE paid ("This Sale" / "סה"כ לתשלום"). The photos may be in any order, and
text may be in Hebrew or English on reflective LCD screens.

Return:
- distanceKm: the kilometers number from the odometer/trip display.
- liters: the litres dispensed.
- price: the total amount paid (NOT price-per-liter).

Read digits carefully. If a value is not clearly readable, return null for it —
never guess. Do not compute or infer values.`;

const RESPONSE_SCHEMA = {
  type: 'object',
  properties: {
    distanceKm: { type: 'number', nullable: true },
    liters: { type: 'number', nullable: true },
    price: { type: 'number', nullable: true },
  },
  required: ['distanceKm', 'liters', 'price'],
};

function buildBody(images: ImageInput[]) {
  const imageParts = images.map((img) => ({
    inline_data: { mime_type: img.mimeType, data: img.base64 },
  }));
  return {
    contents: [{ parts: [{ text: PROMPT }, ...imageParts] }],
    generationConfig: {
      responseMimeType: 'application/json',
      responseSchema: RESPONSE_SCHEMA,
    },
  };
}

function parseResponse(json: unknown): ExtractionResult {
  const text =
    (json as any)?.candidates?.[0]?.content?.parts?.[0]?.text ?? '{}';
  const data = JSON.parse(text);
  return {
    distanceKm: data.distanceKm ?? null,
    liters: data.liters ?? null,
    price: data.price ?? null,
  };
}

export const geminiExtractor: FuelExtractor = async (images) => {
  const key = Deno.env.get('GEMINI_API_KEY');
  if (!key) throw new Error('GEMINI_API_KEY is not set');
  const res = await fetch(`${ENDPOINT}?key=${key}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(buildBody(images)),
  });
  if (!res.ok) throw new Error(`Gemini request failed: ${res.status}`);
  return parseResponse(await res.json());
};
