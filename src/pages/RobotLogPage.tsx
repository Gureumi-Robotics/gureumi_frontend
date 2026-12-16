import styled from '@emotion/styled';
import { LogDetailPanel } from '@/domains/RobotLog/components/LogDetailPanel';
import { LogFilterBar } from '@/domains/RobotLog/components/LogFilterBar';
import { LogTableCard } from '@/domains/RobotLog/components/LogTableCard';
import { useRobotLogList } from '@/domains/RobotLog/hooks/useRobotLogList';
import { space } from '@/styles/tokens';

const DETAIL_PANEL_WIDTH = 440;
// 1920 시안은 표와 상세를 나란히, 1280 시안은 아래로 쌓는다
const SIDE_BY_SIDE_MIN_WIDTH = 1400;
const OUTSIDE_HEIGHT = 200;
const MIN_HEIGHT = 480;
const FILL_HEIGHT = `max(${MIN_HEIGHT}px, calc(100dvh - ${OUTSIDE_HEIGHT}px))`;

export function RobotLogPage() {
  const list = useRobotLogList();

  return (
    <Page>
      <LogFilterBar value={list.draft} onChange={list.setDraft} onSearch={list.search} />
      <Main>
        <LogTableCard list={list} />
        <Detail>
          <LogDetailPanel list={list} />
        </Detail>
      </Main>
    </Page>
  );
}

const Page = styled.div`
  container-type: inline-size;
  display: flex;
  flex-direction: column;
  gap: ${space[12]}px;
`;
const Main = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  grid-template-rows: ${FILL_HEIGHT} ${MIN_HEIGHT}px;
  gap: ${space[12]}px;
  @container (min-width: ${SIDE_BY_SIDE_MIN_WIDTH}px) {
    grid-template-columns: minmax(0, 1fr) ${DETAIL_PANEL_WIDTH}px;
    grid-template-rows: ${FILL_HEIGHT};
  }
`;
const Detail = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  grid-template-rows: minmax(0, 1fr);
  gap: ${space[12]}px;
  @container (min-width: ${SIDE_BY_SIDE_MIN_WIDTH}px) {
    display: flex;
    flex-direction: column;
  }
`;
