import { lazy, Suspense, useId, useState } from 'react';
import styled from '@emotion/styled';
import { useQuery } from '@tanstack/react-query';
import { AlertBanner } from '@/components/AlertBanner/AlertBanner';
import { Segmented } from '@/components/Segmented/Segmented';
import { mapQuery } from '@/domains/Map/hooks/mapQuery';
import { getMapErrorMessage } from '@/domains/Map/remotes/mapRequest';
import { MapCanvas } from '@/domains/Map/components/MapCanvas';
import { MapSceneBoundary } from '@/domains/Map/components/MapSceneBoundary';
import { MAP_CANVAS_HEIGHT, MapSurface } from '@/domains/Map/components/MapSurface';
import { mapWarningMessages } from '@/domains/Map/remotes/mapMetadata';
import { hasMapModel } from '@/domains/Map/utils/mapModel';
import { colors, radius, space, typography } from '@/styles/tokens';

const HEADER_MIN_HEIGHT = 44;

const MapScene3D = lazy(() => import('@/domains/Map/components/MapScene3D'));

type ViewMode = '2d' | '3d';
const viewModes = [
  { value: '2d', label: '2D' },
  { value: '3d', label: '3D' },
] as const;

export function MapPreview({ mapId = 'room' }: { mapId?: string }) {
  const query = useQuery(mapQuery.detail(mapId));
  const titleId = useId();
  const [viewMode, setViewMode] = useState<ViewMode>('2d');
  const [scene3dFailed, setScene3dFailed] = useState(false);
  const svgText = query.data?.svgText;
  const canShow3d = hasMapModel(svgText);
  const isScene3d = canShow3d && viewMode === '3d';

  let content;
  if (query.data) {
    const { metadata, imageSrc, imageFormat } = query.data;
    content = (
      <MapSurface>
        {isScene3d ? (
          <MapSceneBoundary
            onError={() => {
              setViewMode('2d');
              setScene3dFailed(true);
            }}
          >
            <Suspense fallback={<Message role="status">3D 지도를 준비하는 중입니다.</Message>}>
              <MapScene3D metadata={metadata} svgText={svgText} />
            </Suspense>
          </MapSceneBoundary>
        ) : (
          <MapCanvas metadata={metadata} imageSrc={imageSrc} imageFormat={imageFormat} />
        )}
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
        {canShow3d && (
          <Segmented
            label="지도 보기 방식"
            value={viewMode}
            options={viewModes}
            onChange={(mode) => {
              setViewMode(mode);
              setScene3dFailed(false);
            }}
          />
        )}
      </Header>
      <Content>{content}</Content>
      {query.data?.warnings.map((code) => (
        <AlertBanner
          key={code}
          tone={code === 'SVG_MISSING' ? 'info' : 'warning'}
          title={mapWarningMessages[code]}
        />
      ))}
      {scene3dFailed && (
        <AlertBanner tone="warning" title="3D 지도를 표시하지 못해 2D 지도를 표시합니다." />
      )}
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
  justify-content: space-between;
  gap: ${space[16]}px;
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
  margin: auto;
  ${typography.bodyMd};
  color: ${colors.text.secondary};
  text-align: center;
`;
