import type { RobotLogConditions } from '@/domains/RobotLog/remotes/robotLogs';

export type Period = 'hour' | 'today' | 'week' | 'custom';
export type LogFilter = RobotLogConditions & { period: Period };

const HOUR_MS = 60 * 60 * 1000;
const WEEK_DAYS = 7;

export function getPeriodRange(period: Exclude<Period, 'custom'>, now: Date) {
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const endOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59);
  if (period === 'hour') {
    // 일시 입력이 분 단위라 초는 버린다
    const end = new Date(now);
    end.setSeconds(0, 0);
    return { start: new Date(end.getTime() - HOUR_MS), end };
  }
  if (period === 'today') return { start: startOfToday, end: endOfToday };
  const weekStart = new Date(startOfToday);
  weekStart.setDate(weekStart.getDate() - (WEEK_DAYS - 1));
  return { start: weekStart, end: endOfToday };
}

export const createLogFilter = (now: Date): LogFilter => ({
  unit: 'all',
  severity: 'all',
  keyword: '',
  period: 'today',
  ...getPeriodRange('today', now),
});

// 기간은 시작·종료 일시를 채우는 프리셋이라 조회 조건에서는 뺀다
export const toConditions = ({ unit, severity, keyword, start, end }: LogFilter) => ({
  unit,
  severity,
  keyword,
  start,
  end,
});
