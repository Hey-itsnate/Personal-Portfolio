export const projects = [
  {
    slug: 'catsino', featuredHighlights: ['Randomized score conditions and turn-based gameplay', 'Customizable card suits, backs and playing board'], title: 'Catsino', origin: 'Personal', type: 'Video Game', context: 'In development',
    stack: 'Unity · C# · UI/UX · Game design',
    summary: 'Catsino is a solo-developed, cat-themed single-player card game heavily inspired by Balatro and Luigi’s Casino.',
    media: [
      { file: 'catsino.png', alt: 'Catsino gameplay interface with a hand of cards and a score display' }, 
      { file: 'catsino-customize.png', alt: 'Catsino’s board customization interface' }
    ],
  },
  {
    slug: 'shoot-em-down', title: 'Shoot Em Down With Fifty Rounds', origin: 'Personal', type: 'Video Game', context: 'Solo · Released',
    stack: 'Unity · C# · Game design',
    summary: 'A top-down base defense game where you shoot through enemy waves and place towers to hold the line.',
    media: [{ file: 'sedwfr.png', alt: 'Top-down gameplay from Shoot Em Down With Fifty Rounds' }],
    link: { url: 'https://heyitsnate.itch.io/shoot-em-down-with-fifty-rounds', label: 'View on itch.io' },
  },
  {
    slug: 'necro-cards', title: 'Necro Cards', origin: 'Personal', type: 'Video Game', context: 'Team · Jam release',
    stack: 'Unity · C# · Game jam',
    summary: 'A turn-based card battler where soul essence powers attacks and spells.',
    media: [{ file: 'necrocards.png', alt: 'Necro Cards title screen' }],
    link: { url: 'https://heyitsnate.itch.io/necrocards', label: 'Play on itch.io' },
  },
  {
    slug: 'hope-haven-db', title: 'Hope Haven DB', origin: 'Academic', type: 'Desktop App', context: 'Team project',
    stack: 'Java Swing · MySQL',
    summary: 'A desktop prototype for connecting animal profiles, appointments, medical records, and prescriptions.',
    media: [
      { file: 'hope-haven-multi-window.png', alt: 'Hope Haven DB interface with multiple windows' },
      { file: 'hope-haven-Appointments-For-Cooper.png', alt: 'Hope Haven DB appointments interface showing a list of appointments for a specific animal' }
    ],
  },
  {
    slug: 'esports-management-hub', title: 'Esports Management Hub', origin: 'Academic', type: 'Web App', context: 'Team project',
    stack: 'Flask · Jinja · MySQL',
    summary: 'A collegiate esports platform for finding university programs and browsing teams, rosters, seasons, and matches.',
    media: [
      { file: 'esports-management-hub-home.png', alt: 'Esports Management Hub homepage with program search and featured programs' },
      { file: 'esports-management-hub-shsu-profile.png', alt: 'Esports Management Hub team page with roster and season history' }
    ],
  },
  {
    slug: 'vr-shooting-course', title: 'VR Shooting Course Environment', origin: 'Academic', type: 'VR Experience', context: 'Solo project',
    stack: 'Unity · C# · Meta Quest 2',
    summary: 'A VR course with spherical targets that shake, glow, or fall when hit.',
    media: [
      { file: 'vr-shooting-course.png', alt: 'VR Shooting Course environment with multiple targets' }
    ],
  },
  {
    slug: 'shsu-rl-records', featuredHighlights: ['Season history, team and player records', 'Source-linked replay statistics and transparent recognition criteria'], title: 'SHSU RL Records', origin: 'Personal', type: 'Web App', context: 'SHSU Rocket League',
    stack: 'Python · SQLite · Flask · GitHub Pages',
    summary: 'A public record book for SHSU Rocket League with season history, player and team records, and links to source replays.',
    link: { url: 'https://hey-itsnate.github.io/SHSU-RL-Records/', label: 'Open the record book' },
    media: [
      { file: 'shsu-rl-records-orange-season-fall26.png', alt: 'SHSU Rocket League Records webpage for Orange Season Fall 2026' }
    ],
  },
];

export const base = import.meta.env.BASE_URL.replace(/\/$/, '');


export const projectCategories = [
  { category: 'All', label: 'All projects', path: '' },
  { category: 'Academic', label: 'Academic', path: 'academic/' },
  { category: 'Personal', label: 'Personal', path: 'personal/' },
] as const;