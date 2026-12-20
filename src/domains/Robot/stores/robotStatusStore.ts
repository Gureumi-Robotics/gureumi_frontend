import { create } from 'zustand';
import { ROBOT_SOCKET_BASE_URL } from '@/domains/Robot/constants/socket';
import { isHoldingControl, type RobotState } from '@/domains/Robot/remotes/robotState';
import {
  connectRobotStatusSocket,
  type ConnectionStatus,
  type JetsonStatus,
} from '@/domains/Robot/remotes/robotStatusSocket';

interface RobotStatusState {
  connectionStatus: ConnectionStatus;
  jetsonStatus: JetsonStatus | null;
  robotState: RobotState | null;
  holdingControl: boolean;
}

interface RobotStatusStore extends RobotStatusState {
  connect: (username: string | undefined) => () => void;
}

const initialState: RobotStatusState = {
  connectionStatus: 'connecting',
  jetsonStatus: null,
  robotState: null,
  holdingControl: false,
};

export const useRobotStatusStore = create<RobotStatusStore>((set) => ({
  ...initialState,
  connect: (username) => {
    const disconnect = connectRobotStatusSocket(
      `${ROBOT_SOCKET_BASE_URL}/ws/robot-status`,
      (jetsonStatus) => set({ jetsonStatus }),
      (connectionStatus) =>
        set(
          connectionStatus === 'connected'
            ? { connectionStatus }
            : { connectionStatus, jetsonStatus: null },
        ),
      (robotState) =>
        set((prev) => ({
          robotState,
          holdingControl: isHoldingControl(prev.holdingControl, robotState.controlHolder, username),
        })),
    );

    return () => {
      disconnect();
      set(initialState);
    };
  },
}));
