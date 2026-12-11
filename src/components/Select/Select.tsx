import type { SelectHTMLAttributes } from 'react';
import styled from '@emotion/styled';
import { Icon } from '@/components/Icon/Icon';
import {
  colors,
  controlHeight,
  iconSize,
  radius,
  space,
  strokeWeight,
  typography,
} from '@/styles/tokens';

const CHEVRON_SIZE = iconSize.md;
const CHEVRON_SPACE = space[8] + CHEVRON_SIZE + space[12];

export interface SelectOption<T extends string = string> {
  value: T;
  label: string;
}

export interface SelectProps<T extends string = string> extends Omit<
  SelectHTMLAttributes<HTMLSelectElement>,
  'onChange' | 'value' | 'multiple'
> {
  options: SelectOption<T>[];
  value: T;
  onChange: (value: T) => void;
}

export function Select<T extends string>({
  options,
  value,
  onChange,
  className,
  style,
  ...props
}: SelectProps<T>) {
  return (
    <Root className={className} style={style}>
      <Field
        value={value}
        onChange={(event) => {
          const option = options.find((option) => option.value === event.target.value);
          if (option) onChange(option.value);
        }}
        {...props}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </Field>
      <Chevron name="chevron" size={CHEVRON_SIZE} />
    </Root>
  );
}

const Root = styled.div`
  position: relative;
  display: inline-flex;
`;
const Chevron = styled(Icon)`
  position: absolute;
  top: 50%;
  right: ${space[8]}px;
  transform: translateY(-50%);
  pointer-events: none;
  color: ${colors.text.secondary};
`;
const Field = styled.select`
  appearance: none;
  field-sizing: content;
  min-width: 100%;
  height: ${controlHeight.md}px;
  padding: ${space[8]}px ${CHEVRON_SPACE}px ${space[8]}px ${space[12]}px;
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
