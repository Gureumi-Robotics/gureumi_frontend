import styled from '@emotion/styled';
import { Button } from '@/components/Button/Button';
import { colors, radius, space, strokeWeight, typography } from '@/styles/tokens';

export const STATE_MESSAGE_HEIGHT = 320;

interface Props {
  title: string;
  description: string;
  action: string;
  onAction: () => void;
}

export function LogStateMessage({ title, description, action, onAction }: Props) {
  return (
    <Root role="status">
      <strong>{title}</strong>
      <p>{description}</p>
      <Button variant="primary" onClick={onAction}>
        {action}
      </Button>
    </Root>
  );
}

const Root = styled.div`
  align-self: stretch;
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: ${space[12]}px;
  min-height: ${STATE_MESSAGE_HEIGHT}px;
  border: ${strokeWeight[1]}px solid ${colors.border};
  border-radius: ${radius.lg}px;
  strong {
    ${typography.title};
    color: ${colors.text.primary};
  }
  p {
    margin: 0;
    ${typography.bodyMd};
    color: ${colors.text.secondary};
  }
`;
