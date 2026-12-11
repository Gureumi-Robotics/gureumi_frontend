import type { HTMLAttributes } from 'react';
import styled from '@emotion/styled';
import { Icon } from '@/components/Icon/Icon';
import { MenuItem, type MenuItemProps } from '@/components/MenuItem/MenuItem';
import {
  colors,
  fontWeight,
  iconSize,
  radius,
  sidebarWidth,
  space,
  strokeWeight,
  typography,
} from '@/styles/tokens';

const AVATAR_SIZE = 40;

export interface NavigationGroup {
  label: string;
  items: (Pick<MenuItemProps, 'label' | 'icon' | 'badge' | 'disabled'> & { id: string })[];
}
interface Props extends HTMLAttributes<HTMLElement> {
  groups: NavigationGroup[];
  activeItem: string;
  onNavigate: (id: string) => void;
  collapsed: boolean;
  onToggle: () => void;
  user: { name: string; role: string; initial: string };
  onLogout?: () => void;
}

export function Sidebar({
  groups,
  activeItem,
  onNavigate,
  collapsed,
  onToggle,
  user,
  onLogout,
  ...props
}: Props) {
  return (
    <Root data-collapsed={collapsed} {...props}>
      <Navigation aria-label="주 메뉴">
        <Brand data-collapsed={collapsed}>
          {!collapsed && <strong>Gureumi</strong>}
          <IconButton
            type="button"
            aria-label={collapsed ? '사이드바 펼치기' : '사이드바 접기'}
            aria-expanded={!collapsed}
            onClick={onToggle}
          >
            <Icon name="panel" size={iconSize.lg} />
          </IconButton>
        </Brand>
        {groups.map((group) => (
          <Group key={group.label} role="group" aria-label={group.label}>
            <GroupTitle data-collapsed={collapsed} aria-hidden>
              {collapsed ? <Divider /> : group.label}
            </GroupTitle>
            {group.items.map((item) => (
              <MenuItem
                key={item.id}
                label={item.label}
                icon={item.icon}
                badge={item.badge}
                disabled={item.disabled}
                selected={activeItem === item.id}
                collapsed={collapsed}
                onClick={() => onNavigate(item.id)}
              />
            ))}
          </Group>
        ))}
      </Navigation>
      <User data-collapsed={collapsed} title={collapsed ? `${user.name}, ${user.role}` : undefined}>
        <Avatar>{user.initial}</Avatar>
        {!collapsed && (
          <>
            <UserInfo>
              <strong>{user.name}</strong>
              <span>{user.role}</span>
            </UserInfo>
            {onLogout && (
              <IconButton type="button" aria-label="로그아웃" onClick={onLogout}>
                <Icon name="logout" />
              </IconButton>
            )}
          </>
        )}
      </User>
    </Root>
  );
}

const Root = styled.aside`
  width: ${sidebarWidth.expanded}px;
  min-height: 720px;
  flex-shrink: 0;
  padding: ${space[24]}px ${space[16]}px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: ${space[24]}px;
  background: ${colors.bg.page};
  &[data-collapsed='true'] {
    width: ${sidebarWidth.collapsed}px;
    padding-inline: ${space[12]}px;
  }
`;
const Navigation = styled.nav`
  display: flex;
  flex-direction: column;
  gap: ${space[4]}px;
  width: 100%;
`;
const Brand = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 ${space[8]}px ${space[16]}px;
  strong {
    ${typography.headingLg};
  }
  &[data-collapsed='true'] {
    justify-content: center;
    padding-inline: 0;
  }
`;
const Group = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${space[4]}px;
`;
const GroupTitle = styled.div`
  padding: ${space[16]}px ${space[16]}px ${space[4]}px;
  ${typography.caption};
  font-weight: ${fontWeight.medium};
  color: ${colors.text.secondary};
  &[data-collapsed='true'] {
    display: flex;
    justify-content: center;
    padding: ${space[12]}px 0 ${space[8]}px;
  }
`;
const Divider = styled.span`
  display: block;
  width: 24px;
  height: ${strokeWeight[2]}px;
  background: ${colors.border};
`;
const IconButton = styled.button`
  padding: 0;
  border: 0;
  background: transparent;
  color: ${colors.text.secondary};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  cursor: pointer;
  border-radius: ${radius.md}px;
`;
const User = styled.div`
  display: flex;
  align-items: center;
  gap: ${space[12]}px;
  padding: ${space[16]}px;
  border-radius: ${radius.lg}px;
  background: ${colors.bg.surface};
  &[data-collapsed='true'] {
    justify-content: center;
    padding-inline: 0;
  }
`;
const Avatar = styled.span`
  width: ${AVATAR_SIZE}px;
  height: ${AVATAR_SIZE}px;
  flex-shrink: 0;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: ${colors.brand.bg};
  color: ${colors.brand.primary};
  ${typography.bodyLg};
  font-weight: ${fontWeight.semibold};
`;
const UserInfo = styled.div`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  strong {
    ${typography.bodyMd};
    font-weight: ${fontWeight.semibold};
  }
  span {
    ${typography.caption};
    color: ${colors.text.secondary};
  }
`;
