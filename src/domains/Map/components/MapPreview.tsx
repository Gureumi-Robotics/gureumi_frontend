import { useId } from 'react';
import styled from '@emotion/styled';
import { useQuery } from '@tanstack/react-query';
import { AlertBanner } from '@/components/AlertBanner/AlertBanner';
import { mapQuery } from '@/domains/Map/hooks/mapQuery';
import { getMapErrorMessage } from '@/domains/Map/remotes/mapRequest';
import { MapCanvas } from '@/domains/Map/components/MapCanvas';
import { MAP_CANVAS_HEIGHT, MapSurface } from '@/domains/Map/components/MapSurface';
import { mapWarningMessages } from '@/domains/Map/remotes/mapMetadata';
import { colors, radius, space, typography } from '@/styles/tokens';

const HEADER_MIN_HEIGHT = 44;

export function MapPreview({ mapId = 'room' }: { mapId?: string }) {
  const query = useQuery(mapQuery.detail(mapId));
  const titleId = useId();

  let content;
  if (query.data) {
    const { metadata, imageSrc, imageFormat } = query.data;
    content = (
      <MapSurface>
        <MapCanvas metadata={metadata} imageSrc={imageSrc} imageFormat={imageFormat} />
      </MapSurface>
    );
  } else if (query.isPending) {
    content = <Message role="status">지도를 불러오는 중입니다.</Message>;
  } else {
    content = <Message role="alert">{getMapErrorMessage(query.error)}</Message>;
  }

  return (
    <Root aria-labelledby={titleId} aria-busy={query.isFetching}>
      <Header>
        <h2 id={titleId}>실시간 관제 맵</h2>
      </Header>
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
  width: 100%;
  min-width: 0;
  padding: ${space[24]}px;
  border-radius: ${radius.lg}px;
  background: ${colors.bg.surface};
`;

const Header = styled.div`
  display: flex;
  align-items: center;
  min-height: ${HEADER_MIN_HEIGHT}px;
  h2 {
    margin: 0;
    ${typography.headingSm};
  }
`;

const Content = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-height: ${MAP_CANVAS_HEIGHT}px;
`;

const Message = styled.p`
  margin: 0;
  ${typography.bodyMd};
  color: ${colors.text.secondary};
  text-align: center;
`;
