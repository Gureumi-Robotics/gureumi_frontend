import type { HTMLAttributes, ReactNode } from 'react';
import styled from '@emotion/styled';
import { Button } from '@/components/Button/Button';
import { Icon } from '@/components/Icon/Icon';
import { colors, fontWeight, radius, space, strokeWeight, typography } from '@/styles/tokens';

interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  title: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  onView?: () => void;
  onConfirm?: () => void;
}

export function AlertBanner({ title, description, actions, onView, onConfirm, ...props }: Props) {
  return (
    <Root role="alert" {...props}>
      <Icon name="alertError" />
      <strong>{title}</strong>
      <Description>{description}</Description>
      <Actions>
        {actions}
        {onView && (
          <Button variant="link" size="small" onClick={onView}>
            알림 보기
          </Button>
        )}
        {onConfirm && (
          <Button variant="default" size="small" onClick={onConfirm}>
            확인
          </Button>
        )}
      </Actions>
    </Root>
  );
}

const Root = styled.div`
  display: flex;
  align-items: center;
  gap: ${space[12]}px;
  min-height: 56px;
  padding: ${space[12]}px ${space[20]}px;
  background: ${colors.error.bg};
  border: ${strokeWeight[1]}px solid ${colors.error.border};
  border-radius: ${radius.md}px;
  ${typography.bodyMd};
  > strong {
    font-weight: ${fontWeight.semibold};
  }
`;
const Description = styled.span`
  flex: 1;
  min-width: 0;
  color: ${colors.text.secondary};
`;
const Actions = styled.div`
  display: flex;
  gap: ${space[12]}px;
  align-items: center;
  margin-left: auto;
`;
