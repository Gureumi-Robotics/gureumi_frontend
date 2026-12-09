import styled from '@emotion/styled';
import { colors, fontWeight, radius, space, typography } from '@/styles/tokens';

export const Badge = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0 ${space[8]}px;
  min-width: 24px;
  height: 20px;
  border-radius: ${radius.lg}px;
  background: ${colors.error.fg};
  color: ${colors.bg.surface};
  ${typography.caption};
  font-weight: ${fontWeight.semibold};
`;
