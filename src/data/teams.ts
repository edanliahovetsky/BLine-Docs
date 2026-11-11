// 2026 adoption data. Source: edanliahovetsky.github.io (BLine section, rechecked Oct 13 2026).

export const stats = [
  { value: '50+', label: 'teams run BLine' },
  { value: '6', label: 'countries' },
  { value: '24', label: 'teams at the 2026 FIRST Championship' },
  { value: '17', label: 'blue banners won in 2026' },
];

/** Championship montage, in clip order (1.6 s per cut). */
export const montage = [
  { team: '4522', where: 'Johnson Division' },
  { team: '3476', where: 'Archimedes Division' },
  { team: '1987', where: 'Curie Division' },
  { team: '971', where: 'Archimedes Division' },
  { team: '1710', where: 'Hopper Division' },
  { team: '4089', where: 'Milstein Division' },
  { team: '4915', where: 'Einstein' },
];

/** 2026 blue banners won by teams running BLine. */
export const banners = [
  { team: '4915', event: 'Championship · Milstein Division', award: 'Winner' },
  { team: '3476', event: 'SoCal State Championship', award: 'Winner' },
  { team: '2811', event: 'Pacific Northwest District Championship', award: 'Winner' },
  { team: '449', event: 'Chesapeake District Championship', award: 'Winner' },
  { team: '4451', event: 'South Carolina State Championship', award: 'Winner' },
  { team: '2586', event: 'Michigan State Championship · Consumers Division', award: 'Winner' },
  { team: '3476', event: 'Orange County District', award: 'Winner' },
  { team: '3476', event: 'LA District', award: 'Winner' },
  { team: '238', event: 'NE District UNH', award: 'Winner' },
  { team: '4362', event: 'FIM District Troy', award: 'Winner' },
  { team: '4451', event: 'FSC District Richland', award: 'Winner' },
  { team: '4655', event: 'Minnesota North Star', award: 'Winner' },
  { team: '6989', event: 'Ankara Regional', award: 'Winner' },
  { team: '6989', event: 'Ankara Regional', award: 'Impact Award' },
  { team: '1710', event: 'Greater Kansas City', award: 'Impact Award' },
  { team: '449', event: 'Bethesda', award: 'Engineering Inspiration' },
  { team: '4451', event: 'FSC District Richland', award: 'Engineering Inspiration' },
];

/** Team numbers shown on the home page: Championship montage teams and 2026 banner winners. */
export const featuredTeams = ['4915', '3476', '971', '1710', '1987', '4089', '4522', '449', '2811', '4451', '2586', '238', '4362', '4655', '6989'];

const CD = 'https://www.chiefdelphi.com/t/introducing-bline-a-new-rapid-polyline-autonomous-path-planning-suite/509778';

/** Public Chief Delphi posts from teams using BLine. */
export const quotes = [
  {
    team: '3476', name: 'Code Orange', role: '2026 SoCal State Champions',
    text: 'After having just finished our 2nd event I just needed to come here and say we at Code Orange firmly believe BLine is pure magic.',
    href: `${CD}/113`,
  },
  {
    team: '4915', name: 'Spartronics', role: '2026 Einstein',
    text: 'All of the autos used during playoffs at worlds were custom coded in the pits thanks to the ease of on-the-fly waypoints.',
    href: `${CD}/176`,
  },
  {
    team: '449', name: 'The Blair Robot Project', role: '2026 Chesapeake District Champions',
    text: 'The tracking was super stable, and we really appreciated being able to fine tune the individual constraints to our needs.',
    href: `${CD}/104`,
  },
  {
    team: '6989', name: 'KAISER', role: '2026 Ankara Regional Winners',
    text: 'Considering how little time we had to tune our auto at home, it was super accurate.',
    href: `${CD}/106`,
  },
  {
    team: '4915', name: 'Spartronics', role: '2026 Einstein',
    text: 'Many, many times where after getting beached in neutral, the robot would hop off and continue like nothing happened.',
    href: `${CD}/176`,
  },
  {
    team: '5503', name: 'Smithville Tiger Trons', role: 'Mentor',
    text: 'Easy to work with for someone of my…unfamiliarity with auto planning.',
    href: `${CD}/188`,
  },
];
