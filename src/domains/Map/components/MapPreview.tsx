import styled from '@emotion/styled';
import { useQuery } from '@tanstack/react-query';
import { AlertBanner } from '@/components/AlertBanner/AlertBanner';
import { mapQuery } from '@/domains/Map/hooks/mapQuery';
import { getMapErrorMessage } from '@/domains/Map/remotes/mapRequest';
import { MapCanvas } from '@/domains/Map/components/MapCanvas';
import { mapWarningMessages } from '@/domains/Map/remotes/mapMetadata';
import { colors, radius, space, strokeWeight, typography } from '@/styles/tokens';

const TEMP_MAP_MIN_HEIGHT = 240;
const TEMP_MAP_VIEWPORT_HEIGHT = 50;
const TEMP_MAP_HEIGHT_OFFSET = 80;

export function MapPreview({ mapId = 'room' }: { mapId?: string }) {
  const query = useQuery(mapQuery.detail(mapId));

  let content;
  if (query.data) {
    const { metadata, imageSrc, imageFormat } = query.data;
    content = <MapCanvas metadata={metadata} imageSrc={imageSrc} imageFormat={imageFormat} />;
  } else if (query.isPending) {
    content = <Message role="status">지도를 불러오는 중입니다.</Message>;
  } else {
    content = <Message role="alert">{getMapErrorMessage(query.error)}</Message>;
  }

  return (
    <Root aria-label="실내 지도" aria-busy={query.isFetching}>
      <Content>{content}</Content>
      {query.data?.warnings.map((code) => (
        <AlertBanner
          key={code}
          tone={code === 'SVG_MISSING' ? 'info' : 'warning'}
          title={mapWarningMessages[code]}
        />
      ))}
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

const Message = styled.p`
  margin: 0;
  ${typography.bodyMd};
  color: ${colors.text.secondary};
  text-align: center;
`;
