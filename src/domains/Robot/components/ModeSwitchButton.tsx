import styled from '@emotion/styled';
import type { SwitchableMode } from '@/domains/Robot/remotes/robotCommandSocket';
import type { RobotMode } from '@/domains/Robot/remotes/robotState';

const modes: { value: SwitchableMode; label: string }[] = [
  { value: 'manual', label: '수동 조작' },
  { value: 'auto', label: '자율주행' },
];

interface Props {
  mode: RobotMode | null;
  disabled: boolean;
  onSwitch: (target: SwitchableMode) => void;
}

export function ModeSwitchButton({ mode, disabled, onSwitch }: Props) {
  const locked = disabled || mode === null || mode === 'switching';

  return (
    <Group role="group" aria-label="동작 모드" aria-busy={mode === 'switching'}>
      {modes.map(({ value, label }) => {
        const selected = mode === value;
        return (
          <Segment
            key={value}
            type="button"
            aria-pressed={selected}
            disabled={!selected && locked}
            onClick={() => !selected && onSwitch(value)}
          >
            {label}
          </Segment>
        );
      })}
    </Group>
  );
}

const Group = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  margin-bottom: 16px;
`;

const Segment = styled.button`
  min-height: 44px;
  border: 1px solid #aeb7c2;
  background: #fff;
  color: #242f3c;
  font-weight: 600;
  cursor: pointer;

  &:first-of-type {
    border-radius: 3px 0 0 3px;
  }

  &:last-of-type {
    border-left: 0;
    border-radius: 0 3px 3px 0;
  }

  &[aria-pressed='true'] {
    border-color: #242f3c;
    background: #242f3c;
    color: #fff;
    cursor: default;
  }

  &:disabled {
    border-color: #d7dde4;
    background: #eceff2;
    color: #a1aab5;
    cursor: not-allowed;
  }

  &:focus-visible {
    outline: 2px solid #4265b0;
    outline-offset: 2px;
  }
`;
