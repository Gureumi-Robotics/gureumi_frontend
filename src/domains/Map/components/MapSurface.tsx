import styled from '@emotion/styled';
import { colors, radius, strokeWeight } from '@/styles/tokens';

export const MAP_CANVAS_HEIGHT = 436;
const GRID_SIZE = 40;

export const MapSurface = styled.div`
  position: relative;
  display: flex;
  width: 100%;
  height: ${MAP_CANVAS_HEIGHT}px;
  flex-shrink: 0;
  overflow: hidden;
  background-color: ${colors.bg.page};
  background-image:
    linear-gradient(
      to right,
      ${colors.border} ${strokeWeight[1]}px,
      transparent ${strokeWeight[1]}px
    ),
    linear-gradient(
      to bottom,
      ${colors.border} ${strokeWeight[1]}px,
      transparent ${strokeWeight[1]}px
    );
  background-size: ${GRID_SIZE}px ${GRID_SIZE}px;
  background-position: center;
  border-radius: ${radius.md}px;
`;
