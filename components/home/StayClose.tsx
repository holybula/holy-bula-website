import Link from 'next/link'
import { COPY, REWARDS_MEMBER_URL, REWARDS_SIGNUP_URL } from '@/lib/constants'
import { FORT_LAUDERDALE } from '@/lib/locations'

/** Rewards and reviews side by side. No reviews or ratings are reproduced on the site: guests read them on Google. */
export default function StayClose() {
  return (
    <section className="stay-close" aria-label="Rewards and guest reviews">
      <div className="container-hb stay-grid">
        <div id="rewards" className="stay-panel" aria-labelledby="rewards-heading">
          <p className="eyebrow">{COPY.rewardsEyebrow}</p>
          <h2 id="rewards-heading" className="stay-title">{COPY.rewardsTitle}</h2>
          <p className="stay-copy">{COPY.rewardsBody}</p>
          <div className="stay-actions">
            <a href={REWARDS_SIGNUP_URL} target="_blank" rel="noopener noreferrer" className="btn-gold">{COPY.rewardsCTA}</a>
            <a href={REWARDS_MEMBER_URL} target="_blank" rel="noopener noreferrer" className="btn-outline">View my rewards</a>
          </div>
        </div>
        <div id="reviews" className="stay-panel" aria-labelledby="reviews-heading">
          <p className="eyebrow">Guest reviews</p>
          <h2 id="reviews-heading" className="stay-title">Been in? Tell us.</h2>
          <p className="stay-copy">Read what guests have shared about Ascension Fort Lauderdale and leave your own review on Google Maps.</p>
          <div className="stay-actions">
            <a href={FORT_LAUDERDALE.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="btn-outline-gold">
              Google reviews <span aria-hidden="true" className="link-arrow" />
            </a>
            <Link href="/reviews" className="btn-outline">Reviews page</Link>
          </div>
        </div>
      </div>
    </section>
  )
}
