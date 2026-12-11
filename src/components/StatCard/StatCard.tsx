import type { HTMLAttributes, ReactNode } from 'react';
import styled from '@emotion/styled';
import { colors, fontWeight, radius, space, tones, typography, type Tone } from '@/styles/tokens';

const DESCRIPTION_LINE_HEIGHT = 18;

type StatCardTone = Extract<Tone, 'default' | 'success' | 'warning' | 'error'>;

const statCardTones = {
  default: { fg: colors.text.primary },
  success: tones.success,
  warning: tones.warning,
  error: tones.error,
} as const satisfies Record<StatCardTone, { fg: string }>;

interface Props extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  title: ReactNode;
  value: ReactNode;
  unit?: ReactNode;
  description?: ReactNode;
  tone?: StatCardTone;
}

export function StatCard({ title, value, unit, description, tone = 'default', ...props }: Props) {
  return (
    <Root {...props}>
      <Label>{title}</Label>
      <Value data-tone={tone}>
        <strong>{value}</strong>
        {unit != null && <span>{unit}</span>}
      </Value>
      {description != null && <Description>{description}</Description>}
    </Root>
  );
}

const Root = styled.article`
  width: 312px;
  max-width: 100%;
  min-height: 120px;
  padding: ${space[20]}px ${space[24]}px;
  border-radius: ${radius.lg}px;
  background: ${colors.bg.surface};
  display: flex;
  flex-direction: column;
  gap: ${space[4]}px;
`;
const Label = styled.div`
  ${typography.bodyMd};
  font-weight: ${fontWeight.medium};
  color: ${colors.text.secondary};
`;
const Value = styled.div`
  display: flex;
  gap: ${space[4]}px;
  align-items: baseline;
  strong {
    font-size: 32px;
    line-height: 40px;
    font-weight: ${fontWeight.semibold};
  }
  ${Object.entries(statCardTones)
    .map(([tone, value]) => `&[data-tone="${tone}"] strong { color: ${value.fg}; }`)
    .join('\n')}
  span {
    ${typography.bodyLg};
    font-weight: ${fontWeight.medium};
    color: ${colors.text.secondary};
  }
`;
const Description = styled.div`
  ${typography.caption};
  line-height: ${DESCRIPTION_LINE_HEIGHT}px;
  color: ${colors.text.secondary};
`;
