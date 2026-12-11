export const projects = [
  {
    slug: 'catsino', title: 'Catsino', context: 'Featured game · In development',
    stack: 'Unity · C# · UI/UX',
    summary: 'A solo, cat-themed card game where each match asks you to build hands around randomized scoring conditions.',
    detail: 'Catsino started as a Human–Computer Interaction project and grew from interface mockups into a playable Unity game. Players can customize the table, suit colors, and card backs.',
    media: [{ file: 'catsino.png', alt: 'Catsino gameplay interface with a hand of cards and a score display' }, { file: 'catsino-customize.png', alt: 'Catsino’s board customization interface' }],
  },
  {
    slug: 'shoot-em-down', title: 'Shoot Em Down With Fifty Rounds', context: 'Solo game · Released',
    stack: 'Unity · C# · Game design',
    summary: 'A top-down base defense game where you shoot through enemy waves and place towers to hold the line.',
    detail: 'I designed and programmed the game using third-party art and audio. I revisited my first Unity project to add enemy types, refine targeting and placement, and balance two tower types.',
    media: [{ file: 'sedwfr.png', alt: 'Top-down gameplay from Shoot Em Down With Fifty Rounds' }],
    link: { url: 'https://heyitsnate.itch.io/shoot-em-down-with-fifty-rounds', label: 'View on itch.io' },
  },
  {
    slug: 'necro-cards', title: 'Necro Cards', context: 'Team game · Jam release',
    stack: 'Unity · C# · Game jam',
    summary: 'A turn-based card battler where soul essence powers attacks and spells.',
    detail: 'I was the primary programmer and Unity implementer on a five-person team for Pirate Software Game Jam 16. Another programmer started the card class, and our artists created the cards and set up their asset imports.',
    media: [{ file: 'necrocards.png', alt: 'Necro Cards title screen' }],
    link: { url: 'https://heyitsnate.itch.io/necrocards', label: 'Play on itch.io' },
  },
  {
    slug: 'hope-haven-db', title: 'Hope Haven DB', context: 'Academic · Team project',
    stack: 'Java Swing · MySQL',
    summary: 'A desktop prototype for connecting animal profiles, appointments, medical records, and prescriptions.',
    detail: 'I handled much of the front-end and back-end implementation and helped with design and project coordination for a hypothetical shelter and veterinary system.',
  },
  {
    slug: 'esports-management-hub', title: 'Esports Management Hub', context: 'Academic · Team project',
    stack: 'Flask · Jinja · MySQL',
    summary: 'A collegiate esports platform for finding university programs and browsing teams, rosters, seasons, and matches.',
    detail: 'The Fall 2026 team project explored how universities could present their programs and how players could show team membership across seasons. The prototype includes program search, sign-in, and team creation.',
  },
  {
    slug: 'vr-shooting-course', title: 'VR Shooting Course Environment', context: 'Academic · Solo project',
    stack: 'Unity · C# · Meta Quest 2',
    summary: 'A VR course with spherical targets that shake, glow, or fall when hit.',
    detail: 'I wrote the project scripts and built the course with Unity primitives, imported XR packages, and free assets and sounds. I tested the prototype on a Meta Quest 2.',
  },
  {
    slug: 'shsu-rl-records', title: 'SHSU RL Records', context: 'Personal · SHSU Rocket League',
    stack: 'Python · SQLite · Flask · GitHub Pages',
    summary: 'A public record book for SHSU Rocket League with season history, player and team records, and links to source replays.',
    detail: 'I designed the data requirements, navigation, and standout criteria, and iterated on the site’s styling. AI implemented much of the code, including the replay parser and static site exporter.',
    link: { url: 'https://hey-itsnate.github.io/SHSU-RL-Records/', label: 'Open the record book' },
  },
];

export const base = import.meta.env.BASE_URL.replace(/\/$/, '');

