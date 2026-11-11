// BLine Web v1.0.0 lessons. IDs, titles, and durations come from BLine-Web src/ui/tours.
// Thumbnails in public/media/lessons/<id>.jpg are captured from https://bline.run/?lesson=<id>.

export interface LessonInfo { id: string; title: string; min: number; covers: string; group: string }

export const lessons: LessonInfo[] = [
  { group: 'Basics', id: 'getting-started', title: 'Getting Started', min: 3, covers: 'Canvas, toolbar, sidebar, menus, and Path Groups' },
  { group: 'Basics', id: 'bline-fundamentals', title: 'BLine Fundamentals', min: 5, covers: 'Waypoints, translation targets, and element order' },
  { group: 'Basics', id: 'path-tuning', title: 'Path Tuning', min: 6, covers: 'Handoff radii, velocity limits, and generated constraints' },
  { group: 'Basics', id: 'rotation-targets', title: 'Rotation targets', min: 4, covers: 'Rotation targets and profiled rotation' },
  { group: 'Basics', id: 'event-triggers', title: 'Event triggers', min: 3, covers: 'Event triggers and Lib Keys' },
  { group: 'Settings', id: 'robot-settings', title: 'Robot', min: 4, covers: 'Robot dimensions and protrusions' },
  { group: 'Settings', id: 'settings-path-defaults', title: 'Path Defaults', min: 2, covers: 'Default motion limits and end tolerances' },
  { group: 'Settings', id: 'settings-field', title: 'Field', min: 2, covers: 'Field images and the meter grid' },
  { group: 'Settings', id: 'settings-generator', title: 'Generator', min: 2, covers: 'Safety factors and automatic generation' },
  { group: 'Settings', id: 'settings-event-triggers', title: 'Event Triggers', min: 2, covers: 'Managing Lib Keys' },
  { group: 'Projects', id: 'import-export', title: 'Importing and Exporting', min: 3, covers: 'Moving autos folders to and from a robot project' },
  { group: 'Projects', id: 'path-management', title: 'Path Management', min: 4, covers: 'Path Groups' },
  { group: 'Projects', id: 'use-bline-offline', title: 'How to use BLine offline', min: 1, covers: 'Working without an internet connection' },
  { group: 'Advanced', id: 'current-pose-start', title: 'Advanced — Current-pose Starts', min: 3, covers: "Paths that start at the robot's current pose" },
  { group: 'Advanced', id: 'handoff-modes', title: 'Advanced — Handoff Modes', min: 3, covers: 'Radius and Progress handoffs' },
  { group: 'Advanced', id: 'linked-elements', title: 'Advanced — Linked Elements', min: 4, covers: 'Sharing waypoints between paths' },
  { group: 'Advanced', id: 'path-linking', title: 'Advanced — Path Linking', min: 4, covers: 'Connecting the end of one path to the start of another' },
];

const small = new Set(['a', 'an', 'and', 'as', 'at', 'for', 'in', 'of', 'on', 'or', 'the', 'to', 'with']);

/** Display title: drops the category prefix, adds "Settings:" for settings lessons, Title Case. */
export function lessonTitle(id: string, title: string): string {
  const base = id === 'getting-started' ? 'Getting Started with BLine Web' : title.replace(/^Advanced — /, '');
  const cased = base
    .split(' ')
    .map((w, i) => (i > 0 && small.has(w) ? w : w.charAt(0).toUpperCase() + w.slice(1)))
    .join(' ');
  return (id === 'robot-settings' || id.startsWith('settings-') ? 'Settings: ' : '') + cased;
}

export const lessonUrl = (id: string) => `https://bline.run/?lesson=${id}`;
