export type Tone = 'neutral' | 'formal' | 'friendly' | 'playful';

export interface GenerateContentInput {
	topic: string;
	audience?: string;
	tone?: Tone;
	keywords?: string[];
}

export interface GeneratedSection {
	heading: string;
	body: string;
	cta?: string;
}

export interface GeneratedContent {
	title: string;
	summary: string;
	sections: GeneratedSection[];
	seo: {
		title: string;
		description: string;
		keywords: string[];
	};
	usage: {
		estimatedTokens: number;
		model: string;
	};
}

export interface GenerateLayoutInput {
	siteType: string;
	industry?: string;
	pages?: string[];
}

export interface GeneratedLayout {
	page: string;
	sections: Array<{
		type: string;
		props: Record<string, unknown>;
	}>;
}

export interface GenerateImageInput {
	prompt: string;
	style?: string;
	size?: 'square' | 'portrait' | 'landscape';
}

export interface GeneratedImage {
	url: string;
	prompt: string;
	size: string;
}

export interface OptimizeSeoInput {
	title: string;
	content: string;
	keywords?: string[];
}

export interface OptimizedSeo {
	title: string;
	description: string;
	keywords: string[];
	suggestions: string[];
}
