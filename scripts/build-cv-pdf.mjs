// Prints the built My CV page (dist/resume/index.html) to
// public/Samuel-Kelechi-CV.pdf, the file behind "Download PDF". Runs after
// `astro build` (see package.json), with no extra packages: it serves dist/
// on a local port and drives an installed Chrome, Chromium, or Edge over the
// DevTools protocol. The page's @media print rules decide what the PDF shows.
//
// The PDF is committed, so hosts without a browser (such as Netlify's build)
// serve the committed copy. A fingerprint of the files the CV is built from
// (scripts/cv-pdf.hash) says whether that copy is current:
// - current: nothing is printed, so the PDF only changes when the CV does;
// - out of date, browser found: the PDF is printed again and the hash updated;
// - out of date, no browser: the build fails, so an outdated PDF is never
//   deployed. Run `npm run build` locally and commit both files, or set
//   CV_PDF_ALLOW_STALE=1 to deploy anyway.
//
// `npm run cv:pdf` prints it again regardless (after a build).

import { spawn, execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync } from 'node:fs';
import { copyFile, mkdtemp, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const FILE = 'Samuel-Kelechi-CV.pdf';
const PAGE = '/resume/';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const publicPdf = path.join(root, 'public', FILE);
const distPdf = path.join(dist, FILE);
const hashFile = path.join(root, 'scripts', 'cv-pdf.hash');
const force = process.argv.includes('--force');

// Everything that changes the CV's content or look.
const SOURCES = [
	'src/pages/resume.astro',
	'src/data/cv.ts',
	'src/data/contact.ts',
	'src/layouts/BaseLayout.astro',
	'src/styles',
	'public/fonts',
	'scripts/build-cv-pdf.mjs',
];

const log = (message) => console.log(`[cv-pdf] ${message}`);

async function fingerprint() {
	const hash = createHash('sha256');
	const add = async (relative) => {
		const full = path.join(root, relative);
		if (!existsSync(full)) return;
		const entries = await readdir(full, { withFileTypes: true }).catch(() => null);
		if (entries) {
			for (const entry of entries.map((e) => e.name).sort()) await add(path.posix.join(relative, entry));
			return;
		}
		hash.update(`${relative}\0`);
		// Line endings don't change the CV.
		const bytes = await readFile(full);
		hash.update(/\.(woff2?|ttf|otf)$/.test(relative) ? bytes : bytes.toString('utf8').replace(/\r\n/g, '\n'));
		hash.update('\0');
	};
	for (const source of SOURCES) await add(source);
	return hash.digest('hex');
}

function findBrowser() {
	const candidates = [
		process.env.CHROME_PATH,
		'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
		'/Applications/Chromium.app/Contents/MacOS/Chromium',
		'/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
		'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
		'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
		'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
	];
	for (const candidate of candidates) if (candidate && existsSync(candidate)) return candidate;
	for (const name of ['google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser', 'microsoft-edge']) {
		try {
			const found = execFileSync('which', [name], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
			if (found) return found;
		} catch {
			// Not installed.
		}
	}
	return null;
}

const TYPES = {
	'.html': 'text/html; charset=utf-8',
	'.css': 'text/css',
	'.js': 'text/javascript',
	'.svg': 'image/svg+xml',
	'.png': 'image/png',
	'.jpg': 'image/jpeg',
	'.webp': 'image/webp',
	'.woff2': 'font/woff2',
	'.woff': 'font/woff',
	'.ico': 'image/x-icon',
};

// A minimal static server for dist/, so root-relative URLs (fonts, CSS) work.
function serveDist() {
	const server = createServer(async (request, response) => {
		try {
			let pathname = decodeURIComponent(new URL(request.url, 'http://x').pathname);
			if (pathname.endsWith('/')) pathname += 'index.html';
			const file = path.join(dist, path.normalize(pathname));
			if (!file.startsWith(dist)) throw new Error('outside dist');
			const body = await readFile(file);
			response.writeHead(200, { 'content-type': TYPES[path.extname(file)] ?? 'application/octet-stream' });
			response.end(body);
		} catch {
			response.writeHead(404);
			response.end();
		}
	});
	return new Promise((resolve) => server.listen(0, '127.0.0.1', () => resolve(server)));
}

async function waitFor(check, what, ms = 15000) {
	const end = Date.now() + ms;
	while (Date.now() < end) {
		const value = await check();
		if (value) return value;
		await new Promise((r) => setTimeout(r, 100));
	}
	throw new Error(`Timed out waiting for ${what}`);
}

async function printPdf(browserPath) {
	const server = await serveDist();
	const profile = await mkdtemp(path.join(tmpdir(), 'cv-pdf-'));
	const browser = spawn(
		browserPath,
		[
			'--headless=new',
			'--disable-gpu',
			'--no-first-run',
			'--no-default-browser-check',
			'--disable-extensions',
			`--user-data-dir=${profile}`,
			'--remote-debugging-port=0',
			'about:blank',
		],
		{ stdio: 'ignore' },
	);
	try {
		const portFile = path.join(profile, 'DevToolsActivePort');
		const port = await waitFor(
			async () => (await readFile(portFile, 'utf8').catch(() => '')).split('\n')[0],
			'the browser to start',
		);
		const targets = await waitFor(
			async () => {
				const list = await fetch(`http://127.0.0.1:${port}/json/list`).then((r) => r.json()).catch(() => []);
				return list.find((t) => t.type === 'page');
			},
			'a browser tab',
		);

		const socket = new WebSocket(targets.webSocketDebuggerUrl);
		await new Promise((resolve, reject) => {
			socket.addEventListener('open', resolve, { once: true });
			socket.addEventListener('error', reject, { once: true });
		});
		let id = 0;
		const pending = new Map();
		const listeners = new Map();
		socket.addEventListener('message', (event) => {
			const message = JSON.parse(event.data);
			if (message.id && pending.has(message.id)) {
				const { resolve, reject } = pending.get(message.id);
				pending.delete(message.id);
				message.error ? reject(new Error(message.error.message)) : resolve(message.result);
			} else if (message.method) listeners.get(message.method)?.();
		});
		const send = (method, params = {}) =>
			new Promise((resolve, reject) => {
				pending.set(++id, { resolve, reject });
				socket.send(JSON.stringify({ id, method, params }));
			});

		await send('Page.enable');
		await send('Emulation.setEmulatedMedia', {
			features: [
				{ name: 'prefers-color-scheme', value: 'light' },
				{ name: 'prefers-reduced-motion', value: 'reduce' },
			],
		});
		const loaded = new Promise((resolve) => listeners.set('Page.loadEventFired', resolve));
		await send('Page.navigate', { url: `http://127.0.0.1:${server.address().port}${PAGE}` });
		await loaded;
		const check = await send('Runtime.evaluate', {
			expression: `document.fonts.ready.then(() => {
				document.title = 'Samuel Kelechi - CV';
				return !!document.querySelector('.resume-columns');
			})`,
			awaitPromise: true,
			returnByValue: true,
		});
		if (!check.result?.value) throw new Error(`${PAGE} has no CV content`);

		const { data } = await send('Page.printToPDF', {
			printBackground: true,
			preferCSSPageSize: true,
			scale: 0.72,
			displayHeaderFooter: false,
			generateTaggedPDF: true,
			generateDocumentOutline: true,
		});
		socket.close();
		return Buffer.from(data, 'base64');
	} finally {
		browser.kill();
		server.close();
		await new Promise((r) => setTimeout(r, 300));
		await rm(profile, { recursive: true, force: true }).catch(() => {});
	}
}

async function main() {
	if (!existsSync(path.join(dist, 'resume', 'index.html'))) {
		throw new Error('dist/resume/index.html is missing. Run `astro build` first.');
	}
	const hash = await fingerprint();
	const stored = (await readFile(hashFile, 'utf8').catch(() => '')).trim();
	const current = stored === hash && existsSync(publicPdf);

	if (current && !force) {
		if (!existsSync(distPdf)) await copyFile(publicPdf, distPdf);
		log(`${FILE} is up to date.`);
		return;
	}

	const browserPath = findBrowser();
	if (!browserPath) {
		const message = `${FILE} is out of date with the CV, and no Chrome, Chromium, or Edge was found to print it. Run \`npm run build\` on a machine with Chrome and commit public/${FILE} and scripts/cv-pdf.hash (or set CHROME_PATH).`;
		if (process.env.CV_PDF_ALLOW_STALE) {
			log(`Warning: ${message} Continuing because CV_PDF_ALLOW_STALE is set.`);
			return;
		}
		throw new Error(message);
	}

	log(`Printing ${PAGE} to ${FILE}…`);
	const pdf = await printPdf(browserPath);
	if (pdf.subarray(0, 5).toString() !== '%PDF-') throw new Error('The browser did not return a PDF.');
	await writeFile(publicPdf, pdf);
	await writeFile(distPdf, pdf);
	await writeFile(hashFile, `${hash}\n`);
	log(`Wrote public/${FILE} (${Math.round(pdf.length / 1024)} KB). Commit it with scripts/cv-pdf.hash.`);
}

main().catch((error) => {
	console.error(`[cv-pdf] ${error.message}`);
	process.exit(1);
});
