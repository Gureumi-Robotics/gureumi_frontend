import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
} from 'react';
import styled from '@emotion/styled';
import { Icon } from '@/components/Icon/Icon';
import { useDismiss } from '@/hooks/useDismiss';
import {
  colors,
  controlHeight,
  iconSize,
  radius,
  shadow,
  space,
  strokeWeight,
  typography,
  zIndex,
} from '@/styles/tokens';

const MENU_MIN_WIDTH = 170;
const MENU_OFFSET = space[4];
const SMALL_ICON_SIZE = 12;

export interface SelectOption<T extends string = string> {
  value: T;
  label: string;
}

export interface SelectProps<T extends string = string> {
  label: string;
  value: T;
  options: readonly SelectOption<T>[];
  onChange: (value: T) => void;
  size?: 'md' | 'sm';
  disabled?: boolean;
  id?: string;
  className?: string;
  style?: CSSProperties;
}

export function Select<T extends string>({
  label,
  value,
  options,
  onChange,
  size = 'md',
  disabled,
  id,
  className,
  style,
}: SelectProps<T>) {
  const listId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const selectedIndex = Math.max(
    0,
    options.findIndex((option) => option.value === value),
  );
  const selected = options[selectedIndex];
  const close = useCallback(() => setOpen(false), []);
  useDismiss(rootRef, open, close);

  useEffect(() => {
    if (open) listRef.current?.focus();
  }, [open]);

  const openMenu = () => {
    setActive(selectedIndex);
    setOpen(true);
  };
  const choose = (index: number) => {
    onChange(options[index].value);
    setOpen(false);
    triggerRef.current?.focus();
  };

  const handleListKeyDown = (event: KeyboardEvent) => {
    const last = options.length - 1;
    const moves: Record<string, number> = {
      ArrowDown: Math.min(active + 1, last),
      ArrowUp: Math.max(active - 1, 0),
      Home: 0,
      End: last,
    };
    if (event.key in moves) {
      event.preventDefault();
      setActive(moves[event.key]);
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      choose(active);
    } else if (event.key === 'Escape') {
      triggerRef.current?.focus();
    } else if (event.key === 'Tab') {
      setOpen(false);
    }
  };

  return (
    <Root ref={rootRef} className={className} style={style}>
      <Trigger
        ref={triggerRef}
        id={id}
        type="button"
        data-size={size}
        aria-label={`${label} ${selected?.label ?? ''}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        disabled={disabled}
        onClick={() => (open ? setOpen(false) : openMenu())}
        onKeyDown={(event) => {
          if (!open && (event.key === 'ArrowDown' || event.key === 'ArrowUp')) {
            event.preventDefault();
            openMenu();
          }
        }}
      >
        <span>{selected?.label}</span>
        <Icon
          name="chevron"
          size={size === 'sm' ? SMALL_ICON_SIZE : iconSize.md}
          color={colors.text.secondary}
        />
      </Trigger>
      {open && (
        <Menu
          ref={listRef}
          id={listId}
          data-size={size}
          role="listbox"
          aria-label={label}
          tabIndex={-1}
          aria-activedescendant={`${listId}-${active}`}
          onKeyDown={handleListKeyDown}
        >
          {options.map((option, index) => (
            <li
              key={option.value}
              id={`${listId}-${index}`}
              role="option"
              aria-selected={index === selectedIndex}
              data-active={index === active || undefined}
              onPointerEnter={() => setActive(index)}
              onClick={() => choose(index)}
            >
              {option.label}
            </li>
          ))}
        </Menu>
      )}
    </Root>
  );
}

const Root = styled.div`
  position: relative;
  display: inline-flex;
`;
const Trigger = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: ${space[12]}px;
  width: 100%;
  height: ${controlHeight.md}px;
  padding: ${space[8]}px ${space[8]}px ${space[8]}px ${space[12]}px;
  border: ${strokeWeight[1]}px solid ${colors.border};
  border-radius: ${radius.md}px;
  background: ${colors.bg.surface};
  ${typography.bodyMd};
  color: ${colors.text.primary};
  white-space: nowrap;
  cursor: pointer;
  &:hover:not(:disabled) {
    background: ${colors.bg.page};
  }
  /* 2px 테두리를 크기 변화 없이 그리려고 1px은 inset 그림자로 더한다 */
  &[aria-expanded='true'],
  &:focus-visible {
    outline: none;
    border-color: ${colors.brand.primary};
    box-shadow: inset 0 0 0 ${strokeWeight[1]}px ${colors.brand.primary};
  }
  &:disabled {
    background: ${colors.bg.page};
    color: ${colors.text.disabled};
    cursor: not-allowed;
  }
  &[data-size='sm'] {
    gap: ${space[8]}px;
    height: ${controlHeight.sm}px;
    padding-block: ${space[4]}px;
    ${typography.caption};
  }
`;
const Menu = styled.ul`
  position: absolute;
  top: calc(100% + ${MENU_OFFSET}px);
  left: 0;
  z-index: ${zIndex.popover};
  display: flex;
  flex-direction: column;
  gap: ${space[2]}px;
  min-width: max(100%, ${MENU_MIN_WIDTH}px);
  margin: 0;
  padding: ${space[4]}px;
  list-style: none;
  border: ${strokeWeight[1]}px solid ${colors.border};
  border-radius: ${radius.md}px;
  background: ${colors.bg.surface};
  box-shadow: ${shadow.md};
  outline: none;
  li {
    display: flex;
    align-items: center;
    height: ${controlHeight.md}px;
    padding: 0 ${space[12]}px;
    border-radius: ${radius.sm}px;
    ${typography.bodyMd};
    color: ${colors.text.primary};
    white-space: nowrap;
    cursor: pointer;
  }
  li[data-active] {
    background: ${colors.bg.page};
  }
  li[aria-selected='true'] {
    background: ${colors.brand.bg};
    color: ${colors.brand.primary};
  }
  /* 표 오른쪽 끝에서 메뉴가 화면 밖으로 나가지 않게 버튼 폭에 맞춘다 */
  &[data-size='sm'] {
    min-width: 100%;
  }
  &[data-size='sm'] li {
    height: ${controlHeight.sm}px;
    padding: 0 ${space[8]}px;
    ${typography.caption};
  }
`;
