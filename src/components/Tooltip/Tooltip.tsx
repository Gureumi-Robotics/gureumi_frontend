import { useId, useState, type ReactNode } from 'react';
import styled from '@emotion/styled';
import {
  colors,
  focusRing,
  radius,
  shadow,
  space,
  strokeWeight,
  typography,
  zIndex,
} from '@/styles/tokens';

interface Props {
  // 트리거 버튼의 접근성 이름
  label: string;
  // 트리거 버튼 안에 보일 내용 (보통 아이콘)
  trigger: ReactNode;
  children: ReactNode;
  className?: string;
}

// 마우스를 올리거나 키보드로 포커스하면 열림. Esc로 닫힘
export function Tooltip({ label, trigger, children, className }: Props) {
  const [open, setOpen] = useState(false);
  const tooltipId = useId();

  return (
    <Root
      className={className}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <Trigger
        type="button"
        aria-label={label}
        aria-describedby={open ? tooltipId : undefined}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onKeyDown={(event) => {
          if (event.key === 'Escape') setOpen(false);
        }}
      >
        {trigger}
      </Trigger>
      {open && (
        <Bubble id={tooltipId} role="tooltip">
          {children}
        </Bubble>
      )}
    </Root>
  );
}

const Root = styled.span`
  position: relative;
  display: inline-flex;
`;
const Trigger = styled.button`
  display: inline-flex;
  padding: 0;
  border: none;
  background: none;
  color: ${colors.text.secondary};
  cursor: help;
  &:focus-visible {
    outline: ${focusRing.outline};
    outline-offset: ${focusRing.outlineOffset}px;
    border-radius: ${radius.sm}px;
  }
`;
const Bubble = styled.div`
  position: absolute;
  top: calc(100% + ${space[4]}px);
  left: 0;
  z-index: ${zIndex.popover};
  width: max-content;
  max-width: 360px;
  padding: ${space[12]}px ${space[16]}px;
  border: ${strokeWeight[1]}px solid ${colors.border};
  border-radius: ${radius.md}px;
  background: ${colors.bg.surface};
  box-shadow: ${shadow.md};
  ${typography.caption};
  color: ${colors.text.primary};
  white-space: normal;
  text-align: left;
`;
