import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';

const sourcesPath = resolve('content/data/sources.json');
const args = new Map();
for (let index = 2; index < process.argv.length; index += 1) {
	if (process.argv[index].startsWith('--')) args.set(process.argv[index].slice(2), process.argv[++index]);
}
const statePath = resolve(args.get('state') ?? '.source-audit/state.json');
const reportPath = resolve(args.get('report') ?? '.source-audit/report.md');
const sources = JSON.parse(await readFile(sourcesPath, 'utf8'));
let previous = {};
try {
	previous = JSON.parse(await readFile(statePath, 'utf8'));
} catch (error) {
	if (error.code !== 'ENOENT') throw error;
}

async function inspectSource(source) {
	const prior = previous[source.id];
	const releaseMatch = source.url.match(/^https:\/\/github\.com\/([^/]+)\/([^/]+)\/releases\/tag\/([^/?#]+)\/?$/);
	const auditUrl = releaseMatch
		? `https://api.github.com/repos/${releaseMatch[1]}/${releaseMatch[2]}/releases/tags/${releaseMatch[3]}`
		: source.url;
	const headers = { 'user-agent': 'HarnessNoteSourceAudit/1.0', accept: 'text/html,application/json,application/xml,*/*' };
	if (prior?.etag) headers['if-none-match'] = prior.etag;
	if (prior?.lastModified) headers['if-modified-since'] = prior.lastModified;
	let response;
	let method = 'HEAD';
	let errorMessage;
	try {
		response = await fetch(auditUrl, { method, headers, redirect: 'follow', signal: AbortSignal.timeout(15000) });
		if ([403, 405, 501].includes(response.status)) {
			await response.body?.cancel();
			method = 'GET';
			response = await fetch(auditUrl, {
				method,
				headers: { ...headers, range: 'bytes=0-0' },
				redirect: 'follow',
				signal: AbortSignal.timeout(15000),
			});
		}
		await response.body?.cancel();
	} catch (error) {
		errorMessage = error.name === 'TimeoutError' ? 'timeout' : error.message;
	}

	const statusCode = response?.status;
	const etag = response?.headers.get('etag') ?? (statusCode === 304 ? prior?.etag : null) ?? null;
	const lastModified = response?.headers.get('last-modified') ?? (statusCode === 304 ? prior?.lastModified : null) ?? null;
	const finalUrl = response?.url ?? source.url;
	let change = '需人工比對';
	if (errorMessage) change = '連線錯誤';
	else if (statusCode === 304) change = '未變更';
	else if (!prior) change = '建立基準';
	else if (prior.auditUrl !== auditUrl) change = '更新監測端點，重設基準';
	else if (prior.finalUrl && prior.finalUrl !== finalUrl) change = '轉址變更';
	// Prefer Last-Modified where available; GitHub release HTML ETags can change while the release itself does not.
	else if (prior.lastModified && lastModified) change = prior.lastModified === lastModified ? '未變更' : '來源有變更';
	else if (prior.etag && etag) change = prior.etag === etag ? '未變更' : '來源有變更';

	return {
		source,
		method,
		statusCode: statusCode ?? null,
		etag,
		lastModified,
		finalUrl,
		change,
		errorMessage,
		state: { auditUrl, etag, lastModified, finalUrl, statusCode: statusCode ?? null },
	};
}

async function mapLimit(items, limit, callback) {
	const results = new Array(items.length);
	let nextIndex = 0;
	await Promise.all(Array.from({ length: Math.min(limit, items.length) }, async () => {
		while (nextIndex < items.length) {
			const index = nextIndex;
			nextIndex += 1;
			results[index] = await callback(items[index]);
		}
	}));
	return results;
}

const results = await mapLimit(sources, 4, inspectSource);
const nextState = Object.fromEntries(results.map(({ source, state }) => [source.id, state]));
const date = new Date().toISOString();
const rows = results.map(({ source, method, statusCode, etag, lastModified, finalUrl, change, errorMessage }) => {
	const cell = (value) => String(value ?? '—').replaceAll('|', '\\|').replaceAll('\n', ' ');
	const status = errorMessage ? `${method} error: ${errorMessage}` : `${method} ${statusCode}`;
	return `| [${cell(source.id)}](${source.url}) | ${cell(source.title)} | ${cell(change)} | ${cell(status)} | ${cell(etag)} | ${cell(lastModified)} | ${cell(finalUrl)} |`;
});
const report = [
	'# Harness Note source audit',
	'',
	`Checked at: ${date}`,
	'This report records public response metadata only. Review changed or unavailable sources manually; the audit does not edit content or support claims.',
	'',
	`Checked ${results.length} registered sources.`,
	'',
	'| Source | Title | Change | HTTP | ETag | Last-Modified | Final URL |',
	'| --- | --- | --- | --- | --- | --- | --- |',
	...rows,
	'',
].join('\n');

await mkdir(dirname(statePath), { recursive: true });
await mkdir(dirname(reportPath), { recursive: true });
await writeFile(statePath, `${JSON.stringify(nextState, null, 2)}\n`);
await writeFile(reportPath, report);
if (process.env.GITHUB_STEP_SUMMARY) {
	const summaryPath = resolve(process.env.GITHUB_STEP_SUMMARY);
	await writeFile(summaryPath, report, { flag: 'a' });
}
console.log(`Source audit wrote ${reportPath}; ${results.filter((result) => result.change === '來源有變更' || result.change === '轉址變更').length} source(s) changed, ${results.filter((result) => result.errorMessage || result.statusCode >= 400).length} unavailable.`);
