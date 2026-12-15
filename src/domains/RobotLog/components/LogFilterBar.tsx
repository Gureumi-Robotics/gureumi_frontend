import styled from '@emotion/styled';
import { Button } from '@/components/Button/Button';
import { DateTimeField } from '@/components/DateTimeField/DateTimeField';
import { Search } from '@/components/Search/Search';
import { Select } from '@/components/Select/Select';
import { severities } from '@/domains/RobotLog/constants/log';
import type { LogSeverity } from '@/domains/RobotLog/remotes/robotLogs';
import { getPeriodRange, type LogFilter, type Period } from '@/domains/RobotLog/utils/logFilter';
import { colors, fontWeight, radius, space, typography } from '@/styles/tokens';

const SEARCH_WIDTH = 292;

// TODO: 1~6호기 고정, 호기 API가 생기면 거기서 받는다
const unitOptions = [
  { value: 'all', label: '전체 호기' },
  ...[1, 2, 3, 4, 5, 6].map((unit) => ({ value: `${unit}호기`, label: `${unit}호기` })),
];
const severityOptions: { value: LogSeverity | 'all'; label: string }[] = [
  { value: 'all', label: '심각도 전체' },
  ...Object.entries(severities).map(([value, { label }]) => ({
    value: value as LogSeverity,
    label,
  })),
];
const periodOptions: { value: Period; label: string }[] = [
  { value: 'hour', label: '1시간' },
  { value: 'today', label: '오늘' },
  { value: 'week', label: '7일' },
  { value: 'custom', label: '직접 선택' },
];

interface Props {
  value: LogFilter;
  onChange: (value: LogFilter) => void;
  onSearch: () => void;
}

export function LogFilterBar({ value, onChange, onSearch }: Props) {
  const endOfToday = getPeriodRange('today', new Date()).end;
  const changePeriod = (period: Period) =>
    onChange({
      ...value,
      period,
      ...(period === 'custom' ? {} : getPeriodRange(period, new Date())),
    });

  return (
    <Root aria-label="로그 조회 조건">
      <Group>
        <Select
          aria-label="호기"
          options={unitOptions}
          value={value.unit}
          onChange={(unit) => onChange({ ...value, unit })}
        />
        <Select
          aria-label="심각도"
          options={severityOptions}
          value={value.severity}
          onChange={(severity) => onChange({ ...value, severity })}
        />
        <Select
          aria-label="기간"
          options={periodOptions}
          value={value.period}
          onChange={changePeriod}
        />
        <DateRange>
          <DateTimeField
            label="시작 일시"
            value={value.start}
            max={value.end}
            onChange={(start) => onChange({ ...value, period: 'custom', start })}
          />
          <Tilde aria-hidden>~</Tilde>
          <DateTimeField
            label="종료 일시"
            value={value.end}
            min={value.start}
            max={endOfToday}
            onChange={(end) => onChange({ ...value, period: 'custom', end })}
          />
        </DateRange>
      </Group>
      <Group>
        <Search
          style={{ width: SEARCH_WIDTH }}
          value={value.keyword}
          onChange={(event) => onChange({ ...value, keyword: event.target.value })}
          onKeyDown={(event) => {
            if (event.key === 'Enter') onSearch();
          }}
        />
        <Button variant="primary" onClick={onSearch}>
          조회
        </Button>
        {/* TODO: CSV 내보내기는 API 연동 때 연결 */}
        <Button icon="download">CSV</Button>
      </Group>
    </Root>
  );
}

const Root = styled.section`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: ${space[12]}px;
  padding: ${space[16]}px;
  border-radius: ${radius.lg}px;
  background: ${colors.bg.surface};
`;
const Group = styled.div`
  display: flex;
  align-items: center;
  gap: ${space[8]}px;
`;
const DateRange = styled.div`
  display: flex;
  align-items: center;
  gap: ${space[6]}px;
`;
const Tilde = styled.span`
  ${typography.caption};
  font-weight: ${fontWeight.medium};
  color: ${colors.text.disabled};
`;
