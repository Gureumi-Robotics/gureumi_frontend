import { Fragment, useEffect, useRef } from 'react';
import styled from '@emotion/styled';
import { Button } from '@/components/Button/Button';
import { Icon } from '@/components/Icon/Icon';
import { Tag } from '@/components/Tag/Tag';
import { LogDetailList } from '@/domains/RobotLog/components/LogDetailList';
import { LOG_ROW_HEIGHT, logTableColumns, severities } from '@/domains/RobotLog/constants/log';
import type { RobotLog } from '@/domains/RobotLog/remotes/robotLogs';
import {
  colors,
  focusRing,
  fontWeight,
  radius,
  space,
  strokeWeight,
  typography,
} from '@/styles/tokens';

const EXPAND_BUTTON_SIZE = 24;
const EXPAND_ICON_SIZE = 14;
const HEADER_HEIGHT = 48;

interface Props {
  logs: RobotLog[];
  expandedId: string | null;
  onToggle: (id: string) => void;
}

export function RobotLogTable({ logs, expandedId, onToggle }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);

  // 조회 결과가 바뀌면 맨 위부터 보여준다
  useEffect(() => {
    if (rootRef.current) rootRef.current.scrollTop = 0;
  }, [logs]);

  // 펼친 행과 상세가 표 안에서 가려지지 않을 만큼만 스크롤한다. scrollIntoView는 페이지까지 움직여서 쓰지 않는다
  useEffect(() => {
    const root = rootRef.current;
    const row = root?.querySelector<HTMLElement>('tr[data-expanded]');
    const panel = row?.nextElementSibling;
    if (!root || !row || !(panel instanceof HTMLElement)) return;
    const rowTop = row.offsetTop - HEADER_HEIGHT;
    const panelBottom = panel.offsetTop + panel.offsetHeight - root.clientHeight;
    root.scrollTop = Math.min(rowTop, Math.max(root.scrollTop, panelBottom));
  }, [logs, expandedId]);

  return (
    <Root ref={rootRef}>
      <Table>
        <colgroup>
          {logTableColumns.map((width, index) => (
            <col key={index} width={width ?? undefined} />
          ))}
        </colgroup>
        <thead>
          <tr>
            <th aria-label="펼치기" />
            <th>호기</th>
            <th data-tight>종류</th>
            <th>심각도</th>
            <th data-tight>내용</th>
            <th data-tight>사용자</th>
            <th>시각</th>
          </tr>
        </thead>
        <tbody>
          {logs.map((log) => {
            const expanded = log.id === expandedId;
            const severity = severities[log.severity];
            return (
              <Fragment key={log.id}>
                {/* 키보드는 안쪽 버튼 클릭이 행으로 올라와 같은 동작을 한다 */}
                <tr data-row data-expanded={expanded || undefined} onClick={() => onToggle(log.id)}>
                  <td>
                    <ExpandButton
                      type="button"
                      aria-expanded={expanded}
                      aria-label={`${log.unit} ${log.time} 로그 ${expanded ? '접기' : '펼치기'}`}
                    >
                      <Icon name="chevronRight" size={EXPAND_ICON_SIZE} />
                    </ExpandButton>
                  </td>
                  <Unit>{log.unit}</Unit>
                  <td data-tight>{log.category}</td>
                  <td>
                    <SeverityTag tone={severity.tone}>{severity.label}</SeverityTag>
                  </td>
                  <Content data-tight title={log.content}>
                    {log.content}
                  </Content>
                  <td data-tight>{log.user ?? '-'}</td>
                  <td>{log.time}</td>
                </tr>
                {expanded && (
                  <PanelRow>
                    <td colSpan={logTableColumns.length}>
                      <Panel>
                        <LogDetailList details={log.details} layout="grid" />
                        {log.replay && (
                          <PanelFooter>
                            {/* TODO: 리플레이 화면이 생기면 연결 */}
                            <Button variant="link" size="small" disabled>
                              주행 리플레이 보기
                            </Button>
                          </PanelFooter>
                        )}
                      </Panel>
                    </td>
                  </PanelRow>
                )}
              </Fragment>
            );
          })}
        </tbody>
      </Table>
    </Root>
  );
}

const Root = styled.div`
  flex: 1;
  min-height: 0;
  width: 100%;
  overflow-y: auto;
  border: ${strokeWeight[1]}px solid ${colors.divider};
  border-radius: ${radius.md}px;
`;
const Table = styled.table`
  width: 100%;
  table-layout: fixed;
  border-collapse: collapse;
  ${typography.bodyMd};
  color: ${colors.text.primary};

  th,
  td {
    padding: 0 ${space[16]}px;
    text-align: left;
    white-space: nowrap;
    overflow: hidden;
  }
  th[data-tight],
  td[data-tight] {
    padding-right: ${space[8]}px;
  }
  thead tr {
    height: ${HEADER_HEIGHT}px;
  }
  th {
    position: sticky;
    top: 0;
    background: ${colors.bg.page};
    box-shadow: inset 0 -${strokeWeight[1]}px ${colors.divider};
    font-weight: ${fontWeight.semibold};
    color: ${colors.text.secondary};
  }
  tbody tr {
    height: ${LOG_ROW_HEIGHT}px;
    background: ${colors.bg.surface};
  }
  tr {
    border-bottom: ${strokeWeight[1]}px solid ${colors.divider};
  }
  tbody tr:last-of-type {
    border-bottom: none;
  }
  tbody tr[data-row] {
    cursor: pointer;
  }
  tbody tr[data-row]:hover {
    background: ${colors.bg.page};
  }
  tbody tr[data-row]:has(:focus-visible) {
    outline: ${focusRing.outline};
    outline-offset: -${strokeWeight[2]}px;
  }
  tbody tr[data-expanded] {
    background: ${colors.bg.page};
    border-bottom: none;
  }
`;
const ExpandButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: ${EXPAND_BUTTON_SIZE}px;
  height: ${EXPAND_BUTTON_SIZE}px;
  padding: 0;
  border: ${strokeWeight[1]}px solid ${colors.border};
  border-radius: ${radius.sm}px;
  background: ${colors.bg.surface};
  color: ${colors.text.secondary};
  cursor: pointer;
  &:focus-visible {
    outline: none;
  }
  &[aria-expanded='true'] svg {
    transform: rotate(90deg);
  }
`;
const Unit = styled.td`
  font-weight: ${fontWeight.semibold};
`;
const Content = styled.td`
  text-overflow: ellipsis;
`;
const SeverityTag = styled(Tag)`
  padding: ${space[2]}px ${space[8]}px;
`;
const PanelRow = styled.tr`
  && {
    height: auto;
    background: ${colors.bg.page};
  }
  && > td {
    padding: 0 ${space[16]}px ${space[16]}px;
    white-space: normal;
  }
`;
const Panel = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${space[20]}px;
  padding: ${space[16]}px ${space[24]}px;
  border-radius: ${radius.md}px;
  background: ${colors.bg.surface};
`;
const PanelFooter = styled.div`
  display: flex;
  justify-content: flex-end;
  padding-top: ${space[12]}px;
  border-top: ${strokeWeight[1]}px solid ${colors.divider};
`;
