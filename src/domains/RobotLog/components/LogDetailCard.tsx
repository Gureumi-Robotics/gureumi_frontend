import { useState } from 'react';
import styled from '@emotion/styled';
import { CardHeader } from '@/components/CardHeader/CardHeader';
import { Tag } from '@/components/Tag/Tag';
import { LogCard } from '@/domains/RobotLog/components/LogCard';
import { LogDetailList } from '@/domains/RobotLog/components/LogDetailList';
import { severities } from '@/domains/RobotLog/constants/log';
import type { RobotLog } from '@/domains/RobotLog/remotes/robotLogs';
import { colors, focusRing, radius, space, strokeWeight, typography } from '@/styles/tokens';

const SUMMARY_COUNT = 2;
const RAW_TOGGLE_HEIGHT = 32;
const RAW_LINE_HEIGHT = 14;
const MIN_HEIGHT = 200;

interface Props {
  log: RobotLog;
}

interface PlaceholderProps {
  children: string;
}

export function LogDetailCard({ log }: Props) {
  const [rawOpen, setRawOpen] = useState(false);
  const severity = severities[log.severity];

  return (
    <Card aria-label="로그 상세">
      <CardHeader
        title={`로그 상세 · ${log.category}`}
        tag={<Tag tone={severity.tone}>{severity.label}</Tag>}
      />
      <LogDetailList details={log.details.slice(0, SUMMARY_COUNT)} layout="stack" />
      <Divider />
      <LogDetailList details={log.details.slice(SUMMARY_COUNT)} layout="stack" />
      {log.raw && (
        <>
          <Divider />
          <RawToggle type="button" aria-expanded={rawOpen} onClick={() => setRawOpen(!rawOpen)}>
            원본 데이터 보기
            <span aria-hidden>{rawOpen ? '−' : '+'}</span>
          </RawToggle>
          {rawOpen && <RawData>{JSON.stringify(log.raw, null, 2)}</RawData>}
        </>
      )}
    </Card>
  );
}

export function LogDetailPlaceholder({ children }: PlaceholderProps) {
  return <Placeholder aria-label="로그 상세">{children}</Placeholder>;
}

const Card = styled(LogCard)`
  flex: 1 1 0;
  min-height: ${MIN_HEIGHT}px;
  overflow-y: auto;
  gap: ${space[8]}px;
  > * {
    flex-shrink: 0;
  }
`;
const Divider = styled.hr`
  width: 100%;
  margin: 0;
  border: none;
  border-top: ${strokeWeight[1]}px solid ${colors.divider};
`;
const RawToggle = styled.button`
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: ${RAW_TOGGLE_HEIGHT}px;
  padding: 0;
  border: none;
  background: none;
  ${typography.bodyMd};
  color: ${colors.text.primary};
  cursor: pointer;
  span {
    color: ${colors.text.secondary};
  }
  &:focus-visible {
    ${focusRing};
  }
`;
const RawData = styled.pre`
  margin: 0;
  padding: ${space[12]}px;
  overflow-x: auto;
  border-radius: ${radius.md}px;
  background: ${colors.bg.page};
  font-family: inherit;
  font-size: ${typography.caption.fontSize}px;
  line-height: ${RAW_LINE_HEIGHT}px;
  color: ${colors.text.secondary};
`;
const Placeholder = styled(LogCard)`
  flex: 1;
  align-items: center;
  justify-content: center;
  ${typography.bodyMd};
  color: ${colors.text.secondary};
`;
