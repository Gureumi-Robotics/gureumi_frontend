import type { HTMLAttributes, ReactNode } from 'react';
import styled from '@emotion/styled';
import { colors, fontWeight, radius, space, typography } from '@/styles/tokens';

const DESCRIPTION_LINE_HEIGHT = 18;

interface Props extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  title: ReactNode;
  value: ReactNode;
  unit?: ReactNode;
  description?: ReactNode;
}

export function StatCard({ title, value, unit, description, ...props }: Props) {
  return (
    <Root {...props}>
      <Label>{title}</Label>
      <Value>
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
