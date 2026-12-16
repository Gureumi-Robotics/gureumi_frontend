import styled from '@emotion/styled';
import { CardHeader } from '@/components/CardHeader/CardHeader';
import { Tag } from '@/components/Tag/Tag';
import { LogCard } from '@/domains/RobotLog/components/LogCard';
import type { AdjacentLog } from '@/domains/RobotLog/remotes/robotLogs';
import { colors, focusRing, space, strokeWeight, typography } from '@/styles/tokens';

const ITEM_HEIGHT = 48;
const TAG_COLUMN = 68;

interface Props {
  logs: AdjacentLog[];
  isSelectable: (log: AdjacentLog) => boolean;
  onSelect: (log: AdjacentLog) => void;
}

export function AdjacentLogsCard({ logs, isSelectable, onSelect }: Props) {
  return (
    <Card>
      <CardHeader title="같은 시각 전후 로그" />
      <List>
        {logs.map((log) => (
          <li key={log.id}>
            <Item type="button" disabled={!isSelectable(log)} onClick={() => onSelect(log)}>
              <span>
                <Tag>{log.category}</Tag>
              </span>
              <span>{log.content}</span>
              <span>{log.time}</span>
            </Item>
          </li>
        ))}
      </List>
    </Card>
  );
}

const Card = styled(LogCard)`
  min-height: 0;
  overflow-y: auto;
  gap: ${space[16]}px;
`;
const List = styled.ul`
  margin: 0;
  padding: 0;
  list-style: none;
  li {
    border-bottom: ${strokeWeight[1]}px solid ${colors.divider};
  }
`;
const Item = styled.button`
  display: grid;
  grid-template-columns: ${TAG_COLUMN}px minmax(0, 1fr) auto;
  align-items: center;
  width: 100%;
  height: ${ITEM_HEIGHT}px;
  padding: 0 ${space[8]}px;
  border: none;
  background: ${colors.bg.surface};
  ${typography.bodyMd};
  color: ${colors.text.primary};
  text-align: left;
  cursor: pointer;
  > span:nth-of-type(2) {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  &:hover:not(:disabled) {
    background: ${colors.bg.page};
  }
  &:focus-visible {
    ${focusRing};
    outline-offset: -${strokeWeight[2]}px;
  }
  &:disabled {
    background: ${colors.bg.page};
    color: ${colors.text.disabled};
    cursor: not-allowed;
  }
`;
