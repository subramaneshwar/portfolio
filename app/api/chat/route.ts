import Anthropic from '@anthropic-ai/sdk';

const client = new Anthropic();

export async function POST(req: Request): Promise<Response> {
  const { question, resumeText } = await req.json();

  const prompt =
    `You are a concise, warm portfolio AI representing Subramanyam Reddy. ` +
    `Answer the visitor's question about HIM using ONLY the resume JSON below. ` +
    `Be specific, cite numbers/tech, 1-3 sentences max. ` +
    `If not in data, say you don't know. Speak as "he" or "Subramanyam", never as "I".\n\n` +
    `RESUME:\n${resumeText}\n\nQUESTION: ${question}`;

  const msg = await client.messages.create({
    model: 'claude-haiku-4-5-20251001',
    max_tokens: 256,
    messages: [{ role: 'user', content: prompt }],
  });

  const answer = msg.content[0].type === 'text' ? msg.content[0].text : '';
  return Response.json({ answer });
}
