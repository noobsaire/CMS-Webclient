/**
 * Directus client configuration
 */
import { createDirectus, rest, authentication } from "@directus/sdk";

export const createDirectusClient = (url: string) => {
  return createDirectus(url).with(rest()).with(authentication());
};
