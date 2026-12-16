import { useId, type ReactNode } from 'react';
import styled from '@emotion/styled';
import { Icon } from '@/components/Icon/Icon';
import { Badge } from '@/components/Badge/Badge';
import { Select, type SelectProps } from '@/components/Select/Select';
import {
  colors,
  controlHeight,
  fontWeight,
  radius,
  space,
  strokeWeight,
  typography,
} from '@/styles/tokens';

const STATUS_DOT_SIZE = 8;
const BADGE_OFFSET = { left: 23, top: -7 };

interface Props {
  title: string;
  breadcrumb?: string;
  target?: Pick<SelectProps, 'value' | 'options' | 'onChange'>;
  roleTag?: ReactNode;
  connected: boolean;
  notificationCount?: number;
  onNotifications?: () => void;
}

export function TopBar({
  title,
  breadcrumb,
  target,
  roleTag,
  connected,
  notificationCount = 0,
  onNotifications,
}: Props) {
  const selectId = useId();
  return (
    <Root>
      <Title>
        <h1>{title}</h1>
        {breadcrumb && <Breadcrumb>{breadcrumb}</Breadcrumb>}
        {roleTag}
      </Title>
      <Actions>
        {target && (
          <Target>
            <label htmlFor={selectId}>대상 호기</label>
            <TargetSelect id={selectId} {...target} />
          </Target>
        )}
        <ServerStatus role="status">
          <StatusDot data-connected={connected} />
          서버 연결 {connected ? '정상' : '끊김'}
        </ServerStatus>
        {onNotifications && (
          <NotificationButton
            type="button"
            aria-label={`알림 ${notificationCount}개 보기`}
            onClick={onNotifications}
          >
            <Icon name="bell" />
            {notificationCount > 0 && <NotificationBadge>{notificationCount}</NotificationBadge>}
          </NotificationButton>
        )}
      </Actions>
    </Root>
  );
}

const Root = styled.header`
  min-height: 72px;
  padding: ${space[16]}px ${space[24]}px;
  border-radius: ${radius.lg}px;
  background: ${colors.bg.surface};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${space[24]}px;
`;
const Title = styled.div`
  display: flex;
  align-items: center;
  gap: ${space[12]}px;
  h1 {
    margin: 0;
    ${typography.headingMd};
  }
`;
const Breadcrumb = styled.span`
  ${typography.bodyMd};
  color: ${colors.text.secondary};
`;
const Actions = styled.div`
  display: flex;
  gap: ${space[16]}px;
  align-items: center;
`;
const Target = styled.div`
  display: flex;
  gap: ${space[16]}px;
  align-items: center;
  &::after {
    content: '';
    width: ${strokeWeight[2]}px;
    height: 24px;
    flex-shrink: 0;
    background: ${colors.border};
  }
  label {
    ${typography.bodyMd};
    font-weight: ${fontWeight.medium};
    color: ${colors.text.secondary};
  }
`;
const TargetSelect = styled(Select)`
  width: 200px;
`;
const ServerStatus = styled.div`
  display: flex;
  align-items: center;
  gap: ${space[8]}px;
  ${typography.bodyMd};
  font-weight: ${fontWeight.medium};
`;
const StatusDot = styled.span`
  width: ${STATUS_DOT_SIZE}px;
  height: ${STATUS_DOT_SIZE}px;
  flex-shrink: 0;
  border-radius: 50%;
  background: ${colors.error.fg};
  &[data-connected='true'] {
    background: ${colors.success.fg};
  }
`;
const NotificationButton = styled.button`
  position: relative;
  width: ${controlHeight.md}px;
  height: ${controlHeight.md}px;
  border: ${strokeWeight[1]}px solid ${colors.border};
  border-radius: ${radius.md}px;
  background: ${colors.bg.surface};
  color: ${colors.text.primary};
  cursor: pointer;
  display: grid;
  place-items: center;
`;
const NotificationBadge = styled(Badge)`
  position: absolute;
  left: ${BADGE_OFFSET.left}px;
  top: ${BADGE_OFFSET.top}px;
`;
