import styled from '@emotion/styled';
import { useQuery } from '@tanstack/react-query';
import { AlertBanner } from '@/components/AlertBanner/AlertBanner';
import { mapQuery } from '@/domains/Map/hooks/mapQuery';
import { getMapErrorMessage } from '@/domains/Map/remotes/mapRequest';
import { colors, radius, space, strokeWeight, typography } from '@/styles/tokens';

const TEMP_MAP_MIN_HEIGHT = 240;
const TEMP_MAP_VIEWPORT_HEIGHT = 50;
const TEMP_MAP_HEIGHT_OFFSET = 80;

export function MapPreview({ mapId = 'room' }: { mapId?: string }) {
  const query = useQuery(mapQuery.detail(mapId));

  let content;
  if (query.data) {
    const { metadata, imageSrc } = query.data;
    content = (
      <MapImage
        viewBox={`0 0 ${metadata.height} ${metadata.width}`}
        role="img"
        aria-label={`${metadata.map_id} 지도`}
      >
        <image
          href={imageSrc}
          width={metadata.width}
          height={metadata.height}
          transform={`translate(${metadata.height} 0) rotate(90)`}
        />
      </MapImage>
    );
  } else if (query.isPending) {
    content = <Message role="status">지도를 불러오는 중입니다.</Message>;
  } else {
    content = <Message role="alert">{getMapErrorMessage(query.error)}</Message>;
  }

  return (
    <Root aria-label="실내 지도" aria-busy={query.isFetching}>
      <Content>{content}</Content>
      {query.data && query.isError && (
        <AlertBanner
          tone="warning"
          title={getMapErrorMessage(query.error)}
          description="이전 지도를 표시합니다."
        />
      )}
    </Root>
  );
}

const Root = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${space[16]}px;
  min-width: 0;
  min-height: ${TEMP_MAP_MIN_HEIGHT}px;
  height: calc(${TEMP_MAP_VIEWPORT_HEIGHT}vh - ${TEMP_MAP_HEIGHT_OFFSET}px);
  overflow: hidden;
  padding: ${space[24]}px;
  border: ${strokeWeight[1]}px solid ${colors.border};
  border-radius: ${radius.lg}px;
  background: ${colors.bg.surface};
`;

const Content = styled.div`
  flex: 1;
  min-height: 0;
  display: grid;
  place-items: center;
`;

const MapImage = styled.svg`
  display: block;
  width: 100%;
  height: 100%;
  min-height: 0;
  image-rendering: pixelated;
`;

const Message = styled.p`
  margin: 0;
  ${typography.bodyMd};
  color: ${colors.text.secondary};
  text-align: center;
`;
