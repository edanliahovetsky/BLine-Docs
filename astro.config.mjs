// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import rehypeDocs from './src/plugins/rehype-docs.mjs';

export default defineConfig({
  site: 'https://docs.bline.run',
  markdown: { rehypePlugins: [rehypeDocs] },
  // 2026 documentation paths. BLine Web links to /getting-started/tuning/ directly.
  redirects: {
    '/getting-started/prerequisites': '/getting-started/installation/',
    '/getting-started/tuning': '/lib/tuning/',
    '/concepts/constraints': '/web/constraints/',
    '/concepts/design-philosophy': '/getting-started/how-bline-works/',
    '/concepts/event-triggers': '/lib/event-triggers/',
    '/concepts/key-parameters': '/lib/tuning/',
    '/concepts/path-elements': '/web/editing-paths/',
    '/gui': '/web/editing-paths/',
    '/gui/canvas': '/web/editing-paths/',
    '/gui/exporting': '/web/projects/',
    '/gui/linked-elements': '/web/path-groups/',
    '/gui/menu-bar': '/web/projects/',
    '/gui/protrusions': '/web/settings/',
    '/gui/sidebar': '/web/editing-paths/',
    '/gui/simulation': '/web/editing-paths/',
    '/lib': '/lib/getting-started/',
    '/lib/api-reference': '/reference/library/',
    '/lib/field-visualization': '/lib/logging/',
    '/lib/flip-and-mirror': '/lib/alliance-flip/',
    '/lib/follow-path': '/lib/follow-a-path/',
    '/lib/path-construction': '/lib/follow-a-path/',
    '/lib/pre-match': '/lib/build-an-auto/',
    '/reference/keyboard-shortcuts': '/web/shortcuts/',
    '/common-issues': '/troubleshooting/',
    '/usage-tips': '/lib/tuning/',
    '/beta/2027-beta-1': '/reference/versions/',
    '/beta/2027-beta-2': '/reference/versions/',
  },
  integrations: [
    starlight({
      title: 'BLine',
      description: 'Documentation for BLine, a path planning and following system for FRC robots.',
      logo: { src: './src/assets/bline-icon.svg' },
      favicon: '/favicon.svg',
      customCss: ['./src/styles/bline.css'],
      expressiveCode: {
        defaultProps: { wrap: true, preserveIndent: true },
        styleOverrides: {
          borderRadius: '0.5rem',
          borderColor: 'var(--sl-color-gray-5)',
          codeBackground: 'var(--sl-color-gray-6)',
          frames: {
            frameBoxShadowCssValue: 'none',
            editorTabBarBackground: 'var(--sl-color-gray-6)',
            editorActiveTabBackground: 'var(--sl-color-gray-6)',
            editorActiveTabIndicatorTopColor: 'transparent',
            editorActiveTabIndicatorBottomColor: 'var(--sl-color-gray-4)',
            editorTabBarBorderBottomColor: 'var(--sl-color-gray-5)',
            terminalTitlebarBackground: 'var(--sl-color-gray-6)',
            terminalTitlebarBorderBottomColor: 'var(--sl-color-gray-5)',
          },
        },
      },
      social: [
        { icon: 'github', label: 'BLine Lib on GitHub', href: 'https://github.com/edanliahovetsky/BLine-Lib' },
        { icon: 'discourse', label: 'Chief Delphi', href: 'https://www.chiefdelphi.com/t/introducing-bline-a-new-rapid-polyline-autonomous-path-planning-suite/509778' },
      ],
      head: [
        { tag: 'script', attrs: { src: '/js/replay.js', defer: true } },
        { tag: 'script', attrs: { src: '/js/sim-data.js', defer: true } },
        { tag: 'script', attrs: { src: '/js/docs.js', defer: true } },
      ],
      components: {
        Header: './src/components/Header.astro',
        SocialIcons: './src/components/HeaderLinks.astro',
      },
      sidebar: [
        {
          label: 'Getting Started',
          items: [
            { label: 'Installation', slug: 'getting-started/installation' },
            { label: 'Quick Start', slug: 'getting-started/quick-start' },
            { label: 'How BLine Works', slug: 'getting-started/how-bline-works' },
            { label: 'Migrating from 2026', slug: 'getting-started/migrating-from-2026' },
            { label: 'Coming from PathPlanner', slug: 'getting-started/coming-from-pathplanner' },
          ],
        },
        {
          label: 'BLine Web',
          items: [
            { label: 'Lessons', slug: 'web/lessons' },
            { label: 'Projects and Files', slug: 'web/projects' },
            { label: 'Editing Paths', slug: 'web/editing-paths' },
            { label: 'Constraints', slug: 'web/constraints' },
            { label: 'Path Groups and Linking', slug: 'web/path-groups' },
            { label: 'Settings', slug: 'web/settings' },
            { label: 'Controls and Shortcuts', slug: 'web/shortcuts' },
          ],
        },
        {
          label: 'BLine Lib',
          items: [
            { label: 'Getting Started', slug: 'lib/getting-started' },
            { label: 'Follow a Path', slug: 'lib/follow-a-path' },
            { label: 'Build an Auto', slug: 'lib/build-an-auto' },
            { label: 'Event Triggers', slug: 'lib/event-triggers' },
            { label: 'Alliance Flip and Mirror', slug: 'lib/alliance-flip' },
            { label: 'Tuning', slug: 'lib/tuning' },
            { label: 'Logging', slug: 'lib/logging' },
            { label: 'Rotation Overrides', slug: 'lib/rotation-overrides' },
            { label: 'Recipes', slug: 'lib/recipes' },
          ],
        },
        {
          label: 'Resources',
          items: [
            { label: 'Troubleshooting', slug: 'troubleshooting' },
            { label: 'Teams Using BLine', slug: 'teams' },
          ],
        },
        {
          label: 'Reference',
          items: [
            { label: 'Path JSON', slug: 'reference/path-json' },
            { label: 'Config JSON', slug: 'reference/config-json' },
            { label: 'Library Details', slug: 'reference/library' },
            { label: 'Versions', slug: 'reference/versions' },
            { label: 'Java API', link: '/api/', attrs: { target: '_blank' } },
          ],
        },
      ],
    }),
  ],
});
