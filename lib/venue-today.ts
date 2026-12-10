import { HAPPY_HOUR } from './events'
import { formatHour, getVenueClock } from './locations'

/** Index into FORT_LAUDERDALE_SCHEDULE (Monday first) for the venue's current calendar day. */
export function getTodayScheduleIndex(date = new Date()): number {
  return (getVenueClock(date).day + 6) % 7
}

export const HAPPY_HOUR_WINDOWS_TEXT = HAPPY_HOUR.windows
  .map(({ start, end }) => `${formatHour(start)}–${formatHour(end)}`)
  .join(' · ')
