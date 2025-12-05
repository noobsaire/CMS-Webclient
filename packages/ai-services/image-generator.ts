import type { GenerateImageInput, GeneratedImage } from './types';

export const generateImage = async (
	input: GenerateImageInput,
): Promise<GeneratedImage> => {
	const size = input.size ?? 'landscape';
	const dimensions = size === 'square' ? '1024x1024' : size === 'portrait' ? '900x1200' : '1200x900';

	return {
		url: `https://placehold.co/${dimensions}?text=${encodeURIComponent(input.prompt)}`,
		prompt: input.prompt,
		size,
	};
};
