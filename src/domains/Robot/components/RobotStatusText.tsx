import styled from '@emotion/styled';
import type { ControlOwner, RobotMode, RobotState } from '@/domains/Robot/remotes/robotState';

const modeLabels: Record<RobotMode, string> = {
  manual: '수동 조작',
  switching: '모드 전환 중',
  auto: '자율주행',
};

interface Props {
  state: RobotState | null;
  controlOwner: ControlOwner | null;
  stale: boolean;
}

export function RobotStatusText({ state, controlOwner, stale }: Props) {
  let controlText = '확인 중';
  if (controlOwner === 'me') controlText = '내가 조작 중';
  else if (controlOwner === 'other') controlText = `${state?.controlHolder}님이 조작 중`;
  else if (controlOwner === 'none') controlText = '조작자 없음';

  return (
    <>
      <Text $stale={stale}>동작 모드: {state ? modeLabels[state.mode] : '확인 중'}</Text>
      <Text $stale={stale}>조작 권한: {controlText}</Text>
    </>
  );
}

const Text = styled.p<{ $stale: boolean }>`
  margin: 16px 0;
  line-height: 1.6;
  opacity: ${({ $stale }) => ($stale ? 0.65 : 1)};
`;
