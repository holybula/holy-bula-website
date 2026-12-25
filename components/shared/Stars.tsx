const STAR = '50,3 62,38 98,38 69,60 80,95 50,74 20,95 31,60 2,38 38,38'
const STEP = 112

/** Five gold stars. A rating of 4.8 fills the fifth star to 80%. */
export default function Stars({ rating = 5, className = '' }: { rating?: number; className?: string }) {
  const whole = Math.floor(rating)
  const filledWidth = whole * STEP + (rating - whole) * 100
  const stars = [0, 1, 2, 3, 4].map(i => <polygon key={i} points={STAR} transform={`translate(${i * STEP} 0)`} />)

  return (
    <svg viewBox="0 0 548 100" className={`stars ${className}`} role="img" aria-label={`${rating} out of 5 stars`}>
      <g className="stars-empty">{stars}</g>
      <svg width={filledWidth} height="100" overflow="hidden" fill="currentColor">{stars}</svg>
    </svg>
  )
}
