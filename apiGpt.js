import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

async function gptPython(prompt) {
  const response = await client.responses.create({
    model: "gpt-4.1-mini",
    input: prompt,
  });

  const text = response.output_text;

  // limpa ```json ``` se vier
  const clean = text.replace(/```json|```/g, "").trim();

  return JSON.parse(clean);
}

export { gptPython };
