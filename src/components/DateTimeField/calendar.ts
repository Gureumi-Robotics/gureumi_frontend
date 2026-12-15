export const pad = (value: number) => String(value).padStart(2, '0');

export const formatDate = (date: Date) =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

export const formatDateTime = (date: Date) =>
  `${formatDate(date)} ${pad(date.getHours())}:${pad(date.getMinutes())}`;

export const isSameDay = (a: Date, b: Date) => formatDate(a) === formatDate(b);

export function getMonthCells(year: number, month: number): (Date | null)[] {
  const firstWeekday = new Date(year, month, 1).getDay();
  const dayCount = new Date(year, month + 1, 0).getDate();
  return [
    ...Array.from({ length: firstWeekday }, () => null),
    ...Array.from({ length: dayCount }, (_, index) => new Date(year, month, index + 1)),
  ];
}

export const hours = Array.from({ length: 24 }, (_, index) => index);
export const minutes = [0, 10, 20, 30, 40, 50];

export const isOutOfRange = (from: Date, to: Date, min?: Date, max?: Date) =>
  (min !== undefined && to < min) || (max !== undefined && from > max);

export const atTime = (date: Date, hour: number, minute: number) =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate(), hour, minute);

export const isDayOutOfRange = (day: Date, min?: Date, max?: Date) =>
  isOutOfRange(atTime(day, 0, 0), atTime(day, 23, 59), min, max);

export const isHourOutOfRange = (date: Date, hour: number, min?: Date, max?: Date) =>
  isOutOfRange(atTime(date, hour, 0), atTime(date, hour, 59), min, max);

export const isMinuteOutOfRange = (date: Date, minute: number, min?: Date, max?: Date) => {
  const value = atTime(date, date.getHours(), minute);
  return isOutOfRange(value, value, min, max);
};
