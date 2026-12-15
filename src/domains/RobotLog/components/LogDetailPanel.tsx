import { AdjacentLogsCard } from '@/domains/RobotLog/components/AdjacentLogsCard';
import { LogDetailCard, LogDetailPlaceholder } from '@/domains/RobotLog/components/LogDetailCard';
import {
  AdjacentLogsSkeleton,
  LogDetailSkeleton,
} from '@/domains/RobotLog/components/LogSkeletons';
import { STATE_MESSAGE_HEIGHT } from '@/domains/RobotLog/components/LogStateMessage';
import type { RobotLogList } from '@/domains/RobotLog/hooks/useRobotLogList';

interface Props {
  list: RobotLogList;
}

export function LogDetailPanel({ list }: Props) {
  if (list.status === 'loading') {
    return (
      <>
        <LogDetailSkeleton />
        <AdjacentLogsSkeleton />
      </>
    );
  }
  if (list.status !== 'ready') {
    return (
      <LogDetailPlaceholder height={STATE_MESSAGE_HEIGHT}>
        표시할 상세 정보가 없습니다
      </LogDetailPlaceholder>
    );
  }

  const { selected } = list;
  if (!selected) return <LogDetailPlaceholder>로그를 선택해 주세요</LogDetailPlaceholder>;
  return (
    <>
      <LogDetailCard key={selected.id} log={selected} />
      {selected.adjacent && (
        <AdjacentLogsCard
          logs={selected.adjacent}
          // TODO: 지금 페이지에 있는 로그만 고를 수 있다, 다른 페이지로 이동은 API 방식이 정해지면 추가
          isSelectable={(adjacent) => list.logs.some((log) => log.id === adjacent.id)}
          onSelect={(log) => list.selectLog(log.id)}
        />
      )}
    </>
  );
}
