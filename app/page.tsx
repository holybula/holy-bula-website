import type { Metadata } from 'next'
import DayToNight from '@/components/home/DayToNight'
import EventsThisWeek from '@/components/home/EventsThisWeek'
import HappyHourBar from '@/components/home/HappyHourBar'
import HeroSection from '@/components/home/HeroSection'
import ClosingVisit from '@/components/home/ClosingVisit'
import LocationHours from '@/components/home/LocationHours'
import NightBand from '@/components/home/NightBand'
import ReviewsSection from '@/components/home/ReviewsSection'
import RewardsTeaser from '@/components/home/RewardsTeaser'
import TheSpace from '@/components/home/TheSpace'
import WhatWePour from '@/components/home/WhatWePour'
import WhosHere from '@/components/home/WhosHere'
import { BRAND } from '@/lib/constants'
import { BUSINESS_HOURS_STRUCTURED_DATA, FORT_LAUDERDALE } from '@/lib/locations'

export const metadata: Metadata = {
  title: { absolute: 'Ascension | Elevate Your Circle | South Florida' },
  description: 'Elevate your circle at South Florida’s hottest non-alcoholic lounge and bar. Work by day, pool and good company by night. Open daily in Fort Lauderdale.',
  alternates: { canonical: '/' },
}

const { address, googleMapsUrl } = FORT_LAUDERDALE
const venue = {
  '@context': 'https://schema.org',
  '@type': 'BarOrPub',
  name: BRAND.nameFull,
  description: 'Alcohol-free kava bar and lounge in Fort Lauderdale.',
  url: 'https://www.ascensionlounge.com/',
  email: BRAND.email,
  sameAs: [BRAND.instagramUrl],
  hasMap: googleMapsUrl,
  hasMenu: 'https://www.ascensionlounge.com/menu',
  servesCuisine: ['Kava', 'Kratom Tea', 'Coffee', 'Protein Shakes', 'Empanadas', 'Pizza'],
  openingHours: [BUSINESS_HOURS_STRUCTURED_DATA],
  priceRange: '$$',
  address: {
    '@type': 'PostalAddress',
    streetAddress: address.street,
    addressLocality: address.city,
    addressRegion: address.state,
    postalCode: address.zip,
    addressCountry: 'US',
  },
}

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(venue) }} />
      <main id="main-content" tabIndex={-1} className="lounge-home">
        <HeroSection />
        <DayToNight />
        <HappyHourBar />
        <EventsThisWeek />
        <NightBand />
        <WhatWePour />
        <TheSpace />
        <LocationHours />
        <WhosHere />
        <ReviewsSection />
        <RewardsTeaser />
        <ClosingVisit />
      </main>
    </>
  )
}
