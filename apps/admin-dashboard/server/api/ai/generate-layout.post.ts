import { z } from 'zod';
import { generateLayout } from '@ai-generator/ai-services';

const bodySchema = z.object({
  tenantId: z.string().uuid({ message: 'tenantId is required' }),
  siteType: z.string().min(2),
  industry: z.string().optional(),
  pages: z.array(z.string().min(2)).optional(),
});

export default defineEventHandler(async (event) => {
  const payload = await readBody(event).catch(() => ({}));
  const parsed = bodySchema.safeParse(payload);

  if (!parsed.success) {
    throw createError({ statusCode: 400, statusMessage: parsed.error.message });
  }

  const layouts = await generateLayout(parsed.data);

  return {
    tenantId: parsed.data.tenantId,
    cached: false,
    data: layouts,
  };
});