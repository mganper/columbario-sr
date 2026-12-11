import type { NoticePeriod } from '../../configuracion/domain/configuration.entity';

function addMonths(date: string, months: number): string {
  const current = new Date(`${date}T00:00:00.000Z`);
  const target = new Date(Date.UTC(current.getUTCFullYear(), current.getUTCMonth() + months, 1));
  const targetDay = Math.min(
    current.getUTCDate(),
    new Date(Date.UTC(target.getUTCFullYear(), target.getUTCMonth() + 1, 0)).getUTCDate()
  );

  return new Date(
    Date.UTC(target.getUTCFullYear(), target.getUTCMonth(), targetDay)
  ).toISOString().slice(0, 10);
}

function addDays(date: string, days: number): string {
  const target = new Date(`${date}T00:00:00.000Z`);
  target.setUTCDate(target.getUTCDate() + days);
  return target.toISOString().slice(0, 10);
}

function periodEnd(today: string, period: NoticePeriod): string {
  switch (period) {
    case '15-days':
      return addDays(today, 15);
    case '1-month':
      return addMonths(today, 1);
    case '2-months':
      return addMonths(today, 2);
    case '3-months':
      return addMonths(today, 3);
  }
}

export function isCessionEndingWithinPeriod(
  cessionEndDate: string,
  today: string,
  period: NoticePeriod
): boolean {
  return cessionEndDate >= today && cessionEndDate <= periodEnd(today, period);
}