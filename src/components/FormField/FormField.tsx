import type { ReactNode } from 'react';
import styled from '@emotion/styled';
import { colors, fontWeight, space, typography } from '@/styles/tokens';

interface Props {
  label: string;
  children: ReactNode;
  className?: string;
}

export function FormField({ label, children, className }: Props) {
  return (
    <Root className={className}>
      <Label>{label}</Label>
      {children}
    </Root>
  );
}

const Root = styled.label`
  display: flex;
  flex-direction: column;
  gap: ${space[8]}px;
`;
const Label = styled.span`
  ${typography.caption};
  font-weight: ${fontWeight.medium};
  color: ${colors.text.secondary};
`;
