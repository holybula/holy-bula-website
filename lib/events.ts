import { FORT_LAUDERDALE, getVenueClock, isOpenNow } from './locations'

export interface DayEvent {
  /** 0 = Sunday, matching getVenueClock().day. Not every day has an event. */
  weekday: number
  day: string
  name: string
  detail?: string
}

export const FORT_LAUDERDALE_SCHEDULE: readonly DayEvent[] = [
  { weekday: 1, day: 'Monday', name: 'All-Day Happy Hour' },
  { weekday: 2, day: 'Tuesday', name: 'Doubles Pool' },
  { weekday: 3, day: 'Wednesday', name: '$2 Shells All Day', detail: '20th Century Music' },
  { weekday: 5, day: 'Friday', name: 'Friday Night Party', detail: '2000s Music' },
  { weekday: 6, day: 'Saturday', name: 'Singles Pool' },
  { weekday: 0, day: 'Sunday', name: 'Break & Run Tournament', detail: 'Tickets Available' },
]

/** The night in progress: until closing time, the small hours belong to the day before. */
export function getScheduleDay(now = new Date()): number {
  const { day, hour } = getVenueClock(now)
  return hour < FORT_LAUDERDALE.hours.closes ? (day + 6) % 7 : day
}

export const HAPPY_HOUR = {
  allDay: 'Monday',
  windows: [
    { start: 9, end: 12 },
    { start: 16, end: 19 },
    { start: 1, end: 3 },
  ],
  offers: [
    { name: 'Large teas', price: '$5' },
    { name: 'Double shells', price: '$5' },
    { name: 'Shots', price: '$5' },
  ],
} as const

export function isHappyHourNow(now = new Date()): boolean {
  const { day, hour } = getVenueClock(now)
  const openingHour = FORT_LAUDERDALE.hours.opens
  const businessDay = hour >= openingHour ? day : (day + 6) % 7
  const inDailyWindow = HAPPY_HOUR.windows.some(window => hour >= window.start && hour < window.end)

  return isOpenNow(FORT_LAUDERDALE, now) && (businessDay === 1 || inDailyWindow)
}
