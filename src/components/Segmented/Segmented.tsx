import { useId, type ReactNode } from 'react';
import styled from '@emotion/styled';
import { colors, focusRing, fontWeight, radius, shadow, space, typography } from '@/styles/tokens';

interface Option<T extends string> {
  value: T;
  label: ReactNode;
}
interface Props<T extends string> {
  label: string;
  value: T;
  options: readonly Option<T>[];
  onChange: (value: T) => void;
  disabled?: boolean;
  className?: string;
}

export function Segmented<T extends string>({
  label,
  value,
  options,
  onChange,
  disabled,
  className,
}: Props<T>) {
  const name = useId();
  return (
    <Root role="radiogroup" aria-label={label} className={className}>
      {options.map((option) => (
        <Item key={option.value}>
          <input
            type="radio"
            name={name}
            value={option.value}
            checked={value === option.value}
            disabled={disabled}
            onChange={() => onChange(option.value)}
          />
          <span>{option.label}</span>
        </Item>
      ))}
    </Root>
  );
}

const Root = styled.div`
  display: inline-flex;
  gap: ${space[2]}px;
  padding: ${space[2]}px;
  background: ${colors.bg.page};
  border-radius: ${radius.md}px;
`;
const Item = styled.label`
  position: relative;
  cursor: pointer;
  input {
    position: absolute;
    opacity: 0;
    width: 1px;
    height: 1px;
  }
  > span {
    display: block;
    padding: ${space[8]}px ${space[16]}px;
    ${typography.bodyMd};
    color: ${colors.text.secondary};
    border-radius: ${radius.md}px;
  }
  input:checked + span {
    background: ${colors.bg.surface};
    color: ${colors.text.primary};
    font-weight: ${fontWeight.semibold};
    box-shadow: ${shadow.sm};
  }
  input:focus-visible + span {
    ${focusRing};
  }
  &:has(input:disabled) {
    cursor: not-allowed;
  }
  input:disabled + span {
    color: ${colors.text.disabled};
  }
`;
