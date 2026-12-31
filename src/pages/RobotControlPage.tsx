import { useEffect } from 'react';
import styled from '@emotion/styled';
import { useQueryClient, useSuspenseQuery } from '@tanstack/react-query';
import { authKeys, authQuery } from '@/domains/Auth/hooks/authQuery';
import { MapPreview } from '@/domains/Map/components/MapPreview';
import { ModeSwitchButton } from '@/domains/Robot/components/ModeSwitchButton';
import { RemoteControl } from '@/domains/Robot/components/RemoteControl';
import { RobotStatusText } from '@/domains/Robot/components/RobotStatusText';
import { useRobotControl } from '@/domains/Robot/hooks/useRobotControl';
import { getControlOwner } from '@/domains/Robot/remotes/robotState';
import type { ConnectionStatus } from '@/domains/Robot/remotes/robotStatusSocket';
import { useRobotStatusStore } from '@/domains/Robot/stores/robotStatusStore';
import { colors, radius, space, strokeWeight } from '@/styles/tokens';

const MAP_PANEL_MAX_WIDTH = 1156;
const CONTROL_PANEL_MIN_WIDTH = 400;

const connectionLabels: Record<ConnectionStatus, string> = {
  connecting: '연결 중',
  connected: '연결됨',
  reconnecting: '연결 끊김 - 3초 간격으로 재연결 시도 중',
  unauthorized: '로봇 조회 권한이 없습니다',
};

export function RobotControlPage() {
  const connectionStatus = useRobotStatusStore((state) => state.connectionStatus);
  const jetsonStatus = useRobotStatusStore((state) => state.jetsonStatus);
  const robotState = useRobotStatusStore((state) => state.robotState);
  const holdingControl = useRobotStatusStore((state) => state.holdingControl);
  const { data: user } = useSuspenseQuery(authQuery.me());
  const username = user?.username;

  const serverOwner = robotState && getControlOwner(robotState.controlHolder, username);
  const control = useRobotControl(serverOwner !== null && serverOwner !== 'other');
  const controlUnauthorized = control.connectionStatus === 'unauthorized';
  const queryClient = useQueryClient();

  // 조작 소켓 1008도 세션 만료일 수 있어 로그인 정보 재확인
  useEffect(() => {
    if (controlUnauthorized) queryClient.invalidateQueries({ queryKey: authKeys.me });
  }, [controlUnauthorized, queryClient]);

  let signalText = '상태 확인 불가';
  if (connectionStatus === 'connected') {
    signalText = jetsonStatus === null ? '확인 중' : jetsonStatus === 1 ? '수신' : '미수신';
  }

  return (
    <Layout>
      <MapPreview />
      <Panel>
        <div role="status">
          <StatusText>서버 연결: {connectionLabels[connectionStatus]}</StatusText>
          <StatusText>Jetson 신호: {signalText}</StatusText>
          <RobotStatusText
            state={robotState}
            controlOwner={holdingControl ? 'me' : serverOwner}
            stale={connectionStatus === 'reconnecting'}
          />
        </div>
        <ModeSwitchButton
          mode={robotState?.mode ?? null}
          disabled={!holdingControl || control.connectionStatus !== 'connected'}
          onSwitch={control.sendMode}
        />
        <RemoteControl control={control} locked={!holdingControl} />
      </Panel>
    </Layout>
  );
}

const Layout = styled.div`
  display: grid;
  grid-template-columns: minmax(0, ${MAP_PANEL_MAX_WIDTH}px) minmax(
      ${CONTROL_PANEL_MIN_WIDTH}px,
      1fr
    );
  gap: ${space[24]}px;
  align-items: start;
`;

const Panel = styled.div`
  padding: ${space[24]}px;
  border: ${strokeWeight[1]}px solid ${colors.border};
  border-radius: ${radius.lg}px;
  background: ${colors.bg.surface};
`;

const StatusText = styled.p`
  margin: ${space[16]}px 0;
  line-height: 1.6;
`;
