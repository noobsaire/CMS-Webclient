import type { GenerateContentInput, GeneratedContent } from './types';

/**
 * Generate structured page content. This stub avoids external API calls
 * and returns deterministic output for local development.
 */
export const generateContent = async (
	input: GenerateContentInput,
): Promise<GeneratedContent> => {
	const tone = input.tone ?? 'neutral';

	return {
		title: `${input.topic} overview`,
		summary: `Concise summary about ${input.topic} for ${input.audience ?? 'your audience'}.`,
		sections: [
			{
				heading: `Why ${input.topic} matters`,
				body: `A quick explanation of the importance of ${input.topic} presented in a ${tone} tone.`,
			},
			{
				heading: 'Key benefits',
				body: `Highlight the top benefits and outcomes related to ${input.topic}.`,
				cta: 'Learn more',
			},
			{
				heading: 'Next steps',
				body: 'Provide a simple call-to-action and guidance for the reader.',
			},
		],
		seo: {
			title: `${input.topic} | SEO Title`,
			description: `SEO-friendly description for ${input.topic}.`,
			keywords: input.keywords ?? ['ai', 'content', 'seo'],
		},
		usage: {
			estimatedTokens: 512,
			model: 'stub-local',
		},
	};
};
