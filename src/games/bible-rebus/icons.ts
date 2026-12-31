// Bible Rebus's pictures: simple original line drawings on a 48 × 48 grid.
// Each is the inside of an <svg viewBox="0 0 48 48"> drawn with
// stroke="currentColor" (the game sets the color), so they follow the theme.
// Parts marked fill="currentColor" are solid. To add a picture, add an entry
// here; the build checks that every puzzle's pictures exist.

const icons = {
	briefcase:
		'<rect x="6" y="16" width="36" height="24" rx="3"/><path d="M18 16v-4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v4"/><path d="M6 27h36"/><rect x="21" y="24" width="6" height="6" rx="1" fill="currentColor"/>',
	check: '<path d="M9 25l10 10L40 13" stroke-width="5"/>',
	dna: '<path d="M15 4c0 10 18 10 18 20s-18 10-18 20"/><path d="M33 4c0 10-18 10-18 20s18 10 18 20"/><path d="M18 8h12M17 20h14M17 28h14M18 40h12" stroke-width="1.5"/>',
	crown: '<path d="M8 36 6 14l10 10 8-14 8 14 10-10-2 22Z"/><path d="M8 41h32"/><circle cx="24" cy="10" r="1.5" fill="currentColor"/><circle cx="6" cy="14" r="1.5" fill="currentColor"/><circle cx="42" cy="14" r="1.5" fill="currentColor"/>',
	gavel:
		'<g transform="rotate(-40 20 16)"><rect x="8" y="10" width="24" height="11" rx="2"/><path d="M13 10v11M27 10v11"/></g><path d="M24 22l15 15" stroke-width="3"/><path d="M24 43h18"/><rect x="27" y="38" width="12" height="5" rx="1"/>',
	teapot:
		'<path d="M10 30c0-7 6-11 13-11s13 4 13 11-6 11-13 11-13-4-13-11Z"/><path d="M15 20h16"/><circle cx="23" cy="16" r="2"/><path d="M36 29c4 0 6-4 9-7"/><path d="M10 25c-5 0-5 10 1 10"/><path d="M15 41h16"/><path d="M38 14c-2-2 2-4 0-7M43 15c-2-2 2-4 0-7" stroke-width="1.5"/>',
	note: '<path d="M28 8v25"/><ellipse cx="22" cy="34" rx="6.5" ry="4.5" transform="rotate(-20 22 34)" fill="currentColor"/><path d="M28 8c6 2 11 6 9 14"/>',
	folder: '<path d="M6 14a2 2 0 0 1 2-2h10l4 4h18a2 2 0 0 1 2 2v20a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2Z"/><path d="M6 21h36"/>',
	lemon:
		'<path d="M6 26c2-8 10-13 18-13s16 5 18 13c-2 8-10 13-18 13S8 34 6 26Z"/><path d="M6 26H2M42 26h4"/><path d="M24 13c1-4 5-7 10-7-1 4-5 7-10 7Z"/><path d="M13 24c2-4 6-6 10-6" stroke-width="1.5"/>',
	hose: '<circle cx="19" cy="25" r="13"/><circle cx="19" cy="25" r="8"/><circle cx="19" cy="25" r="3"/><path d="M32 25c6 0 6 9 10 10"/><path d="M40 32l6 3-2 4-6-3Z" fill="currentColor"/>',
	no: '<circle cx="24" cy="24" r="17" stroke-width="3.5"/><path d="M12 12l24 24" stroke-width="3.5"/>',
	sun: '<circle cx="24" cy="24" r="8"/><path d="M24 5v6M24 37v6M5 24h6M37 24h6M10.6 10.6l4.2 4.2M33.2 33.2l4.2 4.2M10.6 37.4l4.2-4.2M33.2 14.8l4.2-4.2"/>',
	paw: '<ellipse cx="24" cy="32" rx="9" ry="7.5" fill="currentColor"/><circle cx="12" cy="21" r="3.6" fill="currentColor"/><circle cx="19.5" cy="13.5" r="3.6" fill="currentColor"/><circle cx="28.5" cy="13.5" r="3.6" fill="currentColor"/><circle cx="36" cy="21" r="3.6" fill="currentColor"/>',
	person: '<circle cx="24" cy="10" r="5"/><path d="M24 15v15M14 21h20M24 30l-7 13M24 30l7 13"/>',
	people:
		'<circle cx="14" cy="11" r="4.5"/><path d="M14 16v13M6 21h16M14 29l-6 12M14 29l6 12"/><circle cx="34" cy="11" r="4.5"/><path d="M34 16v13M26 21h16M34 29l-6 12M34 29l6 12"/>',
	rings: '<circle cx="18" cy="29" r="10"/><circle cx="30" cy="29" r="10"/><path d="M27 15l3-5 3 5-3 4Z" fill="currentColor"/>',
	cart: '<path d="M3 9h6l5 23h23l5-16H11"/><path d="M16 22h24" stroke-width="1.5"/><circle cx="17" cy="39" r="3"/><circle cx="34" cy="39" r="3"/>',
	pencil: '<path d="M9 33 31 11l6 6-22 22-8 2Z"/><path d="M27 15l6 6M9 33l6 6"/><path d="M4 45c5-3 9 1 14-1s9-3 14-1 8 1 12-1" stroke-width="1.5"/>',
	bell: '<path d="M14 34V22a10 10 0 0 1 20 0v12l4 4H10Z"/><circle cx="24" cy="42" r="2.5"/><path d="M24 8v4"/>',
	cane: '<path d="M30 45V18a8 8 0 0 0-16 0v2" stroke-width="8"/><path d="M30 45V18a8 8 0 0 0-16 0v2" stroke-width="4.5" stroke="var(--bg-raised)"/><path d="M30 45V18a8 8 0 0 0-16 0v2" stroke-width="4.5" stroke-dasharray="3.5 3.5" stroke-linecap="butt"/>',
	eye: '<path d="M3 24c8-12 34-12 42 0-8 12-34 12-42 0Z"/><circle cx="24" cy="24" r="7"/><circle cx="24" cy="24" r="3" fill="currentColor"/>',
	rod: '<path d="M5 43 37 7" stroke-width="2.5"/><circle cx="12" cy="36" r="3.5"/><path d="M37 7c6 9 6 18 3 26"/><path d="M40 33v4a3 3 0 0 1-6 0" stroke-width="1.5"/>',
	barn: '<path d="M6 22 24 8l18 14v20H6Z"/><path d="M18 42V29h12v13M18 29l12 13M30 29 18 42"/><rect x="21" y="16" width="6" height="5"/>',
	bus: '<rect x="6" y="8" width="36" height="28" rx="4"/><path d="M6 22h36M18 8v14M30 8v14"/><circle cx="14" cy="38" r="4" fill="currentColor"/><circle cx="34" cy="38" r="4" fill="currentColor"/><path d="M10 29h4M34 29h4"/>',
	sack: '<path d="M17 11h14l-4 7c8 4 13 11 13 18 0 6-7 8-16 8s-16-2-16-8c0-7 5-14 13-18Z"/><path d="M19 18h10"/>',
	saw: '<path d="M4 35 32 22v13Z"/><path d="M4 35l2.5 3 2.5-3 2.5 3 2.5-3 2.5 3 2.5-3 2.5 3 2.5-3 2.5 3 2.5-3 2.5 3" stroke-width="1.5"/><path d="M32 18h7a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5h-7Z"/><rect x="36" y="24" width="4" height="8" rx="2"/>',
	mountain: '<path d="M3 41 18 15l8 13 6-9 13 22Z"/><path d="M13 24l5-9 5 8-3-2-2 3-2-3Z" fill="currentColor"/>',
	can: '<ellipse cx="24" cy="11" rx="12" ry="4"/><path d="M12 11v26a12 4 0 0 0 24 0V11"/><path d="M12 18a12 4 0 0 0 24 0M12 30a12 4 0 0 0 24 0" stroke-width="1.5"/>',
	core: '<path d="M15 9c0 6 5 8 5 15s-5 9-5 15M33 9c0 6-5 8-5 15s5 9 5 15"/><path d="M15 9c5-3 13-3 18 0M15 39c5 3 13 3 18 0"/><path d="M24 7V2"/><path d="M24 6c2-3 5-4 8-3" stroke-width="1.5"/><ellipse cx="22.5" cy="23" rx="1.2" ry="2" fill="currentColor"/><ellipse cx="25.5" cy="26" rx="1.2" ry="2" fill="currentColor"/>',
	olives:
		'<path d="M5 41C15 32 27 22 43 8"/><path d="M14 33c-1-5 2-9 7-10-1 5-3 8-7 10ZM24 25c0-5 3-8 8-8-2 5-4 7-8 8ZM33 17c1-4 4-7 8-7-2 4-4 6-8 7Z"/><path d="M17 34c4-1 8 1 9 5-4 1-8-1-9-5ZM27 26c4-1 8 1 9 4-4 1-7 0-9-4Z"/><circle cx="12" cy="42" r="3.5" fill="currentColor"/><circle cx="22" cy="42" r="3.5" fill="currentColor"/><circle cx="35" cy="36" r="3.5" fill="currentColor"/>',
	garden:
		'<path d="M4 42h40"/><path d="M12 42V26M24 42V22M36 42V26"/><circle cx="12" cy="22" r="4"/><circle cx="24" cy="17" r="5"/><circle cx="36" cy="22" r="4"/><path d="M12 34c-4-1-6-4-6-7 4 0 6 3 6 7ZM24 32c4-1 6-4 6-7-4 0-6 3-6 7ZM36 34c-4-1-6-4-6-7 4 0 6 3 6 7Z"/>',
	rat: '<path d="M9 31c0-6 6-10 14-10 6 0 10 3 13 6l8 4-8 2c-3 3-7 4-13 4-8 0-14-1-14-6Z"/><circle cx="31" cy="22" r="3.5"/><circle cx="37" cy="28" r="1" fill="currentColor"/><path d="M9 32c-6 0-7 6-3 9s9 1 12 3"/><path d="M18 37v4M28 37v4"/>',
	pen: '<path d="M24 4l12 18-12 22-12-22Z"/><path d="M24 44V26"/><circle cx="24" cy="23" r="2.5"/><path d="M18 13h12"/>',
	tag: '<path d="M5 25 25 5h17v17L22 42Z"/><circle cx="34" cy="13" r="3"/><path d="M34 13c4-6 8-8 12-8"/>',
	palm: '<path d="M24 45c2-9 3-18 1-27"/><path d="M25 18c-5-6-13-7-20-3 6 0 12 1 20 3ZM25 18c-3-8-9-12-17-12 5 3 11 7 17 12ZM25 18c3-8 9-12 17-12-5 3-11 7-17 12ZM25 18c5-6 13-7 20-3-6 0-12 1-20 3Z"/><circle cx="22" cy="22" r="2" fill="currentColor"/><circle cx="27" cy="22" r="2" fill="currentColor"/><path d="M14 45h20"/>',
	wine: '<path d="M14 5h20c0 12-4 19-10 19S14 17 14 5Z"/><path d="M15 12h18c-1 6-4 10-9 10s-8-4-9-10Z" fill="currentColor" stroke="none"/><path d="M24 24v16M16 42h16"/>',
	whale:
		'<path d="M4 27c0-9 9-14 20-14 9 0 16 6 16 14 0 7-8 12-19 12C10 39 4 34 4 27Z"/><path d="M39 26c2-4 4-8 8-10-2 4-2 8 0 12-3 0-6-1-8-2Z"/><path d="M14 13c0-4-3-6-4-9M14 13c0-4 3-6 4-9" stroke-width="1.5"/><circle cx="11" cy="24" r="1.3" fill="currentColor"/><path d="M5 30c4 2 9 2 13 0" stroke-width="1.5"/>',
	bread: '<path d="M6 23c0-10 36-10 36 0v15H6Z"/><path d="M15 17l4 6M23 16l4 6M31 17l4 6" stroke-width="1.5"/>',
	fish: '<path d="M5 24c8-11 24-11 32 0-8 11-24 11-32 0Z"/><path d="M37 24l9-8v16Z"/><circle cx="13" cy="22" r="1.6" fill="currentColor"/><path d="M21 18c2 4 2 8 0 12" stroke-width="1.5"/>',
	tower: '<path d="M8 44V34h4v-8h4v-8h4v-8h8v8h4v8h4v8h4v10Z"/><path d="M22 44v-6h4v6"/><path d="M20 16h8M16 24h16M12 32h24" stroke-width="1.5"/>',
	flame:
		'<path d="M24 4c5 9 14 14 14 26 0 8-6 14-14 14s-14-6-14-14c0-8 5-12 7-18 2 5 4 8 7 10 2-6 0-12 0-18Z"/><path d="M24 44c-4 0-7-3-7-7 0-5 4-7 5-11 3 3 9 6 9 11 0 4-3 7-7 7Z" fill="currentColor"/>',
	bush: '<path d="M11 36c-6 0-7-9-1-11-1-7 8-10 12-5 2-7 12-7 13 0 6-2 11 6 5 10 4 4 0 8-4 6Z"/><path d="M21 36v8M28 36v8M8 44h32"/><path d="M17 27c2-2 5-2 7 0M27 24c2-2 5-2 7 0" stroke-width="1.5"/>',
	pillar: '<rect x="10" y="5" width="28" height="5" rx="1"/><rect x="8" y="38" width="32" height="5" rx="1"/><path d="M14 10v28M34 10v28M20 10v28M24 10v28M28 10v28" stroke-width="1.5"/>',
	salt: '<path d="M15 19c0-6 18-6 18 0v21a2 2 0 0 1-2 2H17a2 2 0 0 1-2-2Z"/><path d="M15 21h18"/><circle cx="21" cy="16" r="1" fill="currentColor"/><circle cx="24" cy="15" r="1" fill="currentColor"/><circle cx="27" cy="16" r="1" fill="currentColor"/><path d="M20 8l-1-2M24 7V4M28 8l1-2" stroke-width="1.5"/>',
	rain: '<path d="M14 28a8 8 0 0 1 1-16 11 11 0 0 1 21 3 7 7 0 0 1-1 13Z"/><path d="M16 34l-2 6M24 34l-2 6M32 34l-2 6"/>',
	bow: '<path d="M14 5c17 8 17 30 0 38"/><path d="M14 5v38" stroke-width="1.25"/><path d="M6 24h37"/><path d="M38 20l5 4-5 4"/><path d="M6 24l-3-3M6 24l-3 3M10 24l-3-3M10 24l-3 3" stroke-width="1.5"/>',
	sheep:
		'<path d="M15 20c0-6 8-8 11-4 4-4 12-2 12 4 5 1 5 9 0 10 0 5-8 6-11 3-4 3-12 2-12-3-5-1-5-9 0-10Z"/><ellipse cx="10" cy="24" rx="5" ry="4" fill="currentColor"/><path d="M7 21l-3-3" /><path d="M19 34v8M25 35v8M31 35v8M36 33v8"/>',
	bulb: '<path d="M17 31c-6-4-7-11-4-16 3-6 9-8 11-8s8 2 11 8c3 5 2 12-4 16v4H17Z"/><path d="M18 39h12M20 43h8"/><path d="M20 23l2 4 2-4 2 4 2-4" stroke-width="1.5"/><path d="M6 10l3 2M42 10l-3 2M24 1v2" stroke-width="1.5"/>',
	coat: '<clipPath id="rebus-coat-shape"><path d="M18 6l6 4 6-4 10 4 4 20-6 1-2-11v24H12V20l-2 11-6-1 4-20Z"/></clipPath><g clip-path="url(#rebus-coat-shape)" stroke="none"><rect x="0" y="4" width="48" height="7" fill="var(--principle-coral)"/><rect x="0" y="11" width="48" height="7" fill="var(--principle-amber)"/><rect x="0" y="18" width="48" height="7" fill="var(--principle-mint)"/><rect x="0" y="25" width="48" height="7" fill="var(--principle-blue)"/><rect x="0" y="32" width="48" height="7" fill="var(--principle-violet)"/><rect x="0" y="39" width="48" height="7" fill="var(--principle-magenta)"/></g><path d="M18 6l6 4 6-4 10 4 4 20-6 1-2-11v24H12V20l-2 11-6-1 4-20Z"/><path d="M18 6l6 12 6-12M24 18v26" stroke-width="1.5"/>',
	bee: '<ellipse cx="27" cy="29" rx="12" ry="8.5"/><path d="M23 21v16M29 20.5v17M35 22v14" stroke-width="2.5"/><circle cx="12" cy="28" r="4.5"/><path d="M20 21c-6-4-7-12-1-12 4 0 5 6 3 12ZM28 20c-1-6 2-12 7-10 4 2 1 8-5 10Z"/><path d="M39 29h5M10 24l-3-7M13 24v-7" stroke-width="1.5"/>',
	seal: '<circle cx="24" cy="20" r="14" fill="currentColor"/><circle cx="24" cy="20" r="8.5" stroke="var(--bg-raised)" stroke-width="2"/><path d="M24 15v10M19 20h10" stroke="var(--bg-raised)" stroke-width="2"/><path d="M17 32l-4 12 5-2 3 4 3-11M31 32l4 12-5-2-3 4-3-11"/>',
	mic: '<rect x="17" y="4" width="14" height="22" rx="7"/><path d="M17 11h14M17 17h14" stroke-width="1.5"/><path d="M11 21c0 7 6 12 13 12s13-5 13-12"/><path d="M24 33v8M15 43h18"/>',
	rose:
		'<path d="M24 4c-7 0-11 4-11 9 0 6 5 10 11 10s11-4 11-10c0-5-4-9-11-9Z"/><path d="M24 9c-3 0-5 2-5 4.5S21 18 24 18s5-2 5-4.5c0-2-1.5-3.5-3.5-3.5S22.5 11.5 23 13" stroke-width="1.5"/><path d="M24 23v21"/><path d="M24 35c-2-5-7-6-11-4 3 4 7 5 11 4ZM24 30c2-4 6-5 10-3-2 3-6 4-10 3Z"/><path d="M24 27l-3-2M24 40l3-2" stroke-width="1.5"/>',
	owl: '<path d="M13 15 12 7l7 5c3-1 7-1 10 0l7-5-1 8c2 3 3 6 3 10 0 10-6 17-14 17s-14-7-14-17c0-4 1-7 3-10Z"/><circle cx="19" cy="21" r="4.5"/><circle cx="29" cy="21" r="4.5"/><circle cx="19" cy="21" r="1.7" fill="currentColor"/><circle cx="29" cy="21" r="1.7" fill="currentColor"/><path d="M22 27l2 3 2-3Z" fill="currentColor"/><path d="M17 34c2 1.5 4 1.5 7 0 3 1.5 5 1.5 7 0" stroke-width="1.5"/>',
} as const satisfies Record<string, string>;

export type IconName = keyof typeof icons;
export const iconNames = Object.keys(icons) as IconName[];

/** A picture as a complete SVG. Decorative: the clue's text equivalent is on the board. */
export function iconSvg(name: IconName, className = 'rb-svg'): string {
	return `<svg class="${className}" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${icons[name]}</svg>`;
}
