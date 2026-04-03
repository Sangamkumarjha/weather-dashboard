import { format, parseISO, differenceInDays, subDays } from 'date-fns'

export const formatDate = (dateStr: string): string =>
  format(parseISO(dateStr), 'dd MMM yyyy')

export const formatTime = (isoStr: string): string =>
  format(parseISO(isoStr), 'hh:mm a')

export const formatHour = (isoStr: string): string =>
  format(parseISO(isoStr), 'HH:mm')

export const formatShortDate = (dateStr: string): string =>
  format(parseISO(dateStr), 'dd MMM')

export const toISODate = (date: Date): string =>
  format(date, 'yyyy-MM-dd')

export const todayISO = (): string => toISODate(new Date())

export const daysBetween = (start: string, end: string): number =>
  differenceInDays(parseISO(end), parseISO(start))

export const defaultStartDate = (): string =>
  toISODate(subDays(new Date(), 30))

/** Convert UTC ISO string from API to IST display string */
export const toIST = (isoStr: string): string => {
  if (!isoStr) return '--'
  try {
    const date = new Date(isoStr)
    return date.toLocaleTimeString('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    })
  } catch {
    return '--'
  }
}

/** Filter hourly arrays to only include hours for the given date */
export function filterHourlyByDate<T>(
  times: string[],
  values: T[],
  date: string
): { times: string[]; values: T[] } {
  const filtered = times.reduce<{ times: string[]; values: T[] }>(
    (acc, t, i) => {
      if (t.startsWith(date)) {
        acc.times.push(t)
        acc.values.push(values[i])
      }
      return acc
    },
    { times: [], values: [] }
  )
  return filtered
}