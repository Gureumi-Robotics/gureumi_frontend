import { useCallback, useEffect, useRef, useState } from 'react';
import styled from '@emotion/styled';
import { Button } from '@/components/Button/Button';
import { useDismiss } from '@/hooks/useDismiss';
import {
  colors,
  controlHeight,
  focusRing,
  fontWeight,
  radius,
  shadow,
  space,
  strokeWeight,
  typography,
  zIndex,
} from '@/styles/tokens';
import {
  atTime,
  formatDate,
  formatDateTime,
  getMonthCells,
  hours,
  isDayOutOfRange,
  isHourOutOfRange,
  isMinuteOutOfRange,
  isOutOfRange,
  isSameDay,
  minutes,
  pad,
} from './calendar';

const PICKER_WIDTH = 250;
const PICKER_HEIGHT = 304;
const MONTH_LABEL_WIDTH = 90;
const DAY_SIZE = 32;
const TIME_ITEM_HEIGHT = 32;
const TIME_LIST_HEIGHT = 170;
const CONFIRM_HEIGHT = 32;
const weekdays = ['일', '월', '화', '수', '목', '금', '토'];

interface Range {
  min?: Date;
  max?: Date;
}

interface Props extends Range {
  label: string;
  value: Date;
  onChange: (value: Date) => void;
  disabled?: boolean;
}

interface CalendarPanelProps extends Range {
  value: Date;
  onPick: (day: Date) => void;
}

interface TimePanelProps extends Range {
  value: Date;
  onChange: (value: Date) => void;
  onBack: () => void;
  onConfirm: () => void;
}

interface TimeColumnProps {
  label: string;
  values: number[];
  selected: number;
  isDisabled: (value: number) => boolean;
  onPick: (value: number) => void;
}

export function DateTimeField({ label, value, onChange, min, max, disabled }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<'date' | 'time'>('date');
  const [draft, setDraft] = useState(value);
  const close = useCallback(() => setOpen(false), []);
  useDismiss(rootRef, open, close);

  const openPicker = () => {
    setDraft(value);
    setStep('date');
    setOpen(true);
  };
  const pickDay = (day: Date) => {
    setDraft(atTime(day, draft.getHours(), draft.getMinutes()));
    setStep('time');
  };
  const confirm = () => {
    onChange(draft);
    setOpen(false);
    triggerRef.current?.focus();
  };

  return (
    <Root
      ref={rootRef}
      onKeyDown={(event) => {
        if (open && event.key === 'Escape') triggerRef.current?.focus();
      }}
    >
      <Trigger
        ref={triggerRef}
        type="button"
        aria-label={`${label} ${formatDateTime(value)}`}
        aria-haspopup="dialog"
        aria-expanded={open}
        disabled={disabled}
        onClick={() => (open ? setOpen(false) : openPicker())}
      >
        {formatDateTime(value)}
      </Trigger>
      {open && (
        <Popover role="dialog" aria-label={`${label} 선택`}>
          {step === 'date' ? (
            <CalendarPanel value={draft} min={min} max={max} onPick={pickDay} />
          ) : (
            <TimePanel
              value={draft}
              min={min}
              max={max}
              onChange={setDraft}
              onBack={() => setStep('date')}
              onConfirm={confirm}
            />
          )}
        </Popover>
      )}
    </Root>
  );
}

function CalendarPanel({ value, min, max, onPick }: CalendarPanelProps) {
  const [month, setMonth] = useState(() => new Date(value.getFullYear(), value.getMonth(), 1));
  const moveMonth = (offset: number) =>
    setMonth(new Date(month.getFullYear(), month.getMonth() + offset, 1));

  return (
    <DatePanel>
      <Header>
        <NavButton type="button" aria-label="이전 달" onClick={() => moveMonth(-1)}>
          ‹
        </NavButton>
        <strong>
          {month.getFullYear()}년 {month.getMonth() + 1}월
        </strong>
        <NavButton type="button" aria-label="다음 달" onClick={() => moveMonth(1)}>
          ›
        </NavButton>
      </Header>
      <DayGrid>
        {weekdays.map((weekday) => (
          <Weekday key={weekday} aria-hidden>
            {weekday}
          </Weekday>
        ))}
        {getMonthCells(month.getFullYear(), month.getMonth()).map((day, index) =>
          day ? (
            <Day
              key={formatDate(day)}
              type="button"
              aria-label={formatDate(day)}
              aria-pressed={isSameDay(day, value)}
              disabled={isDayOutOfRange(day, min, max)}
              onClick={() => onPick(day)}
            >
              {day.getDate()}
            </Day>
          ) : (
            <span key={`empty-${index}`} />
          ),
        )}
      </DayGrid>
    </DatePanel>
  );
}

function TimePanel({ value, min, max, onChange, onBack, onConfirm }: TimePanelProps) {
  return (
    <>
      <TimeHeader>
        <NavButton type="button" aria-label="날짜 다시 선택" onClick={onBack}>
          ‹
        </NavButton>
        <strong>{formatDate(value)}</strong>
      </TimeHeader>
      <TimeColumns>
        <TimeColumn
          label="시"
          values={hours}
          selected={value.getHours()}
          isDisabled={(hour) => isHourOutOfRange(value, hour, min, max)}
          onPick={(hour) => onChange(atTime(value, hour, value.getMinutes()))}
        />
        <TimeColumn
          label="분"
          values={minutes}
          selected={value.getMinutes()}
          isDisabled={(minute) => isMinuteOutOfRange(value, minute, min, max)}
          onPick={(minute) => onChange(atTime(value, value.getHours(), minute))}
        />
      </TimeColumns>
      <Footer>
        <Button
          variant="primary"
          size="small"
          style={{ height: CONFIRM_HEIGHT }}
          disabled={isOutOfRange(value, value, min, max)}
          onClick={onConfirm}
        >
          확인
        </Button>
      </Footer>
    </>
  );
}

function TimeColumn({ label, values, selected, isDisabled, onPick }: TimeColumnProps) {
  const listRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const list = listRef.current;
    const item = list?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (list && item) list.scrollTop = item.offsetTop - list.offsetTop;
  }, []);
  return (
    <Column>
      <ColumnLabel aria-hidden>{label}</ColumnLabel>
      <TimeList ref={listRef} role="group" aria-label={label}>
        {values.map((value) => (
          <TimeItem
            key={value}
            type="button"
            aria-label={`${value}${label}`}
            aria-pressed={value === selected}
            disabled={isDisabled(value)}
            onClick={() => onPick(value)}
          >
            {pad(value)}
          </TimeItem>
        ))}
      </TimeList>
    </Column>
  );
}

const Root = styled.div`
  position: relative;
  display: inline-flex;
`;
const Trigger = styled.button`
  height: ${controlHeight.md}px;
  padding: 0 ${space[12]}px;
  border: ${strokeWeight[1]}px solid ${colors.border};
  border-radius: ${radius.md}px;
  background: ${colors.bg.page};
  ${typography.bodyMd};
  font-variant-numeric: tabular-nums;
  color: ${colors.text.primary};
  white-space: nowrap;
  cursor: pointer;
  &[aria-expanded='true'] {
    border-color: ${colors.brand.primary};
    box-shadow: inset 0 0 0 ${strokeWeight[1]}px ${colors.brand.primary};
  }
  &:focus-visible {
    ${focusRing};
  }
  &:disabled {
    color: ${colors.text.disabled};
    cursor: not-allowed;
  }
`;
const Popover = styled.div`
  position: absolute;
  top: calc(100% + ${space[4]}px);
  left: 0;
  z-index: ${zIndex.popover};
  width: ${PICKER_WIDTH}px;
  height: ${PICKER_HEIGHT}px;
  border: ${strokeWeight[1]}px solid ${colors.border};
  border-radius: ${radius.md}px;
  background: ${colors.bg.surface};
  box-shadow: ${shadow.md};
  ${typography.bodyMd};
  color: ${colors.text.primary};
`;
const DatePanel = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${space[8]}px;
  padding: ${space[12]}px;
`;
const Header = styled.div`
  display: flex;
  align-items: center;
  gap: ${space[4]}px;
  strong {
    min-width: ${MONTH_LABEL_WIDTH}px;
    ${typography.bodyLg};
    font-weight: ${fontWeight.semibold};
  }
`;
const TimeHeader = styled(Header)`
  padding: ${space[12]}px;
  border-bottom: ${strokeWeight[1]}px solid ${colors.divider};
`;
const NavButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  padding: 0;
  border: none;
  border-radius: ${radius.sm}px;
  background: none;
  ${typography.bodyLg};
  font-weight: ${fontWeight.semibold};
  color: ${colors.text.primary};
  cursor: pointer;
  &:hover {
    background: ${colors.bg.page};
  }
  &:focus-visible {
    ${focusRing};
  }
`;
const DayGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(7, ${DAY_SIZE}px);
  justify-content: space-between;
  row-gap: ${space[4]}px;
`;
const Weekday = styled.span`
  text-align: center;
  margin-bottom: ${space[4]}px;
`;
const Day = styled.button`
  width: ${DAY_SIZE}px;
  height: ${DAY_SIZE}px;
  padding: 0;
  border: none;
  border-radius: ${radius.md}px;
  background: none;
  ${typography.bodyMd};
  color: ${colors.text.primary};
  cursor: pointer;
  &:hover:not(:disabled) {
    background: ${colors.bg.page};
  }
  &[aria-pressed='true'] {
    background: ${colors.brand.primary};
    color: ${colors.bg.surface};
  }
  &:focus-visible {
    ${focusRing};
  }
  &:disabled {
    color: ${colors.text.disabled};
    cursor: not-allowed;
  }
`;
const TimeColumns = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  > div + div {
    border-left: ${strokeWeight[1]}px solid ${colors.divider};
  }
`;
const Column = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${space[6]}px;
  padding: ${space[8]}px ${space[8]}px 0;
`;
const ColumnLabel = styled.span`
  text-align: center;
  color: ${colors.text.secondary};
`;
const TimeList = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${space[2]}px;
  height: ${TIME_LIST_HEIGHT}px;
  overflow-y: auto;
  scrollbar-width: none;
`;
const TimeItem = styled.button`
  flex-shrink: 0;
  height: ${TIME_ITEM_HEIGHT}px;
  border: none;
  border-radius: ${radius.sm}px;
  background: none;
  ${typography.bodyMd};
  color: ${colors.text.primary};
  cursor: pointer;
  &:hover {
    background: ${colors.bg.page};
  }
  &[aria-pressed='true'] {
    background: ${colors.brand.bg};
    color: ${colors.brand.primary};
  }
  &:focus-visible {
    ${focusRing};
    outline-offset: -${strokeWeight[2]}px;
  }
  &:disabled {
    background: none;
    color: ${colors.text.disabled};
    cursor: not-allowed;
  }
`;
const Footer = styled.div`
  display: flex;
  justify-content: flex-end;
  padding: ${space[8]}px ${space[12]}px;
  border-top: ${strokeWeight[1]}px solid ${colors.divider};
`;
