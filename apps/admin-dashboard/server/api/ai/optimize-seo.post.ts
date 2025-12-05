import { z } from 'zod';
import { optimizeSeo } from '@ai-generator/ai-services';

const bodySchema = z.object({
  tenantId: z.string().uuid({ message: 'tenantId is required' }),
  title: z.string().min(3),
  content: z.string().min(20),
  keywords: z.array(z.string().min(1)).optional(),
});

export default defineEventHandler(async (event) => {
  const payload = await readBody(event).catch(() => ({}));
  const parsed = bodySchema.safeParse(payload);

  if (!parsed.success) {
    throw createError({ statusCode: 400, statusMessage: parsed.error.message });
  }

  const seo = await optimizeSeo(parsed.data);

  return {
    tenantId: parsed.data.tenantId,
    cached: false,
    data: seo,
  };
});