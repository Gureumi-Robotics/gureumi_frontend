import { useEffect, useState } from 'react';
import styled from '@emotion/styled';
import { useSuspenseQuery } from '@tanstack/react-query';
import { authQuery } from '@/domains/Auth/hooks/authQuery';
import { ModeSwitchButton } from '@/domains/Robot/components/ModeSwitchButton';
import { RemoteControl } from '@/domains/Robot/components/RemoteControl';
import { RobotStatusText } from '@/domains/Robot/components/RobotStatusText';
import { useRobotControl } from '@/domains/Robot/hooks/useRobotControl';
import {
  getControlOwner,
  isHoldingControl,
  type RobotState,
} from '@/domains/Robot/remotes/robotState';
import {
  connectRobotStatusSocket,
  type ConnectionStatus,
  type JetsonStatus,
} from '@/domains/Robot/remotes/robotStatusSocket';

const connectionLabels: Record<ConnectionStatus, string> = {
  connecting: '연결 중',
  connected: '연결됨',
  reconnecting: '연결 끊김 - 3초 간격으로 재연결 시도 중',
};

export function RobotControlPage() {
  const [connectionStatus, setConnectionStatus] = useState<ConnectionStatus>('connecting');
  const [jetsonStatus, setJetsonStatus] = useState<JetsonStatus | null>(null);
  const [robotState, setRobotState] = useState<RobotState | null>(null);
  const [holdingControl, setHoldingControl] = useState(false);
  const { data: user } = useSuspenseQuery(authQuery.me());
  const username = user?.username;

  useEffect(
    () =>
      connectRobotStatusSocket(
        setJetsonStatus,
        (status) => {
          setConnectionStatus(status);
          if (status !== 'connected') setJetsonStatus(null);
        },
        (state) => {
          setRobotState(state);
          setHoldingControl((wasHolding) =>
            isHoldingControl(wasHolding, state.controlHolder, username),
          );
        },
      ),
    [username],
  );

  const serverOwner = robotState && getControlOwner(robotState.controlHolder, username);
  const control = useRobotControl(serverOwner !== null && serverOwner !== 'other');

  let signalText = '상태 확인 불가';
  if (connectionStatus === 'connected') {
    signalText = jetsonStatus === null ? '확인 중' : jetsonStatus === 1 ? '수신' : '미수신';
  }

  return (
    <Panel>
      <Title>호기 관제</Title>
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
  );
}

const Panel = styled.div`
  max-width: 400px;
  padding: 28px;
  border: 1px solid #e0e4e9;
  border-radius: 12px;
  background: white;
`;

const Title = styled.h1`
  margin: 0 0 24px;
  font-size: 22px;
`;

const StatusText = styled.p`
  margin: 16px 0;
  line-height: 1.6;
`;
