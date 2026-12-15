export type RobotMode = 'manual' | 'switching' | 'auto';

export interface RobotState {
  mode: RobotMode;
  controlHolder: string | null;
}

export type ControlOwner = 'me' | 'other' | 'none';

const ROBOT_MODES: readonly string[] = ['manual', 'switching', 'auto'];

export function parseRobotState(data: unknown): RobotState | null {
  if (typeof data !== 'object' || data === null) return null;
  const { mode, control_holder } = data as Record<string, unknown>;

  if (typeof mode !== 'string' || !ROBOT_MODES.includes(mode)) return null;
  if (control_holder !== null && typeof control_holder !== 'string') return null;

  return { mode: mode as RobotMode, controlHolder: control_holder };
}

export function getControlOwner(
  controlHolder: string | null,
  myUsername: string | undefined,
): ControlOwner {
  if (controlHolder === null) return 'none';
  return controlHolder === myUsername ? 'me' : 'other';
}

export function isHoldingControl(
  wasHolding: boolean,
  controlHolder: string | null,
  myUsername: string | undefined,
): boolean {
  const owner = getControlOwner(controlHolder, myUsername);
  // 서버가 잠깐 null을 보낼 때 조작 화면이 잠겼다 풀리지 않도록 이전 상태 유지
  if (owner === 'none') return wasHolding;
  return owner === 'me';
}
