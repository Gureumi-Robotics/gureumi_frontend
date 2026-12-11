import type { HTMLAttributes, ReactNode } from 'react';
import styled from '@emotion/styled';
import { Button } from '@/components/Button/Button';
import { Icon } from '@/components/Icon/Icon';
import {
  colors,
  fontWeight,
  radius,
  space,
  strokeWeight,
  tones,
  typography,
} from '@/styles/tokens';

const bannerTones = {
  error: tones.error,
  warning: tones.warning,
  info: tones.processing,
  success: tones.success,
} as const;

interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  title: ReactNode;
  description?: ReactNode;
  tone?: keyof typeof bannerTones;
  actions?: ReactNode;
  onView?: () => void;
  onConfirm?: () => void;
}

export function AlertBanner({
  title,
  description,
  tone = 'error',
  actions,
  onView,
  onConfirm,
  role = tone === 'error' || tone === 'warning' ? 'alert' : 'status',
  ...props
}: Props) {
  return (
    <Root role={role} data-tone={tone} {...props}>
      <Icon name="alertError" color={bannerTones[tone].fg} />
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
  border: ${strokeWeight[1]}px solid;
  border-radius: ${radius.md}px;
  ${typography.bodyMd};
  ${Object.entries(bannerTones)
    .map(
      ([tone, value]) =>
        `&[data-tone="${tone}"] { background: ${value.bg}; border-color: ${value.border}; }`,
    )
    .join('\n')}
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
