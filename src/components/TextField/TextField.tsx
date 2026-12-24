import type { InputHTMLAttributes, ReactNode } from 'react';
import styled from '@emotion/styled';
import { colors, controlHeight, radius, space, strokeWeight, typography } from '@/styles/tokens';

export interface TextFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** large 52px(로그인 등), middle 40px(폼·모달). Button size와 같은 이름 */
  size?: 'large' | 'middle';
  error?: string | boolean;
  trailingIcon?: ReactNode;
}

export function TextField({
  size = 'large',
  error,
  trailingIcon,
  className,
  style,
  ...props
}: TextFieldProps) {
  return (
    <Root className={className} style={style}>
      <InputBox data-size={size} data-error={Boolean(error) || undefined}>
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

  &[data-size='middle'] {
    gap: ${space[8]}px;
    height: ${controlHeight.md}px;
    padding: 0 ${space[12]}px;
  }
  &[data-size='middle'] input {
    ${typography.bodyMd};
  }

  &:has(input:hover:not(:read-only)) {
    background: ${colors.bg.page};
  }
  &:has(input:focus:not(:read-only)) {
    border-width: ${strokeWeight[2]}px;
    border-color: ${colors.brand.primary};
    padding: 0 ${space[16] - 1}px;
  }
  &[data-size='middle']:has(input:focus:not(:read-only)) {
    padding: 0 ${space[12] - 1}px;
  }
  &:has(input:read-only),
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
  /* 바꿀 수 없는 값이라 커서·입력 커서 숨김, 복사용 선택은 유지 */
  &:read-only {
    color: ${colors.text.secondary};
    caret-color: transparent;
    cursor: default;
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
