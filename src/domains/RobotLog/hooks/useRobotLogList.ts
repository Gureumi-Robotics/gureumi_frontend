import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { robotLogQuery } from '@/domains/RobotLog/hooks/robotLogQuery';
import type { LogCategoryFilter } from '@/domains/RobotLog/remotes/robotLogs';
import { createLogFilter, toConditions } from '@/domains/RobotLog/utils/logFilter';

export type LogListStatus = 'loading' | 'error' | 'empty' | 'ready';
export type RobotLogList = ReturnType<typeof useRobotLogList>;

const DEFAULT_PAGE_SIZE = 10;

export function useRobotLogList() {
  const [draft, setDraft] = useState(() => createLogFilter(new Date()));
  const [conditions, setConditions] = useState(() => toConditions(draft));
  const [category, setCategory] = useState<LogCategoryFilter>('all');
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);
  const [page, setPage] = useState(1);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const { data, isPending, isError, refetch } = useQuery(
    robotLogQuery.list({ ...conditions, category, page, size: pageSize }),
  );

  const logs = data?.logs ?? [];
  const total = data?.total ?? 0;
  const categoryCounts = data?.categoryCounts ?? {};

  let status: LogListStatus = 'ready';
  if (isPending) status = 'loading';
  else if (isError) status = 'error';
  else if (logs.length === 0) status = 'empty';

  const showFirstPage = () => {
    setPage(1);
    setSelectedId(null);
  };

  return {
    status,
    retry: () => void refetch(),

    draft,
    setDraft,
    search: () => {
      setConditions(toConditions(draft));
      showFirstPage();
    },
    resetFilters: () => {
      const initial = createLogFilter(new Date());
      setDraft(initial);
      setConditions(toConditions(initial));
      setCategory('all');
      showFirstPage();
    },

    category,
    countCategory: (value: LogCategoryFilter) =>
      value === 'all'
        ? Object.values(categoryCounts).reduce((sum, count) => sum + count, 0)
        : (categoryCounts[value] ?? 0),
    changeCategory: (value: LogCategoryFilter) => {
      setCategory(value);
      showFirstPage();
    },

    logs,
    total,
    page,
    pageCount: Math.max(1, Math.ceil(total / pageSize)),
    pageSize,
    changePage: (value: number) => {
      setPage(value);
      setSelectedId(null);
    },
    changePageSize: (value: number) => {
      setPageSize(value);
      showFirstPage();
    },

    selected: logs.find((log) => log.id === selectedId) ?? null,
    toggleLog: (id: string) => setSelectedId((prev) => (prev === id ? null : id)),
    selectLog: (id: string) => setSelectedId(id),
  };
}
