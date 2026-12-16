import { keyframes } from '@emotion/react';
import styled from '@emotion/styled';
import { LogCard } from '@/domains/RobotLog/components/LogCard';
import { LOG_ROW_HEIGHT, logTableColumns } from '@/domains/RobotLog/constants/log';
import { colors, radius, space } from '@/styles/tokens';

const contentWidths = [160, 197, 153, 190, 245, 182, 219, 256, 171, 208];
const detailWidths = [
  [52, 96],
  [65, 137],
  [78, 178],
  [63, 129],
  [76, 170],
  [61, 121],
  [74, 162],
  [59, 113],
  [72, 154],
];
const adjacentWidths = [160, 240, 200];

export function LogTableSkeleton() {
  return (
    <TableArea role="status" aria-label="로그를 불러오는 중">
      <Table>
        <colgroup>
          {logTableColumns.map((width, index) => (
            <col key={index} width={width ?? undefined} />
          ))}
        </colgroup>
        <tbody>
          {contentWidths.map((contentWidth, row) => (
            <tr key={row}>
              {getRowBones(contentWidth).map((bone, column) => (
                <td key={column}>
                  <Bone style={bone} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </Table>
    </TableArea>
  );
}

export function LogDetailSkeleton() {
  return (
    <DetailCard role="status" aria-label="로그 상세를 불러오는 중">
      <Row>
        <Bone style={{ width: 140, height: 24 }} />
        <Bone style={{ width: 40, height: 24 }} />
      </Row>
      {detailWidths.map(([label, value], index) => (
        <Row key={index}>
          <Bone style={{ width: label }} />
          <Bone style={{ width: value }} />
        </Row>
      ))}
      <Row>
        <Bone style={{ width: 92, height: 16 }} />
        <Bone style={{ width: 16, height: 16 }} />
      </Row>
    </DetailCard>
  );
}

export function AdjacentLogsSkeleton() {
  return (
    <Card role="status" aria-label="같은 시각 전후 로그를 불러오는 중">
      <Bone style={{ width: 153, height: 28, marginBottom: space[8] }} />
      {adjacentWidths.map((width, index) => (
        <AdjacentItem key={index}>
          <Bone style={{ width: 86 }} />
          <Bone style={{ width, height: 14 }} />
        </AdjacentItem>
      ))}
    </Card>
  );
}

function getRowBones(contentWidth: number) {
  return [
    { width: 24, height: 24 },
    { width: 34 },
    { width: 25 },
    { width: 39, height: 24 },
    { width: contentWidth },
    { width: 49 },
    { width: 87 },
  ];
}

const pulse = keyframes`50% { opacity: 0.5; }`;

const Bone = styled.span`
  display: block;
  height: 12px;
  border-radius: ${radius.sm}px;
  background: ${colors.divider};
  animation: ${pulse} 2.5s ease-in-out infinite;
  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;
const TableArea = styled.div`
  flex: 1;
  min-height: 0;
  width: 100%;
  overflow: hidden;
`;
const Table = styled.table`
  width: 100%;
  table-layout: fixed;
  border-collapse: collapse;
  td {
    height: ${LOG_ROW_HEIGHT}px;
    padding: 0 ${space[16]}px;
  }
`;
const Card = styled(LogCard)`
  gap: ${space[8]}px;
`;
const DetailCard = styled(Card)`
  flex: 1 1 0;
  min-height: 0;
  overflow: hidden;
`;
const Row = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 26px;
`;
const AdjacentItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${space[8]}px;
  min-height: 68px;
  padding: ${space[12]}px ${space[16]}px;
  border-radius: ${radius.md}px;
  background: ${colors.bg.page};
`;
