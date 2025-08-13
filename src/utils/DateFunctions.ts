export function toDateTimeLocalString(date: Date | string): string {
  const pad = (n: number) => n.toString().padStart(2, '0');
  const dt = typeof date === 'string' ? new Date(date) : date;

  const year = dt.getFullYear();
  const month = pad(dt.getMonth() + 1);
  const day = pad(dt.getDate());
  const hours = pad(dt.getHours());
  const minutes = pad(dt.getMinutes());

  return `${year}-${month}-${day}T${hours}:${minutes}`;
}