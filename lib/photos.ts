/** Professional photos of the Lounge. Files live in public/images/lounge/santi. */
const DIR = '/images/lounge/santi/'

export const LOUNGE_PHOTOS = {
  liningUpShot: {
    src: `${DIR}guest-lining-up-shot-red-table.webp`,
    alt: 'Guest lining up a shot on the red pool table while a friend watches',
    width: 1486,
    height: 2048,
  },
  afterDark: {
    src: `${DIR}lounge-after-dark.webp`,
    alt: 'Guests at the bar and around the pool table at Ascension Lounge after dark',
    width: 1512,
    height: 2048,
  },
  stretchingForShot: {
    src: `${DIR}guest-stretching-for-shot.webp`,
    alt: 'Guest leaning over the red pool table to take a shot',
    width: 1537,
    height: 1692,
  },
  aimingAtCueBall: {
    src: `${DIR}guest-aiming-at-cue-ball.webp`,
    alt: 'Guest aiming at the cue ball in front of the Ascension Lounge sign',
    width: 1537,
    height: 2048,
  },
  tableFromAbove: {
    src: `${DIR}red-table-from-above.webp`,
    alt: 'The red pool table from above as a guest takes a shot',
    width: 1537,
    height: 2048,
  },
  lockInDaytime: {
    src: '/images/lock-in-daytime.jpg',
    alt: 'Bartender at the Ascension bar while guests gather by the pool table in front of the sunlit front windows',
    width: 2048,
    height: 2731,
  },
  packedRoom: {
    src: '/images/lounge/packed-room.webp',
    alt: 'A full house at Ascension Lounge, with guests along the bar and in the lounge seating',
    width: 690,
    height: 816,
  },
  guestsAtBar: {
    src: '/images/lounge/guests-at-bar.jpg',
    alt: 'Guests at the Ascension bar in Fort Lauderdale',
    width: 1080,
    height: 1440,
  },
} as const

/** Silent loops, already trimmed before their end card. */
export const LOUNGE_REELS = [
  {
    src: '/videos/lounge/pool-night-reel.mp4',
    poster: `${DIR}pool-night-reel-poster.webp`,
    alt: 'Guest lining up a shot on the red pool table',
    label: 'pool night',
  },
  {
    src: '/videos/lounge/pool-room-reel.mp4',
    poster: `${DIR}pool-room-reel-poster.webp`,
    alt: 'Three guests around a pool table at Ascension Lounge',
    label: 'pool room',
  },
] as const
