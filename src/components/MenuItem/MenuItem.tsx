import type { ButtonHTMLAttributes, CSSProperties } from 'react';
import { NavLink, type NavLinkProps } from 'react-router';
import styled from '@emotion/styled';
import { Icon, type IconName } from '@/components/Icon/Icon';
import { Badge } from '@/components/Badge/Badge';
import { colors, fontWeight, radius, space, typography } from '@/styles/tokens';

const COLLAPSED_BADGE_LEFT = 34;

interface MenuItemContentProps {
  label: string;
  icon: IconName;
  collapsed?: boolean;
  badge?: number;
}

export type MenuItemProps = MenuItemContentProps &
  (
    | (ButtonHTMLAttributes<HTMLButtonElement> & { to?: never; selected?: boolean })
    | (Omit<NavLinkProps, 'children' | 'className' | 'style'> & {
        disabled?: never;
        selected?: never;
        className?: string;
        style?: CSSProperties;
      })
  );

export function MenuItem({ label, icon, selected, collapsed, badge = 0, ...props }: MenuItemProps) {
  const content = (
    <>
      <MenuIcon name={icon} />
      {!collapsed && <Label>{label}</Label>}
      {badge > 0 && <MenuBadge data-collapsed={collapsed}>{badge}</MenuBadge>}
    </>
  );
  const sharedProps = {
    'aria-label': badge > 0 ? `${label}, 알림 ${badge}개` : label,
    title: collapsed ? label : undefined,
    'data-collapsed': collapsed,
  };

  if (props.to !== undefined) {
    return (
      <LinkRoot {...sharedProps} {...props}>
        {content}
      </LinkRoot>
    );
  }

  return (
    <Root type="button" aria-current={selected ? 'page' : undefined} {...sharedProps} {...props}>
      {content}
    </Root>
  );
}

const Root = styled.button`
  ${typography.bodyLg};
  font-weight: ${fontWeight.medium};
  position: relative;
  width: 100%;
  height: 44px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  gap: ${space[12]}px;
  padding: ${space[12]}px ${space[16]}px;
  border: 0;
  border-radius: ${radius.md}px;
  background: transparent;
  color: ${colors.text.primary};
  text-align: left;
  text-decoration: none;
  cursor: pointer;
  &[aria-current='page'] {
    background: ${colors.brand.bg};
    color: ${colors.brand.primary};
    font-weight: ${fontWeight.semibold};
  }
  &[data-collapsed='true'] {
    justify-content: center;
    padding: ${space[12]}px 0;
  }
`;
const LinkRoot = Root.withComponent(NavLink);
const MenuIcon = styled(Icon)`
  color: ${colors.text.secondary};
  [aria-current='page'] > & {
    color: inherit;
  }
`;
const MenuBadge = styled(Badge)`
  &[data-collapsed='true'] {
    position: absolute;
    left: ${COLLAPSED_BADGE_LEFT}px;
    top: ${space[4]}px;
  }
`;
const Label = styled.span`
  flex: 1;
  min-width: 0;
  white-space: nowrap;
`;
