import { readdir, readFile } from 'node:fs/promises';
import { extname, relative, resolve, sep } from 'node:path';
import matter from 'gray-matter';
import GithubSlugger from 'github-slugger';

const root = process.cwd();
const docsRoot = resolve(root, 'content/docs');
const sourcePath = resolve(root, 'content/data/sources.json');
const featureSections = [
	'Definition',
	'Purpose',
	'Mechanism',
	'How to Use',
	'When to Use',
	'When Not to Use',
	'Examples',
	'Comparison',
	'Limitations',
	'Platform Support',
	'References',
];
const platforms = ['codex', 'claude-code', 'opencode-v2'];
const errors = [];
let featureCount = 0;
let supportRecordCount = 0;
let scenarioCount = 0;

async function listMarkdown(directory) {
	const entries = await readdir(directory, { withFileTypes: true });
	const files = await Promise.all(entries.map(async (entry) => {
		const path = resolve(directory, entry.name);
		return entry.isDirectory()
			? listMarkdown(path)
			: ['.md', '.mdx'].includes(extname(entry.name))
				? [path]
				: [];
	}));
	return files.flat();
}

function isIsoDate(value) {
	return typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)
		&& !Number.isNaN(Date.parse(`${value}T00:00:00Z`));
}

function headingIds(content) {
	const slugger = new GithubSlugger();
	const ids = new Set();
	for (const [, sourceText] of content.matchAll(/^#{1,6}\s+(.+)$/gm)) {
		const text = sourceText
			.replace(/`([^`]+)`/g, '$1')
			.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
			.replace(/[*_~]/g, '')
			.replace(/\s+#+\s*$/, '')
			.trim();
		ids.add(slugger.slug(text));
	}
	for (const [, id] of content.matchAll(/\bid=["']([^"']+)["']/g)) ids.add(id);
	return ids;
}

const sources = JSON.parse(await readFile(sourcePath, 'utf8'));
const sourceIds = new Set(sources.map((source) => source.id));
if (sourceIds.size !== sources.length) errors.push('content/data/sources.json contains duplicate IDs.');
for (const source of sources) {
	if (!source.id || !source.title || !source.url?.startsWith('https://') || !source.sourceType || !isIsoDate(source.checkedAt)) {
		errors.push(`Source ${source.id ?? '(missing ID)'} is missing required metadata.`);
	}
}

const files = await listMarkdown(docsRoot);
const pages = new Map();
for (const file of files) {
	const id = relative(docsRoot, file).split(sep).join('/').replace(/\.(md|mdx)$/, '');
	const raw = await readFile(file, 'utf8');
	const { data, content } = matter(raw);
	if (pages.has(id)) errors.push(`Duplicate content route: ${id}`);
	pages.set(id, { file, id, data, content, headingIds: headingIds(content) });
}

const aliases = new Map();
for (const page of pages.values()) {
	for (const alias of page.data.aliases ?? []) aliases.set(alias.replace(/^\/+|\/+$/g, ''), page.id);
}

for (const page of pages.values()) {
	const { data, content, file, id } = page;
	const label = relative(root, file).split(sep).join('/');
	for (const field of ['title', 'description', 'kind']) {
		if (typeof data[field] !== 'string' || !data[field].trim()) errors.push(`${label}: missing ${field}.`);
	}
	if (!isIsoDate(data.updatedAt)) errors.push(`${label}: updatedAt must use YYYY-MM-DD.`);
	if (!Array.isArray(data.summary) || data.summary.length < 2 || data.summary.length > 3 || data.summary.some((item) => typeof item !== 'string' || !item.trim())) {
		errors.push(`${label}: summary must contain 2 to 3 non-empty strings.`);
	}
	if (!Array.isArray(data.tags) || data.tags.length < 1 || data.tags.length > 4 || data.tags.some((item) => typeof item !== 'string' || !item.trim())) {
		errors.push(`${label}: tags must contain 1 to 4 non-empty strings.`);
	} else if (new Set(data.tags).size !== data.tags.length) {
		errors.push(`${label}: tags must not contain duplicates.`);
	}
	for (const sourceId of data.sources ?? []) {
		if (!sourceIds.has(sourceId)) errors.push(`${label}: unknown source ID "${sourceId}".`);
	}
	for (const relatedId of data.related ?? []) {
		const normalized = relatedId.replace(/^\/+|\/+$/g, '');
		if (!pages.has(normalized) && !aliases.has(normalized)) errors.push(`${label}: related page "${relatedId}" does not exist.`);
	}

	if (data.kind === 'feature') {
		featureCount += 1;
		if (!data.module) errors.push(`${label}: feature page must declare module.`);
		const headings = new Set([...content.matchAll(/^##\s+.*[（(]([^）)]+)[）)]\s*$/gm)].map((match) => match[1]));
		for (const section of featureSections) {
			if (!headings.has(section)) errors.push(`${label}: missing feature section "${section}".`);
		}
		const support = data.support ?? [];
		supportRecordCount += support.length;
		const foundPlatforms = new Set(support.map((record) => record.platform));
		for (const platform of platforms) {
			if (!foundPlatforms.has(platform)) errors.push(`${label}: missing support record for ${platform}.`);
		}
		for (const record of support) {
			if (!isIsoDate(record.checkedAt)) errors.push(`${label}: invalid checkedAt for ${record.platform}.`);
			if (!record.checkedVersion || !record.surface || !record.sourceIds?.length) errors.push(`${label}: incomplete support record for ${record.platform}.`);
			for (const sourceId of record.sourceIds ?? []) {
				if (!sourceIds.has(sourceId)) errors.push(`${label}: unknown support source ID "${sourceId}".`);
				if (!(data.sources ?? []).includes(sourceId)) errors.push(`${label}: support source ID "${sourceId}" is missing from page references.`);
			}
			if (record.status === 'supported' && !record.details) errors.push(`${label}: supported ${record.platform} record needs a scope or behavior note.`);
			if (record.status === 'unconfirmed' && !record.alternative && !record.details) {
				errors.push(`${label}: unconfirmed ${record.platform} record needs an explanation or alternative.`);
			}
			if (record.status === 'unsupported' && !record.details) errors.push(`${label}: unsupported ${record.platform} record needs evidence details.`);
		}
	}

	if (data.kind === 'scenario') {
		scenarioCount += 1;
		const headings = new Set([...content.matchAll(/^##\s+(.+)$/gm)].map((match) => match[1].trim()));
		for (const section of ['任務目標', '前置條件', '操作順序', 'Prompt 範例', '其他平台差異', '失敗處理', '驗收標準']) {
			if (!headings.has(section)) errors.push(`${label}: missing scenario section "${section}".`);
		}
		if (!['codex', 'claude-code', 'opencode'].includes(data.primaryPlatform)) errors.push(`${label}: missing valid primaryPlatform.`);
		if (typeof data.primaryVersion !== 'string' || !data.primaryVersion.trim()) errors.push(`${label}: missing primaryVersion.`);
		if (data.primaryPlatform === 'opencode' && !/\b2\.\d+\.\d+\b/.test(data.primaryVersion ?? '')) errors.push(`${label}: OpenCode scenarios must state a V2 version in primaryVersion.`);
		if (!Array.isArray(data.features) || data.features.length === 0) errors.push(`${label}: add at least one feature link.`);
		for (const feature of data.features ?? []) {
			if (!pages.has(feature)) errors.push(`${label}: scenario feature "${feature}" does not exist.`);
		}
	}

	for (const [, href, fragment] of content.matchAll(/\]\((\/[^\s)#?]*)(?:#([^\s)]*))?\)/g)) {
		const route = href.replace(/^\/+|\/+$/g, '');
		if (!route) continue;
		const target = pages.get(route) ?? pages.get(aliases.get(route));
		if (!target) {
			errors.push(`${label}: internal link "${href}" does not resolve to a content page.`);
		} else if (fragment && !target.headingIds.has(decodeURIComponent(fragment))) {
			errors.push(`${label}: internal anchor "${href}#${fragment}" does not resolve to a heading or ID.`);
		}
	}
	void id;
}

if (scenarioCount < 9) errors.push(`Expected at least 9 scenario pages; found ${scenarioCount}.`);
if (supportRecordCount < 39) errors.push(`Expected at least 39 platform support records; found ${supportRecordCount}.`);

if (errors.length) {
	console.error(`Content validation failed with ${errors.length} issue(s):`);
	for (const error of errors) console.error(`- ${error}`);
	process.exitCode = 1;
} else {
	console.log(`Content validation passed: ${pages.size} pages, ${featureCount} feature pages, ${supportRecordCount} support records, ${scenarioCount} scenarios, ${sources.length} sources.`);
}
