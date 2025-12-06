import OpenAI from "openai";

const apiKey = process.env.OPENAI_API_KEY || process.env.OPENAI_KEY;
if (!apiKey) {
  // Defer throwing — allow code to import but surface clear error when used
  // throw new Error('OPENAI_API_KEY is not set in environment');
}

export const openai = apiKey ? new OpenAI({ apiKey }) : null;
