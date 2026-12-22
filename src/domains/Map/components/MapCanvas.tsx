import styled from '@emotion/styled';
import type { MapResult } from '@/domains/Map/remotes/mapRequest';
import { colors, radius } from '@/styles/tokens';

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
  height: 100%;
  min-height: 0;
  background: ${colors.bg.page};
  border-radius: ${radius.md}px;
`;
