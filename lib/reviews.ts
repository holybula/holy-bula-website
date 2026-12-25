/**
 * Real Google reviews, quoted exactly as guests wrote them, typos included.
 * Never edit, trim inside or invent a quote. To shorten one, cut at the end and add "…".
 * Update the rating, count and dateChecked together.
 */
export interface GuestReview {
  name: string
  rating: 5
  date: string
  text: string
}

export const GOOGLE_RATING = {
  value: 4.8,
  count: 199,
  source: 'https://www.bulafy.com/bar/ascension-kava-bar-and-lounge-fort-lauderdale-fl',
  dateChecked: '2026-12-24',
} as const

/** Word for word from Isabella p's review below. */
export const REVIEW_HEADLINE = { text: 'Best kava bar!', name: 'Isabella p' } as const

export const FEATURED_REVIEW: GuestReview = {
  name: 'William Howard',
  rating: 5,
  date: 'Oct 2026',
  text: 'Staff is great and pool tables are awesome! Drinks are affordable and strong. Great place to socialize and have a great time. Definitely recommend this place!',
}

export const GUEST_REVIEWS: readonly GuestReview[] = [
  {
    name: 'Bri',
    rating: 5,
    date: 'Nov 2026',
    text: 'I come here all the time and always have a great experience! Everyone is super friendly, including the owners, who are always so welcoming and nice. It’s usually pretty busy with a fun, social atmosphere, which I love! The drinks are really good, and the kava definitely gets me feeling right. The empanadas are also super tasty! Definitely a great spot to hang out, relax, and meet people. Highly recommend!',
  },
  {
    name: 'Isabella p',
    rating: 5,
    date: 'Sep 2026',
    text: 'I love this place! The community is amazing, the owners GP and Ford are very nice and personable. Best kava bar! Product is super clean, the cleanest I have had tbh! They have a pool table and lounge area! Plus darts!! Check this spot out. Lots of events too!',
  },
  {
    name: 'Carlos Thomas',
    rating: 5,
    date: 'Jul 2026',
    text: 'I’ve been going to kava bars for some time now but Ascension Kava is my new spot! From the happy hours, daily specials, aesthetics, and the great staff who serve drinks every day. I have found the “perfect” spot that feels cozy and welcoming as I live nearby. Carolina and David are amazing! They will take care of you and answer any questions you have about their menu and specials. If you are looking for a great vibe and hang out place, definitely make this your first stop. Bula! :)',
  },
  {
    name: 'Inna Lincoln',
    rating: 5,
    date: 'Sep 2026',
    text: 'I love this kava bar! Amazing kavatenders! Sam is the best! And Also Alani and Gabe! Sick is the best manager! This place has two pool tables! The tea are super good and they have maxing happy hours, the atmosphere in the bar so friendly, the is kava community inside❤️ this kava bar is high level bar! Definitely recommend to everyone to visit Ascension!',
  },
]
