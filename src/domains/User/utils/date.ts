function padTwo(value: number) {
  return String(value).padStart(2, '0');
}

// 2026-12-04
export function formatDate(value: string) {
  const date = new Date(value);
  return `${date.getFullYear()}-${padTwo(date.getMonth() + 1)}-${padTwo(date.getDate())}`;
}

// 2026-12-04 14:10:22
export function formatDateTime(value: string) {
  const date = new Date(value);
  const time = [date.getHours(), date.getMinutes(), date.getSeconds()].map(padTwo).join(':');
  return `${formatDate(value)} ${time}`;
}
