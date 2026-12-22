import styled from '@emotion/styled';
import type { MapResult } from '@/domains/Map/remotes/mapRequest';
import { colors, radius, space, strokeWeight } from '@/styles/tokens';

export const MAP_CANVAS_HEIGHT = 436;
const GRID_SIZE = 40;

type Props = Pick<MapResult, 'metadata' | 'imageSrc' | 'imageFormat'>;

export function MapCanvas({ metadata, imageSrc, imageFormat }: Props) {
  const display = metadata.display;

  return (
    <Canvas
      viewBox={`0 0 ${display.width} ${display.height}`}
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label={`${metadata.map_id} ${imageFormat === 'svg' ? 'SVG' : '원본'} 지도`}
    >
      <g transform={`matrix(${display.matrix.join(' ')})`}>
        <image
          href={imageSrc}
          width={metadata.width}
          height={metadata.height}
          style={imageFormat === 'png' ? { imageRendering: 'pixelated' } : undefined}
        />
      </g>
    </Canvas>
  );
}

const Canvas = styled.svg`
  display: block;
  width: 100%;
  height: ${MAP_CANVAS_HEIGHT}px;
  flex-shrink: 0;
  margin-inline: auto;
  padding: ${space[24]}px;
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
