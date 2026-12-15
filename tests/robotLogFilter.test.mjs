import assert from 'node:assert/strict';
import { test } from 'node:test';
import { formatDateTime } from '../src/components/DateTimeField/calendar.ts';
import { queryMockLogs } from '../src/domains/RobotLog/mocks/queryMockLogs.ts';
import { createLogFilter, getPeriodRange } from '../src/domains/RobotLog/utils/logFilter.ts';

test('1시간은 지금부터 한 시간 전까지, 초는 버린다', () => {
  const { start, end } = getPeriodRange('hour', new Date(2026, 10, 9, 14, 32, 45));
  assert.equal(formatDateTime(start), '2026-11-09 13:32');
  assert.equal(formatDateTime(end), '2026-11-09 14:32');
});

test('7일은 오늘 포함 7일, 달이 바뀌어도 맞다', () => {
  const { start } = getPeriodRange('week', new Date(2026, 11, 3, 9, 0));
  assert.equal(formatDateTime(start), '2026-11-27 00:00');
});

test('가정한 목록 응답: 건수는 종류 필터와 무관, total은 고른 종류 기준, logs는 한 페이지', () => {
  const now = new Date(2026, 10, 9, 14, 32);
  const log = { unit: '3호기', severity: 'info', content: '', user: null, time: '14:31:12.880' };
  const logs = [
    { ...log, id: 'a', category: '경로' },
    { ...log, id: 'b', category: '배달' },
    { ...log, id: 'c', category: '배달' },
    { ...log, id: 'd', category: '배달' },
  ];
  const query = { ...createLogFilter(now), category: '배달', page: 2, size: 2 };

  const result = queryMockLogs(logs, query, now);

  assert.deepEqual(result.categoryCounts, { 경로: 1, 배달: 3 });
  assert.equal(result.total, 3);
  assert.deepEqual(
    result.logs.map((item) => item.id),
    ['d'],
  );
});
