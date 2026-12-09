import type { SelectHTMLAttributes } from 'react';
import styled from '@emotion/styled';
import { Icon } from '@/components/Icon/Icon';
import { colors, radius, space, strokeWeight, typography } from '@/styles/tokens';

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps extends Omit<
  SelectHTMLAttributes<HTMLSelectElement>,
  'onChange' | 'value' | 'multiple'
> {
  options: SelectOption[];
  value: string;
  onChange: (value: string) => void;
}

export function Select({ options, value, onChange, className, style, ...props }: SelectProps) {
  return (
    <Root className={className} style={style}>
      <Field value={value} onChange={(event) => onChange(event.target.value)} {...props}>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </Field>
      <Icon name="chevron" size={20} />
    </Root>
  );
}

const CHEVRON_SIZE = 20;

const Root = styled.div`
  position: relative;
  display: inline-flex;
  > svg {
    position: absolute;
    top: 50%;
    right: ${space[8]}px;
    transform: translateY(-50%);
    pointer-events: none;
    color: ${colors.text.secondary};
  }
`;
const Field = styled.select`
  appearance: none;
  field-sizing: content;
  min-width: 100%;
  height: 40px;
  padding: ${space[8]}px ${space[8] + CHEVRON_SIZE + space[12]}px ${space[8]}px ${space[12]}px;
  ${typography.bodyMd};
  color: ${colors.text.primary};
  background: ${colors.bg.surface};
  border: ${strokeWeight[1]}px solid ${colors.border};
  border-radius: ${radius.md}px;
  outline: none;
  cursor: pointer;
  &:hover:not(:disabled) {
    background: ${colors.bg.page};
  }
  &:focus-visible {
    border-color: ${colors.brand.primary};
  }
  &:open {
    border-color: ${colors.text.primary};
  }
  &:disabled {
    background: ${colors.bg.page};
    color: ${colors.text.disabled};
    cursor: not-allowed;
  }
`;
