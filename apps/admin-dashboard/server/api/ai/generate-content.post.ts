import { z } from 'zod';
import { generateContent } from '@ai-generator/ai-services';

const bodySchema = z.object({
  tenantId: z.string().uuid({ message: 'tenantId is required' }),
  topic: z.string().min(3),
  audience: z.string().optional(),
  tone: z.enum(['neutral', 'formal', 'friendly', 'playful']).optional(),
  keywords: z.array(z.string().min(1)).optional(),
});

export default defineEventHandler(async (event) => {
  const payload = await readBody(event).catch(() => ({}));
  const parsed = bodySchema.safeParse(payload);

  if (!parsed.success) {
    throw createError({ statusCode: 400, statusMessage: parsed.error.message });
  }

  // TODO: enforce rate limiting and caching per tenant
  const result = await generateContent(parsed.data);

  return {
    tenantId: parsed.data.tenantId,
    cached: false,
    data: result,
  };
});