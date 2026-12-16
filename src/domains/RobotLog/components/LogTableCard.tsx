import styled from '@emotion/styled';
import { CardHeader } from '@/components/CardHeader/CardHeader';
import { Pagination } from '@/components/Pagination/Pagination';
import { Segmented } from '@/components/Segmented/Segmented';
import { LogCard } from '@/domains/RobotLog/components/LogCard';
import { LogTableSkeleton } from '@/domains/RobotLog/components/LogSkeletons';
import { LogStateMessage } from '@/domains/RobotLog/components/LogStateMessage';
import { RobotLogTable } from '@/domains/RobotLog/components/RobotLogTable';
import type { RobotLogList } from '@/domains/RobotLog/hooks/useRobotLogList';
import { logCategories, type LogCategoryFilter } from '@/domains/RobotLog/remotes/robotLogs';
import { colors, space, typography } from '@/styles/tokens';

// TODO: 시안에 '10개씩'만 있음, 기획 확정되면 추가
const pageSizeOptions = [10];
const categoryFilters: LogCategoryFilter[] = ['all', ...logCategories];
const COUNT_WIDTH = 18;

interface Props {
  list: RobotLogList;
}

export function LogTableCard({ list }: Props) {
  const loaded = list.status === 'ready' || list.status === 'empty';
  const categoryOptions = categoryFilters.map((value) => {
    const name = value === 'all' ? '전체' : value;
    return {
      value,
      label: (
        <>
          {name} <Count>{loaded && list.countCategory(value)}</Count>
        </>
      ),
    };
  });

  return (
    <Root>
      <Top>
        <CardHeader
          title="로봇 동작 이력 목록"
          meta={loaded && <Meta>검색 결과 {list.total}건</Meta>}
        />
        <CategoryChips
          label="로그 종류"
          value={list.category}
          options={categoryOptions}
          onChange={list.changeCategory}
        />
      </Top>
      <Body list={list} />
    </Root>
  );
}

function Body({ list }: Props) {
  if (list.status === 'loading') return <LogTableSkeleton />;
  if (list.status === 'error') {
    return (
      <LogStateMessage
        title="로그를 불러오지 못했습니다"
        description="잠시 후 다시 시도해 주세요."
        action="다시 시도"
        onAction={list.retry}
      />
    );
  }
  if (list.status === 'empty') {
    return (
      <LogStateMessage
        title="조건에 맞는 로그가 없습니다"
        description="기간이나 필터를 바꿔 다시 조회해 주세요."
        action="필터 초기화"
        onAction={list.resetFilters}
      />
    );
  }
  return (
    <>
      <RobotLogTable
        logs={list.logs}
        expandedId={list.selected?.id ?? null}
        onToggle={list.toggleLog}
      />
      <Pagination
        page={list.page}
        pageCount={list.pageCount}
        onPageChange={list.changePage}
        pageSize={list.pageSize}
        pageSizeOptions={pageSizeOptions}
        onPageSizeChange={list.changePageSize}
      />
    </>
  );
}

const Root = styled(LogCard)`
  align-items: flex-end;
  gap: ${space[16]}px;
`;
const Top = styled.div`
  align-self: stretch;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: ${space[12]}px;
`;
const Meta = styled.span`
  ${typography.caption};
  color: ${colors.text.secondary};
`;
const Count = styled.span`
  display: inline-block;
  min-width: ${COUNT_WIDTH}px;
  font-variant-numeric: tabular-nums;
`;
const CategoryChips = styled(Segmented<LogCategoryFilter>)`
  gap: ${space[4]}px;
  padding: ${space[4]}px;
`;
