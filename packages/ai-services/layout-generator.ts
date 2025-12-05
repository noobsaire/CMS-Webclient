import type { GenerateLayoutInput, GeneratedLayout } from './types';

export const generateLayout = async (
	input: GenerateLayoutInput,
): Promise<GeneratedLayout[]> => {
	const pages = input.pages?.length ? input.pages : ['Home', 'About', 'Contact'];

	return pages.map((page) => ({
		page,
		sections: [
			{
				type: 'hero',
				props: {
					headline: `${input.industry ?? 'Modern'} ${page}`,
					subhead: `A compelling introduction tailored for ${input.siteType}`,
					ctaLabel: 'Get started',
				},
			},
			{
				type: 'features',
				props: {
					items: [
						{ title: 'Benefit one', description: 'Why this matters to your audience.' },
						{ title: 'Benefit two', description: 'Supporting detail or proof point.' },
					],
				},
			},
			{
				type: 'cta',
				props: {
					headline: 'Ready to move forward?',
					ctaLabel: 'Book a call',
				},
			},
		],
	}));
};
