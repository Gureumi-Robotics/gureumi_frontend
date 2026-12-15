import { keepPreviousData, queryOptions } from '@tanstack/react-query';
import { fetchRobotLogs, type RobotLogQuery } from '@/domains/RobotLog/remotes/robotLogs';

export const robotLogKeys = {
  list: ['robotLogs', 'list'] as const,
};

export const robotLogQuery = {
  list: (query: RobotLogQuery) =>
    queryOptions({
      queryKey: [...robotLogKeys.list, query] as const,
      queryFn: () => fetchRobotLogs(query),
      // 종류·페이지를 바꿀 때마다 표와 건수가 스켈레톤으로 깜빡이지 않게 이전 결과를 유지한다
      placeholderData: keepPreviousData,
    }),
};
