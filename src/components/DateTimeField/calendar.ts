export const hours = Array.from({ length: 24 }, (_, index) => index);
export const minutes = Array.from({ length: 60 }, (_, index) => index);

export function pad(value: number) {
  return String(value).padStart(2, '0');
}

export function formatDate(date: Date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function formatDateTime(date: Date) {
  return `${formatDate(date)} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

export function isSameDay(a: Date, b: Date) {
  return formatDate(a) === formatDate(b);
}

export function atTime(date: Date, hour: number, minute: number) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate(), hour, minute);
}

export function getMonthCells(year: number, month: number): (Date | null)[] {
  const firstWeekday = new Date(year, month, 1).getDay();
  const dayCount = new Date(year, month + 1, 0).getDate();
  return [
    ...Array.from({ length: firstWeekday }, () => null),
    ...Array.from({ length: dayCount }, (_, index) => new Date(year, month, index + 1)),
  ];
}

export function isOutOfRange(from: Date, to: Date, min?: Date, max?: Date) {
  return (min !== undefined && to < min) || (max !== undefined && from > max);
}

export function isDayOutOfRange(day: Date, min?: Date, max?: Date) {
  return isOutOfRange(atTime(day, 0, 0), atTime(day, 23, 59), min, max);
}

export function isHourOutOfRange(date: Date, hour: number, min?: Date, max?: Date) {
  return isOutOfRange(atTime(date, hour, 0), atTime(date, hour, 59), min, max);
}

export function isMinuteOutOfRange(date: Date, minute: number, min?: Date, max?: Date) {
  const value = atTime(date, date.getHours(), minute);
  return isOutOfRange(value, value, min, max);
}
