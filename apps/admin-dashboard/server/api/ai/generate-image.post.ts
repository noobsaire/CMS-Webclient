import { z } from 'zod';
import { generateImage } from '@ai-generator/ai-services';

const bodySchema = z.object({
  tenantId: z.string().uuid({ message: 'tenantId is required' }),
  prompt: z.string().min(5),
  style: z.string().optional(),
  size: z.enum(['square', 'portrait', 'landscape']).optional(),
});

export default defineEventHandler(async (event) => {
  const payload = await readBody(event).catch(() => ({}));
  const parsed = bodySchema.safeParse(payload);

  if (!parsed.success) {
    throw createError({ statusCode: 400, statusMessage: parsed.error.message });
  }

  const image = await generateImage(parsed.data);

  return {
    tenantId: parsed.data.tenantId,
    cached: false,
    data: image,
  };
});