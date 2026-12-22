// The site's contact details, shared by the contact modal and the footer.
export const CONTACT_EMAIL = 'samuelkelechinwankwo@gmail.com';

// The email link: the modal's "Email me directly" button and the footer email
// both use it, so they open the same draft, subject included.
export const CONTACT_MAILTO = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Portfolio inquiry')}`;

export interface SocialProfile {
	name: string;
	// Null until the profile URL is supplied: the footer shows the icon but not as a link.
	href: string | null;
	// The brand's file for light backgrounds, and for dark ones when it has a
	// separate version. Without `dark`, the light file is used in both themes.
	// `mono` shows a single-color file in black on light and white on dark, like
	// the other icons, for a brand without official black and white files.
	icon: { light: string; dark?: string; mono?: boolean; width: number; height: number };
}

export const socialProfiles: SocialProfile[] = [
	{
		name: 'LinkedIn',
		href: null,
		icon: { light: '/images/social/linkedin-on-light.png', dark: '/images/social/linkedin-on-dark.png', width: 22, height: 20 },
	},
	{
		name: 'GitHub',
		href: null,
		icon: { light: '/images/tools/github-on-light.svg', dark: '/images/tools/github-on-dark.svg', width: 20, height: 20 },
	},
	{
		name: 'Instagram',
		href: null,
		icon: { light: '/images/social/instagram-on-light.svg', dark: '/images/social/instagram-on-dark.svg', width: 20, height: 20 },
	},
	{
		name: 'X',
		href: null,
		icon: { light: '/images/social/x-on-light.svg', dark: '/images/social/x-on-dark.svg', width: 22, height: 20 },
	},
	{
		name: 'Substack',
		href: null,
		icon: { light: '/images/social/substack.png', mono: true, width: 18, height: 20 },
	},
	{
		name: 'Facebook',
		href: null,
		icon: { light: '/images/social/facebook.png', mono: true, width: 20, height: 20 },
	},
];
