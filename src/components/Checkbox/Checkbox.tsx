import { useEffect, useRef, type InputHTMLAttributes } from 'react';
import styled from '@emotion/styled';
import { colors, radius, strokeWeight } from '@/styles/tokens';

const BOX_SIZE = 16;

export interface CheckboxProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'type' | 'onChange' | 'checked'
> {
  checked: boolean;
  indeterminate?: boolean;
  onChange: (checked: boolean) => void;
}

export function Checkbox({
  checked,
  indeterminate = false,
  onChange,
  className,
  style,
  ...props
}: CheckboxProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (inputRef.current) inputRef.current.indeterminate = indeterminate;
  });

  return (
    <Root className={className} style={style}>
      <Box
        ref={inputRef}
        type="checkbox"
        checked={checked}
        data-indeterminate={indeterminate || undefined}
        onChange={(event) => onChange(event.target.checked)}
        {...props}
      />
      {(checked || indeterminate) && (
        <Mark viewBox="0 0 16 16" aria-hidden>
          {indeterminate ? (
            <rect x={4} y={7} width={8} height={2} fill="currentColor" />
          ) : (
            <path
              d="M4 8.2L6.8 11L12 5.4"
              fill="none"
              stroke="currentColor"
              strokeWidth={strokeWeight[2]}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}
        </Mark>
      )}
    </Root>
  );
}

const Root = styled.span`
  position: relative;
  display: inline-flex;
  width: ${BOX_SIZE}px;
  height: ${BOX_SIZE}px;
  flex-shrink: 0;
`;
const Box = styled.input`
  appearance: none;
  margin: 0;
  width: ${BOX_SIZE}px;
  height: ${BOX_SIZE}px;
  border: ${strokeWeight[1]}px solid ${colors.border};
  border-radius: ${radius.sm}px;
  background: ${colors.bg.surface};
  cursor: pointer;
  &:checked,
  &[data-indeterminate] {
    background: ${colors.brand.primary};
    border-color: ${colors.brand.primary};
  }
  &:disabled,
  &:disabled:checked,
  &:disabled[data-indeterminate] {
    background: ${colors.bg.page};
    border-color: ${colors.border};
    cursor: not-allowed;
  }
  &:focus-visible {
    outline: ${strokeWeight[2]}px solid ${colors.brand.border};
    outline-offset: ${strokeWeight[1]}px;
  }
  & + svg {
    color: ${colors.bg.surface};
  }
  &:disabled + svg {
    color: ${colors.text.disabled};
  }
`;
const Mark = styled.svg`
  position: absolute;
  inset: 0;
  width: ${BOX_SIZE}px;
  height: ${BOX_SIZE}px;
  pointer-events: none;
`;
