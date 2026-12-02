import { useRef } from "react";
import styled from "@emotion/styled";
import { useRobotControl } from "@/domains/Robot/hooks/useRobotControl";
import type { MovementCommand } from "@/domains/Robot/remotes/robotCommandSocket";

type Control = {
  id: string;
  label: string;
  command?: MovementCommand;
};

const controls: Control[] = [
  { id: "forward-left", label: "전진 좌회전", command: "forward_left" },
  { id: "forward", label: "전진", command: "forward" },
  { id: "forward-right", label: "전진 우회전", command: "forward_right" },
  { id: "empty-left", label: "-" },
  { id: "stop", label: "정지" },
  { id: "empty-right", label: "-" },
  { id: "backward-left", label: "후진 좌회전", command: "backward_left" },
  { id: "backward", label: "후진", command: "backward" },
  { id: "backward-right", label: "후진 우회전", command: "backward_right" },
];

type HeldInput = {
  command: MovementCommand;
  pointerId: number;
};

interface Props {
  acquireControl: boolean;
  locked: boolean;
}

export function RemoteControl({ acquireControl, locked }: Props) {
  const { connectionStatus, activeCommand, start, stop } = useRobotControl(acquireControl);
  const heldInput = useRef<HeldInput | null>(null);
  const activeLabel = controls.find(
    (control) => control.command === activeCommand,
  )?.label;

  function release(command: MovementCommand, pointerId?: number) {
    if (heldInput.current?.command !== command) {
      return;
    }
    if (pointerId !== undefined && heldInput.current.pointerId !== pointerId) {
      return;
    }
    heldInput.current = null;
    stop();
  }

  return (
    <>
      <StatusText role="status">
        {connectionStatus === "unauthorized"
          ? "로그인이 필요합니다"
          : activeCommand
            ? `${activeLabel} 명령 전송 중`
            : "명령 전송 중지"}
      </StatusText>
      <Grid role="group" aria-label="로봇 원격 조작">
        {controls.map(({ id, label, command }) => (
          <ControlButton
            key={id}
            type="button"
            disabled={
              locked ||
              (id !== "stop" && (!command || connectionStatus !== "connected"))
            }
            onPointerDown={(event) => {
              if (!command || !event.isPrimary || event.button !== 0) {
                return;
              }
              event.currentTarget.setPointerCapture(event.pointerId);
              heldInput.current = { command, pointerId: event.pointerId };
              start(command);
            }}
            onPointerMove={(event) => {
              if (
                command &&
                event.pointerType === "mouse" &&
                (event.buttons & 1) === 0
              ) {
                release(command, event.pointerId);
              }
            }}
            onPointerUp={(event) =>
              command && release(command, event.pointerId)
            }
            onPointerCancel={(event) =>
              command && release(command, event.pointerId)
            }
            onLostPointerCapture={(event) =>
              command && release(command, event.pointerId)
            }
            onBlur={() => command && release(command)}
            onContextMenu={(event) => command && event.preventDefault()}
            onClick={
              id === "stop"
                ? () => {
                    heldInput.current = null;
                    stop();
                  }
                : undefined
            }
            aria-pressed={command ? activeCommand === command : undefined}
            $isStop={id === "stop"}
          >
            <span>{label}</span>
          </ControlButton>
        ))}
      </Grid>
    </>
  );
}

const StatusText = styled.p`
  margin: 0 0 16px;
  font-size: 14px;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
`;

const ControlButton = styled.button<{ $isStop: boolean }>`
  aspect-ratio: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 6px;
  border: 1px solid #aeb7c2;
  border-radius: 3px;
  background: ${({ $isStop }) => ($isStop ? "#e0e4e9" : "#fff")};
  color: #242f3c;
  font-size: clamp(10px, 3vw, 13px);
  font-weight: 600;
  cursor: pointer;
  touch-action: none;
  user-select: none;

  &[aria-pressed="true"] {
    background: #dbe7ff;
    border-color: #4265b0;
  }

  &:disabled {
    border-color: #d7dde4;
    background: #eceff2;
    color: #a1aab5;
    cursor: not-allowed;
  }

  &:hover:enabled {
    background: ${({ $isStop }) => ($isStop ? "#d2d8df" : "#f0f3f6")};
  }

  &:active:enabled {
    transform: translateY(1px);
  }

  &:focus-visible {
    outline: 2px solid #4265b0;
    outline-offset: 3px;
  }
`;
