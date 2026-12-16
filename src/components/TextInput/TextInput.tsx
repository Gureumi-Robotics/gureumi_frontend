import type { InputHTMLAttributes, ReactNode } from 'react';
import styled from '@emotion/styled';
import {
  colors,
  controlHeight,
  iconSize,
  radius,
  space,
  strokeWeight,
  typography,
} from '@/styles/tokens';

const SUFFIX_SPACE = space[8] + iconSize.sm + space[12];

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  suffix?: ReactNode;
}

export function TextInput({ suffix, className, style, ...props }: Props) {
  return (
    <Root className={className} style={style}>
      <Field data-suffix={suffix ? true : undefined} {...props} />
      {suffix && <Suffix>{suffix}</Suffix>}
    </Root>
  );
}

const Root = styled.div`
  position: relative;
  width: 100%;
`;
const Field = styled.input`
  ${typography.bodyMd};
  width: 100%;
  height: ${controlHeight.md}px;
  padding: ${space[8]}px ${space[12]}px;
  color: ${colors.text.primary};
  background: ${colors.bg.surface};
  border: ${strokeWeight[1]}px solid ${colors.border};
  border-radius: ${radius.md}px;
  outline: none;
  &[data-suffix] {
    padding-right: ${SUFFIX_SPACE}px;
  }
  &::placeholder {
    color: ${colors.text.disabled};
  }
  &:hover:not(:disabled, :read-only) {
    background: ${colors.bg.page};
  }
  &:focus {
    border-color: ${colors.brand.primary};
  }
  &:read-only {
    color: ${colors.text.secondary};
    background: ${colors.bg.page};
  }
  &:disabled {
    color: ${colors.text.disabled};
    background: ${colors.bg.page};
    cursor: not-allowed;
  }
`;
const Suffix = styled.span`
  position: absolute;
  top: 50%;
  right: ${space[12]}px;
  display: flex;
  transform: translateY(-50%);
  pointer-events: none;
  color: ${colors.text.disabled};
`;
