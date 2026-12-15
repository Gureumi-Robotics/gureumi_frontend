import type {
  RobotLog,
  RobotLogConditions,
  RobotLogListResponse,
  RobotLogQuery,
} from '@/domains/RobotLog/remotes/robotLogs';

const MINUTE_MS = 60 * 1000;

// shortcut: 목업 로그에 날짜가 없어 오늘 로그로 본다
function matchesConditions(log: RobotLog, conditions: RobotLogConditions, today: Date) {
  const [hour, minute, second] = log.time.split(':').map(Number);
  const occurredAt = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate(),
    hour,
    minute,
    second,
  );
  return (
    (conditions.unit === 'all' || log.unit === conditions.unit) &&
    (conditions.severity === 'all' || log.severity === conditions.severity) &&
    (log.content.includes(conditions.keyword) || (log.user ?? '').includes(conditions.keyword)) &&
    occurredAt >= conditions.start &&
    // 종료 일시는 분 단위라 그 분이 끝날 때까지 포함한다
    occurredAt.getTime() < conditions.end.getTime() + MINUTE_MS
  );
}

// 서버가 할 일(조건 필터, 종류별 건수, 종류 필터, 페이지 자르기)을 흉내 낸다
export function queryMockLogs(
  logs: RobotLog[],
  query: RobotLogQuery,
  today: Date,
): RobotLogListResponse {
  const matched = logs.filter((log) => matchesConditions(log, query, today));
  const categoryCounts: RobotLogListResponse['categoryCounts'] = {};
  for (const log of matched) {
    categoryCounts[log.category] = (categoryCounts[log.category] ?? 0) + 1;
  }
  const inCategory =
    query.category === 'all' ? matched : matched.filter((log) => log.category === query.category);
  const offset = (query.page - 1) * query.size;
  return {
    logs: inCategory.slice(offset, offset + query.size),
    total: inCategory.length,
    categoryCounts,
  };
}
