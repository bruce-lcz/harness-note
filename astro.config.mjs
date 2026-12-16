import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { unified } from '@astrojs/markdown-remark';

const rawBase = process.env.SITE_BASE?.trim();
const base = rawBase
	? rawBase === '/'
		? '/'
		: `/${rawBase.replace(/^\/+|\/+$/g, '')}`
	: '/harness-note';
const basePrefix = base === '/' ? '' : base;

function prefixInternalLinks() {
	return (tree) => {
		if (!basePrefix) return;
		function visit(node) {
			if (node.type === 'element' && node.tagName === 'a' && typeof node.properties?.href === 'string' && /^\/(?!\/)/.test(node.properties.href) && !node.properties.href.startsWith(`${basePrefix}/`)) {
				node.properties.href = `${basePrefix}${node.properties.href}`;
			}
			for (const child of node.children ?? []) visit(child);
		}
		visit(tree);
	};
}

export default defineConfig({
	site: 'https://brucelcz.com',
	base,
	markdown: { processor: unified({ rehypePlugins: [prefixInternalLinks] }) },
	output: 'static',
	trailingSlash: 'always',
	integrations: [
		starlight({
			title: 'Harness Note',
			description: 'Codex、Claude Code 與 OpenCode 開發代理工具的繁體中文參考與實務指南。',
			favicon: '/favicon.svg',
			defaultLocale: 'root',
			locales: {
				root: { label: '繁體中文', lang: 'zh-TW' },
			},
			customCss: ['/src/styles/site.css'],
			components: {
				PageTitle: './src/components/PageTitle.astro',
				PageSidebar: './src/components/PageSidebar.astro',
				ThemeSelect: './src/components/ThemeSelect.astro',
			},
			pagefind: true,
			lastUpdated: true,
			pagination: true,
			sidebar: [
				{ label: '開始', items: [{ slug: 'start', label: '學習入口' }] },
				{
					label: '核心能力',
					items: [
						{ slug: 'fundamentals', label: '運作基礎' },
						{
							label: '指令與工作階段',
							collapsed: true,
							items: [
								{ slug: 'commands', label: '指令總覽' },
								{ slug: 'commands/goal', label: 'Goal' }, { slug: 'commands/plan', label: 'Plan' },
								{ slug: 'commands/review', label: 'Review' }, { slug: 'commands/new-session', label: 'New Session' },
								{ slug: 'commands/fork', label: 'Fork' }, { slug: 'commands/resume', label: 'Resume' },
							],
						},
						{
							label: 'Context Engineering',
							collapsed: true,
							items: [
								{ slug: 'context' }, { slug: 'context/compact' },
								{ slug: 'context/context-window' }, { slug: 'context/thinking' },
							],
						},
						{
							label: 'Agent Instructions',
							collapsed: true,
							items: [{ slug: 'instructions' }, { slug: 'instructions/agent-instructions' }],
						},
						{
							label: 'Agent Skills',
							collapsed: true,
							items: [{ slug: 'skills' }, { slug: 'skills/agent-skills' }],
						},
						{
							label: 'Tools and MCP',
							collapsed: true,
							items: [{ slug: 'tools-mcp' }, { slug: 'tools-mcp/mcp' }, { slug: 'tools-mcp/permissions' }],
						},
						{
							label: 'Agent Orchestration',
							collapsed: true,
							items: [{ slug: 'orchestration' }, { slug: 'orchestration/subagents' }],
						},
					],
				},
				{
					label: '工作與維護',
					items: [
						{ label: 'Development Workflow', collapsed: true, items: [{ slug: 'workflow' }, { slug: 'workflow/development-loop' }] },
						{ label: 'Automation', collapsed: true, items: [{ slug: 'automation' }, { slug: 'automation/automation' }] },
						{ slug: 'best-practices', label: 'Best Practices' },
					],
				},
				{
					label: '情境教學',
					items: [
						{ slug: 'scenarios', label: '情境索引' },
						{
							label: '完整案例',
							collapsed: true,
							items: [
								{ slug: 'scenarios/new-website' }, { slug: 'scenarios/large-refactor' },
								{ slug: 'scenarios/debugging' }, { slug: 'scenarios/long-running-work' },
								{ slug: 'scenarios/context-budget' }, { slug: 'scenarios/knowledge-base' },
								{ slug: 'scenarios/skills-and-mcp' }, { slug: 'scenarios/code-review' },
								{ slug: 'scenarios/automation-maintenance' },
							],
						},
					],
				},
				{
					label: '平台與版本',
					items: [
						{ slug: 'compare', label: 'Platform Comparison' },
						{ label: '平台指南', collapsed: true, items: [
							{ slug: 'platforms/codex' }, { slug: 'platforms/claude-code' }, { slug: 'platforms/opencode' },
						] },
					],
				},
			],
			head: [
				{
					tag: 'link',
					attrs: { rel: 'icon', href: `${basePrefix}/favicon.ico`, sizes: '32x32' },
				},
				{
					tag: 'link',
					attrs: { rel: 'apple-touch-icon', href: `${basePrefix}/apple-touch-icon.png` },
				},
				{
					tag: 'script',
					attrs: { is: 'inline', 'data-theme-bootstrap': '' },
					content: `try { const saved = localStorage.getItem('harness-note-theme'); const theme = saved === 'dark' ? 'dark' : saved === 'auto' ? (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark') : 'light'; document.documentElement.dataset.theme = theme; } catch { document.documentElement.dataset.theme = 'light'; }`,
				},
			],
		}),
	],
});
