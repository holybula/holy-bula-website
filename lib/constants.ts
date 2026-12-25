export const BRAND = {
  nameFull: 'Ascension Kava Bar & Lounge',
  instagram: '@ascensionloungeusa',
  instagramUrl: 'https://www.instagram.com/ascensionloungeusa',
  email: 'info@ascensionlounge.com',
} as const

export const NAV_LINKS = [
  { label: 'Menu', href: '/menu' },
  { label: 'Events', href: '/events' },
  { label: 'Visit', href: '/locations' },
  { label: 'About', href: '/about' },
  { label: 'Rewards', href: '/rewards' },
  { label: 'FAQs', href: '/faq' },
  { label: 'Contact', href: '/contact' },
] as const

export const FOOTER_LINKS = [
  ...NAV_LINKS,
  { label: 'Order', href: '/order' },
  { label: 'Reviews', href: '/reviews' },
] as const

export type LocationId = 'fort-lauderdale'

export const AUDIENCE_LABELS = [
  'Entrepreneurs',
  'Professionals',
  'Creators',
  'Students',
  'Fitness Community',
] as const

export const COPY = {
  whosHereEyebrow: "Who's Here",
  whosHereSub: 'Your people are already here.',
  rewardsEyebrow: 'Rewards',
  rewardsTitle: 'Every Visit Counts.',
  rewardsBody: 'Earn 10 points for every $1 spent. Redeem for free drinks, event upgrades, and perks.',
  rewardsCTA: 'Join Rewards',
} as const

/** What the drinks do, in Ford's words. The only place these claims live, so they can be changed in one edit. */
export const DRINK_COPY = {
  day: 'Your coffee replacement by day. Our drinks give you clean energy and focus, so you can open the laptop, lock in and get it done, next to people building something of their own.',
  night: 'On the back end, by night, it gives you a social boost that lifts your mood. Euphoric and relaxed, while you stay in full control. No alcohol, no hangover. Laptops close, the music comes up and the pool tables fill.',
} as const

/** How each drink tends to feel. Keep it non-medical: no health claims, and keep the note with it. */
export const EFFECTS_COPY = {
  title: 'The effects',
  intro: 'Good company and a drink that suits the moment, from your first work session to your last game of pool.',
  drinks: [
    {
      id: 'kava-effects',
      name: 'Kava',
      feel: 'Calm, social, at ease',
      body: 'Shoulders drop, conversation comes easily and your mood gets a gentle lift. It is a relaxed way to unwind with friends, with no alcohol and no hangover.',
    },
    {
      id: 'kratom-effects',
      name: 'Kratom',
      feel: 'Your pace, your pour',
      body: 'Reach for it in place of your usual coffee.',
      servings: [
        { label: 'Lighter serving', feel: 'Leans toward clean focus and smooth, alert energy, without the jitters.' },
        { label: 'Heavier serving', feel: 'Leans more relaxed and mellow, for settling in and staying comfortable.' },
      ],
    },
  ],
  note: 'Effects vary by person and serving size. New here? Ask at the bar and start light.',
} as const

export const REWARDS_SIGNUP_URL =
  'https://www.toasttab.com/holy-bula-kava-bar-fort-lauderdale-825-north-federal-highway/rewardsSignup'

export const REWARDS_MEMBER_URL =
  'https://www.toasttab.com/holy-bula-kava-bar-fort-lauderdale-825-north-federal-highway/rewards'

export const GOLD_GRADIENT_TEXT = {
  WebkitTextFillColor: 'transparent',
  WebkitBackgroundClip: 'text',
  backgroundClip: 'text',
  backgroundImage: 'linear-gradient(135deg, #d6ac76 0%, #f5ddbc 50%, #cda16b 100%)',
} as const
