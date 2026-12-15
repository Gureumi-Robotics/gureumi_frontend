import styled from '@emotion/styled';
import type { LogDetail } from '@/domains/RobotLog/remotes/robotLogs';
import { colors, space, typography } from '@/styles/tokens';

// 항목이 10개를 넘으면 줄을 늘려 2열을 유지한다
const MIN_GRID_ROWS = 5;
const GRID_COLUMN_GAP = 64;
const GRID_LABEL_WIDTH = 96;
const STACK_ROW_HEIGHT = 28;

interface Props {
  details: LogDetail[];
  layout: 'grid' | 'stack';
}

export function LogDetailList({ details, layout }: Props) {
  const rows = Math.max(MIN_GRID_ROWS, Math.ceil(details.length / 2));
  return (
    <Root
      data-layout={layout}
      style={layout === 'grid' ? { gridTemplateRows: `repeat(${rows}, auto)` } : undefined}
    >
      {details.map((detail) => (
        <div key={detail.label}>
          <dt>{detail.label}</dt>
          <dd data-danger={detail.danger || undefined}>{detail.value}</dd>
        </div>
      ))}
    </Root>
  );
}

const Root = styled.dl`
  margin: 0;
  ${typography.bodyMd};
  color: ${colors.text.primary};
  > div {
    display: flex;
    gap: ${space[16]}px;
  }
  dt {
    flex-shrink: 0;
    color: ${colors.text.secondary};
  }
  dd {
    margin: 0;
    min-width: 0;
  }
  dd[data-danger] {
    color: ${colors.error.fg};
  }

  &[data-layout='grid'] {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    grid-auto-flow: column;
    gap: ${space[12]}px ${GRID_COLUMN_GAP}px;
    > div {
      padding: ${space[2]}px 0;
    }
    dt {
      width: ${GRID_LABEL_WIDTH}px;
    }
  }

  &[data-layout='stack'] {
    display: flex;
    flex-direction: column;
    gap: ${space[8]}px;
    > div {
      align-items: center;
      justify-content: space-between;
      min-height: ${STACK_ROW_HEIGHT}px;
    }
    dd {
      text-align: right;
    }
  }
`;
