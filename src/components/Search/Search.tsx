import type { InputHTMLAttributes } from 'react';
import styled from '@emotion/styled';
import { Icon } from '@/components/Icon/Icon';
import { colors, radius, space, strokeWeight, typography } from '@/styles/tokens';

export function Search({
  className,
  'aria-label': label = '검색',
  ...props
}: Omit<InputHTMLAttributes<HTMLInputElement>, 'type'>) {
  return (
    <Root className={className}>
      <SearchIcon name="search" size={16} />
      <Field type="search" aria-label={label} placeholder="내용 · 명령 · 사용자 검색" {...props} />
    </Root>
  );
}

const Root = styled.div`
  position: relative;
  width: 220px;
  max-width: 100%;
`;
const SearchIcon = styled(Icon)`
  position: absolute;
  left: 11px;
  top: ${space[12]}px;
  pointer-events: none;
  color: ${colors.text.secondary};
`;
const Field = styled.input`
  ${typography.bodyMd};
  width: 100%;
  height: 40px;
  padding: ${space[8]}px ${space[12]}px ${space[8]}px 36px;
  color: ${colors.text.primary};
  background: ${colors.bg.surface};
  border: ${strokeWeight[1]}px solid ${colors.border};
  border-radius: ${radius.md}px;
  outline: none;
  &::placeholder {
    color: ${colors.text.disabled};
  }
  &:hover:not(:disabled),
  &:disabled {
    background: ${colors.bg.page};
  }
  &:focus {
    border-color: ${colors.brand.primary};
  }
  &:disabled {
    color: ${colors.text.disabled};
    cursor: not-allowed;
  }
`;
