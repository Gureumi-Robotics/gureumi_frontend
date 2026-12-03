export type CommandConnectionStatus =
  | 'connecting'
  | 'connected'
  | 'reconnecting'
  | 'unauthorized';
export type MovementCommand =
  | 'forward'
  | 'forward_left'
  | 'forward_right'
  | 'backward'
  | 'backward_left'
  | 'backward_right';
export type MotorCommand = {
  type: 'motor_command';
  command: MovementCommand | 'stop';
};
export type SwitchableMode = 'manual' | 'auto';
const STOP_COMMAND: MotorCommand = {
  type: 'motor_command',
  command: 'stop',
};
const COMMAND_INTERVAL_MS = 100;
const RECONNECT_DELAY_MS = 3000;
const POLICY_VIOLATION = 1008;

export function connectRobotCommandSocket(
  url: string,
  onConnectionChange: (status: CommandConnectionStatus) => void,
  onMovingChange: (command: MovementCommand | null) => void,
) {
  let socket: WebSocket | null = null;
  let commandTimer: ReturnType<typeof setInterval> | null = null;
  let reconnectTimer: ReturnType<typeof setTimeout> | null = null;
  let disposed = false;

  function stopSending() {
    if (commandTimer !== null) {
      clearInterval(commandTimer);
      commandTimer = null;
    }
    onMovingChange(null);
  }

  function stop() {
    stopSending();
    if (disposed || socket?.readyState !== WebSocket.OPEN) {
      return;
    }

    try {
      socket.send(JSON.stringify(STOP_COMMAND));
    } catch {
      // 전송에 실패해도 이동 명령 반복 전송은 중단된 상태를 유지합니다.
    }
  }

  function sendMovement(command: MovementCommand): boolean {
    // 밀린 명령을 쌓지 않고 재조작을 기다립니다.
    if (socket?.readyState !== WebSocket.OPEN || socket.bufferedAmount > 0) {
      stopSending();
      return false;
    }
    try {
      socket.send(
        JSON.stringify({ type: 'motor_command', command } satisfies MotorCommand),
      );
      return true;
    } catch {
      stopSending();
      return false;
    }
  }

  function start(command: MovementCommand) {
    if (disposed) {
      return;
    }
    stopSending();
    if (!sendMovement(command)) {
      return;
    }
    commandTimer = setInterval(() => sendMovement(command), COMMAND_INTERVAL_MS);
    onMovingChange(command);
  }

  function connect() {
    if (disposed) {
      return;
    }
    const currentSocket = new WebSocket(url);
    socket = currentSocket;

    currentSocket.onopen = () => onConnectionChange('connected');
    currentSocket.onerror = stopSending;
    currentSocket.onclose = (event) => {
      stopSending();
      if (disposed) {
        return;
      }
      if (event.code === POLICY_VIOLATION) {
        onConnectionChange('unauthorized');
        return;
      }
      onConnectionChange('reconnecting');
      reconnectTimer = setTimeout(connect, RECONNECT_DELAY_MS);
    };
  }

  connect();

  return {
    start,
    stop,
    sendMode(mode: SwitchableMode) {
      if (socket?.readyState !== WebSocket.OPEN) {
        return;
      }
      socket.send(JSON.stringify({ type: 'mode_command', mode }));
    },
    disconnect() {
      disposed = true;
      stopSending();
      if (reconnectTimer !== null) {
        clearTimeout(reconnectTimer);
      }
      if (socket !== null) {
        socket.onopen = null;
        socket.onerror = null;
        socket.onclose = null;
        socket.close();
      }
    },
  };
}
