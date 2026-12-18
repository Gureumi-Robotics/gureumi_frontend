import type { InputHTMLAttributes, ReactNode } from 'react';
import styled from '@emotion/styled';
import { colors, controlHeight, radius, space, strokeWeight, typography } from '@/styles/tokens';

export interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  /** 문자열이면 테두리를 빨갛게 바꾸고 메시지도 보여줌, true면 테두리만 */
  error?: string | boolean;
  trailingIcon?: ReactNode;
}

export function TextField({ error, trailingIcon, className, style, ...props }: TextFieldProps) {
  return (
    <Root className={className} style={style}>
      <InputBox data-error={Boolean(error) || undefined}>
        <Field {...props} />
        {trailingIcon}
      </InputBox>
      {typeof error === 'string' && error && <ErrorText role="alert">{error}</ErrorText>}
    </Root>
  );
}

const Root = styled.div`
  display: grid;
  gap: ${space[8]}px;
  width: 100%;
`;

const InputBox = styled.div`
  display: flex;
  align-items: center;
  gap: ${space[12]}px;
  height: ${controlHeight.lg}px;
  padding: 0 ${space[16]}px;
  background: ${colors.bg.surface};
  border: ${strokeWeight[1]}px solid ${colors.border};
  border-radius: ${radius.md}px;

  &:has(input:hover) {
    background: ${colors.bg.page};
  }
  &:has(input:focus) {
    border-width: ${strokeWeight[2]}px;
    border-color: ${colors.brand.primary};
    padding: 0 ${space[16] - 1}px;
  }
  &:has(input:disabled) {
    background: ${colors.bg.page};
  }
  &[data-error] {
    border-color: ${colors.error.fg};
  }
`;

const Field = styled.input`
  flex: 1 0 0;
  min-width: 0;
  height: 100%;
  border: 0;
  outline: none;
  background: transparent;
  ${typography.bodyLg};
  color: ${colors.text.primary};

  &::placeholder {
    color: ${colors.text.disabled};
  }
  &:disabled {
    color: ${colors.text.disabled};
    cursor: not-allowed;
  }
`;

const ErrorText = styled.p`
  margin: 0;
  font-size: 13px;
  line-height: 20px;
  color: ${colors.error.fg};
`;
