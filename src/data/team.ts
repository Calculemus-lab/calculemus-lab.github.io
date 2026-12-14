import type { ImageMetadata } from 'astro';

/*
 * Team members shown on /team.
 *
 * To add a real person:
 *   1. Put the photo in src/assets/team/ (portrait works best, 3:4, at least 900 × 1200 px).
 *   2. Import it at the top of this file:  import jane from '../assets/team/jane.jpg';
 *   3. Fill in the member:  { name: 'Jane Doe', role: 'Chair', summary: '...', photo: jane }
 *
 * Members without a photo get a neutral placeholder.
 */

export interface TeamMember {
	name: string;
	role: string;
	summary: string;
	photo?: ImageMetadata;
	/** Optional focus point for the photo crop, as CSS object-position (e.g. "50% 30%"). */
	photoPosition?: string;
	linkedin?: string;
}

export interface TeamSection {
	id: string;
	number: string;
	title: string;
	description: string;
	/** 'accent' = site blue, 'warm' = orange. */
	tone: 'accent' | 'warm';
	members: TeamMember[];
}

const placeholder = (role: string): TeamMember => ({
	name: '[Name]',
	role,
	summary: '[Short description of this team member. Two or three sentences work best.]',
});

export const TEAM_SECTIONS: TeamSection[] = [
	{
		id: 'leaders',
		number: '01',
		title: 'Team leaders',
		description: '[One line about what the team leaders do.]',
		tone: 'accent',
		members: [placeholder('[Role]'), placeholder('[Role]')],
	},
	{
		id: 'community',
		number: '02',
		title: 'Community branch',
		description: '[One line about the Community branch.]',
		tone: 'warm',
		members: [placeholder('[Role]'), placeholder('[Role]'), placeholder('[Role]'), placeholder('[Role]')],
	},
	{
		id: 'ai-engineering',
		number: '03',
		title: 'AI Engineering branch',
		description: '[One line about the AI Engineering branch.]',
		tone: 'accent',
		members: [placeholder('[Role]'), placeholder('[Role]'), placeholder('[Role]'), placeholder('[Role]')],
	},
];
