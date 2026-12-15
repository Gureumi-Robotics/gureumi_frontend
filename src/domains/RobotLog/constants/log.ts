import type { LogSeverity } from '@/domains/RobotLog/remotes/robotLogs';
import type { Tone } from '@/styles/tokens';

export const LOG_ROW_HEIGHT = 56;

export const severities: Record<LogSeverity, { label: string; tone: Tone }> = {
  info: { label: '정보', tone: 'default' },
  warning: { label: '경고', tone: 'warning' },
  critical: { label: '심각', tone: 'error' },
  error: { label: '오류', tone: 'error' },
};

export const logTableColumns = [56, 100, 120, 100, null, 120, 140];
