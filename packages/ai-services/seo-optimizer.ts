import type { OptimizeSeoInput, OptimizedSeo } from './types';

export const optimizeSeo = async (input: OptimizeSeoInput): Promise<OptimizedSeo> => {
	const keywords = input.keywords ?? ['seo', 'optimization', 'ai'];
	return {
		title: input.title.slice(0, 55),
		description: `${input.content.slice(0, 140)}...`,
		keywords,
		suggestions: [
			'Add internal links to related pages.',
			'Include the primary keyword in the first 100 words.',
			'Ensure at least one relevant image has alt text.',
		],
	};
};
