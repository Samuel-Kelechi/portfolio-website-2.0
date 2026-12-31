// The site's contact details, shared by the contact modal and the footer.
export const CONTACT_EMAIL = 'samuelkelechinwankwo@gmail.com';

// The email link: the modal's "Email me directly" button and the footer email
// both use it, so they open the same draft, subject included.
export const CONTACT_MAILTO = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Portfolio inquiry')}`;

export interface SocialProfile {
	name: string;
	// The profile's full address (supplied 2026-12-30). Opens in a new tab. Null
	// shows the icon without a link.
	href: string | null;
	// The brand's file for light backgrounds, and for dark ones when it has a
	// separate version. Without `dark`, the light file is used in both themes.
	// `mono` shows a single-color file in black on light and white on dark, like
	// the other icons, for a brand without official black and white files.
	icon: { light: string; dark?: string; mono?: boolean; width: number; height: number };
}

// In display order. Instagram and Facebook were removed (user request, 2026-12-30).
export const socialProfiles: SocialProfile[] = [
	{
		name: 'LinkedIn',
		href: 'https://www.linkedin.com/in/samuel-kelechi-223bb726b',
		icon: { light: '/images/social/linkedin-on-light.png', dark: '/images/social/linkedin-on-dark.png', width: 22, height: 20 },
	},
	{
		name: 'GitHub',
		href: 'https://github.com/Samuel-Kelechi',
		icon: { light: '/images/tools/github-on-light.svg', dark: '/images/tools/github-on-dark.svg', width: 20, height: 20 },
	},
	{
		name: 'X',
		href: 'https://x.com/SamuelKelechi_',
		icon: { light: '/images/social/x-on-light.svg', dark: '/images/social/x-on-dark.svg', width: 22, height: 20 },
	},
	{
		name: 'Substack',
		href: 'https://substack.com/@samuelkelechi?utm_source=share&utm_medium=android&r=8dcgvm',
		icon: { light: '/images/social/substack.png', mono: true, width: 18, height: 20 },
	},
];
