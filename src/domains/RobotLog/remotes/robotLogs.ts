import { queryMockLogs } from '@/domains/RobotLog/mocks/queryMockLogs';
import { robotLogs } from '@/domains/RobotLog/mocks/robotLogs';

export const logCategories = ['통신', '장치 상태', '명령', '주행', '경로', '배달', '오류'] as const;
export type LogCategory = (typeof logCategories)[number];
export type LogCategoryFilter = LogCategory | 'all';

export type LogSeverity = 'info' | 'warning' | 'critical' | 'error';

export interface LogDetail {
  label: string;
  value: string;
  danger?: boolean;
}

export interface AdjacentLog {
  id: string;
  category: LogCategory;
  content: string;
  time: string;
}

export interface RobotLog {
  id: string;
  unit: string;
  category: LogCategory;
  severity: LogSeverity;
  content: string;
  user: string | null;
  time: string;
  details: LogDetail[];
  replay?: boolean;
  raw?: Record<string, unknown>;
  adjacent?: AdjacentLog[];
}

export interface RobotLogConditions {
  unit: string;
  severity: LogSeverity | 'all';
  keyword: string;
  start: Date;
  end: Date;
}

export interface RobotLogQuery extends RobotLogConditions {
  category: LogCategoryFilter;
  page: number;
  size: number;
}

export interface RobotLogListResponse {
  logs: RobotLog[];
  // 고른 종류 안에서의 전체 건수
  total: number;
  // 종류 필터와 무관하게 조건에 맞는 종류별 건수. 0건인 종류는 빠질 수 있다
  categoryCounts: Partial<Record<LogCategory, number>>;
}

// shortcut: 가정한 응답 형식으로 목업을 돌려준다, API 나오면 apiClient 호출로 바꾸고 mocks 폴더를 지운다
export function fetchRobotLogs(query: RobotLogQuery): Promise<RobotLogListResponse> {
  return Promise.resolve(queryMockLogs(robotLogs, query, new Date()));
}
