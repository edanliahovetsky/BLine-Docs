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
          label: 'Get started',
          items: [
            { label: 'Why BLine', slug: 'start/why' },
            { label: 'Install', slug: 'start/install' },
            { label: 'Your first auto', slug: 'start/first-auto' },
            { label: 'Tune your robot', slug: 'start/tune' },
            { label: 'Coming from PathPlanner', slug: 'start/from-pathplanner' },
            { label: 'Coming from BLine 2026', slug: 'start/from-2026' },
          ],
        },
        {
          label: 'Use the editor',
          items: [
            { label: 'All lessons', slug: 'editor/lessons' },
            { label: 'Draw a path', slug: 'editor/draw' },
            { label: 'Speed & constraints', slug: 'editor/constraints' },
            { label: 'Handoffs', slug: 'editor/handoffs' },
            { label: 'Projects & your robot', slug: 'editor/projects' },
            { label: 'Reuse paths', slug: 'editor/reuse' },
          ],
        },
        {
          label: 'How BLine works',
          items: [
            { label: 'Following a path', slug: 'concepts/following' },
            { label: 'Coordinates & alliances', slug: 'concepts/coordinates' },
          ],
        },
        {
          label: 'Robot code',
          items: [
            { label: 'Connect your drivetrain', slug: 'robot/connect' },
            { label: 'Build autos', slug: 'robot/autos' },
            { label: 'Run actions with events', slug: 'robot/events' },
            { label: 'See it: logging & preview', slug: 'robot/logging' },
            { label: 'Recipes', slug: 'robot/recipes' },
          ],
        },
        {
          label: 'Help',
          items: [
            { label: 'Troubleshooting', slug: 'help/troubleshooting' },
            { label: 'Can BLine do…?', slug: 'help/faq' },
          ],
        },
        {
          label: 'Reference',
          collapsed: true,
          items: [
            { label: 'Path & config JSON', slug: 'reference/json' },
            { label: 'Editor settings', slug: 'reference/settings' },
            { label: 'Library details', slug: 'reference/library' },
            { label: 'Keyboard shortcuts', slug: 'reference/shortcuts' },
            { label: 'Versions', slug: 'reference/versions' },
            { label: 'Java API ↗', link: 'https://github.com/edanliahovetsky/BLine-Lib', attrs: { target: '_blank' } },
          ],
        },
      ],
    }),
  ],
});
