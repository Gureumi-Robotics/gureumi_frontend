import type { InputHTMLAttributes } from 'react';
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

const ICON_LEFT = 11;
const TEXT_LEFT = space[12] + iconSize.sm + space[8];

export function Search({
  className,
  style,
  'aria-label': label = '검색',
  ...props
}: Omit<InputHTMLAttributes<HTMLInputElement>, 'type'>) {
  return (
    <Root className={className} style={style}>
      <SearchIcon name="search" size={iconSize.sm} />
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
  left: ${ICON_LEFT}px;
  top: ${space[12]}px;
  pointer-events: none;
  color: ${colors.text.secondary};
`;
const Field = styled.input`
  ${typography.bodyMd};
  width: 100%;
  height: ${controlHeight.md}px;
  padding: ${space[8]}px ${space[12]}px ${space[8]}px ${TEXT_LEFT}px;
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
