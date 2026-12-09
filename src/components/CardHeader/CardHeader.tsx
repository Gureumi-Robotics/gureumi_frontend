import type { HTMLAttributes, ReactNode } from 'react';
import styled from '@emotion/styled';
import { Button } from '@/components/Button/Button';
import { colors, space, typography } from '@/styles/tokens';

export interface CardHeaderProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  title: ReactNode;
  tag?: ReactNode;
  meta?: ReactNode;
  link?: { label?: string; onClick: () => void };
}

export function CardHeader({ title, tag, meta, link, ...props }: CardHeaderProps) {
  return (
    <Root {...props}>
      <TitleWrap>
        <Title>{title}</Title>
        {tag}
        {meta}
      </TitleWrap>
      {link && (
        <Button variant="link" size="small" onClick={link.onClick}>
          {link.label ?? '전체 보기'}
        </Button>
      )}
    </Root>
  );
}

const Root = styled.header`
  display: flex;
  align-items: center;
  gap: ${space[8]}px;
  min-height: 32px;
`;
const TitleWrap = styled.div`
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: ${space[8]}px;
`;
const Title = styled.h2`
  margin: 0;
  ${typography.headingSm};
  color: ${colors.text.primary};
`;
