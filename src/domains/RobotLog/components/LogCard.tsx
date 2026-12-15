import styled from '@emotion/styled';
import { colors, radius, space } from '@/styles/tokens';

export const LogCard = styled.section`
  display: flex;
  flex-direction: column;
  padding: ${space[24]}px;
  border-radius: ${radius.lg}px;
  background: ${colors.bg.surface};
`;
