// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://docs.bline.run',
  integrations: [
    starlight({
      title: 'BLine',
      description: 'Draw a path in BLine Web and run it on your FRC robot with BLine-Lib.',
      logo: { src: './src/assets/bline-icon.svg' },
      favicon: '/favicon.svg',
      customCss: ['./src/styles/bline.css'],
      social: [
        { icon: 'github', label: 'BLine-Lib on GitHub', href: 'https://github.com/edanliahovetsky/BLine-Lib' },
        { icon: 'discourse', label: 'Chief Delphi', href: 'https://www.chiefdelphi.com/t/introducing-bline-a-new-rapid-polyline-autonomous-path-planning-suite/509778' },
      ],
      head: [
        { tag: 'script', attrs: { src: '/js/replay.js', defer: true } },
        { tag: 'script', attrs: { src: '/js/sim-data.js', defer: true } },
        { tag: 'script', attrs: { src: '/js/docs.js', defer: true } },
      ],
      components: {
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
          label: 'BLine-Lib',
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
        { label: 'Troubleshooting', slug: 'troubleshooting' },
        {
          label: 'Reference',
          items: [
            { label: 'Path JSON', slug: 'reference/path-json' },
            { label: 'Config JSON', slug: 'reference/config-json' },
            { label: 'Library Details', slug: 'reference/library' },
            { label: 'Versions', slug: 'reference/versions' },
            { label: 'Java API', link: 'https://github.com/edanliahovetsky/BLine-Lib', attrs: { target: '_blank' } },
          ],
        },
      ],
    }),
  ],
});
