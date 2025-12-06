import type { GenerateContentInput, GeneratedContent } from "./types";
import { openai } from "./openai-client";
import { cacheGet, cacheSet, allowRequest } from "./utils";

const MODEL = process.env.OPENAI_MODEL || "gpt-4o-mini";

export const generateContent = async (
  input: GenerateContentInput,
): Promise<GeneratedContent> => {
  const cacheKey = `content:${JSON.stringify(input)}`;
  const cached = cacheGet<GeneratedContent>(cacheKey);
  if (cached) return cached;

  if (!input || !input.topic) throw new Error("Invalid input");

  const tenantId = (input as any).tenantId ?? "public";
  if (!allowRequest(tenantId)) throw new Error("Rate limit exceeded");

  if (!openai) {
    // fallback to deterministic stub
    const stub: GeneratedContent = {
      title: `${input.topic} overview`,
      summary: `Concise summary about ${input.topic} for ${input.audience ?? "your audience"}.`,
      sections: [
        {
          heading: `Why ${input.topic} matters`,
          body: `A quick explanation of the importance of ${input.topic}.`,
        },
        {
          heading: "Key benefits",
          body: `Top benefits for ${input.topic}.`,
          cta: "Learn more",
        },
        { heading: "Next steps", body: "Provide a simple call-to-action." },
      ],
      seo: {
        title: `${input.topic} | SEO`,
        description: `${input.topic} description`,
        keywords: input.keywords ?? [],
      },
      usage: { estimatedTokens: 0, model: "stub" },
    };
    cacheSet(cacheKey, stub, 1000 * 60 * 60);
    return stub;
  }

  const system = `You are an assistant that returns JSON only. Produce a JSON object matching the following schema: { title, summary, sections: [{heading, body, cta?}], seo: {title, description, keywords[]}, usage: {estimatedTokens, model} }.`;
  const user = `Generate content for topic: "${input.topic}". Audience: "${input.audience ?? ""}". Tone: "${input.tone ?? "neutral"}". Keywords: ${JSON.stringify(input.keywords ?? [])}`;

  try {
    const res = await openai.chat.completions.create({
      model: MODEL,
      messages: [
        { role: "system", content: system },
        { role: "user", content: user },
      ],
      temperature: 0.7,
      max_tokens: 1000,
    });

    const text = (res as any).choices?.[0]?.message?.content ?? "";
    let parsed: any = null;
    try {
      parsed = JSON.parse(text);
    } catch (err) {
      const m = text.match(/\{[\s\S]*\}/);
      if (m) parsed = JSON.parse(m[0]);
      else throw err;
    }

    const out: GeneratedContent = {
      title: parsed.title || `${input.topic} overview`,
      summary: parsed.summary || parsed.description || "",
      sections: parsed.sections || [],
      seo: parsed.seo || { title: "", description: "", keywords: [] },
      usage: {
        estimatedTokens: (res as any).usage?.total_tokens ?? 0,
        model: MODEL,
      },
    };

    cacheSet(cacheKey, out);
    return out;
  } catch (err) {
    const stub: GeneratedContent = {
      title: `${input.topic} overview`,
      summary: `Concise summary about ${input.topic}`,
      sections: [{ heading: "Overview", body: "Fallback content" }],
      seo: { title: "", description: "", keywords: [] },
      usage: { estimatedTokens: 0, model: "error-fallback" },
    };
    cacheSet(cacheKey, stub, 1000 * 60);
    return stub;
  }
};
