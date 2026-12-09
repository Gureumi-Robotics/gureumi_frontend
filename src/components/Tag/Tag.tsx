import type { HTMLAttributes } from 'react';
import styled from '@emotion/styled';
import {
  fontWeight,
  radius,
  space,
  strokeWeight,
  tones,
  typography,
  type Tone,
} from '@/styles/tokens';

export interface TagProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: Tone;
}

export function Tag({ tone = 'default', ...props }: TagProps) {
  return <Root data-tone={tone} {...props} />;
}

const Root = styled.span`
  display: inline-flex;
  align-items: center;
  gap: ${space[4]}px;
  padding: ${space[4]}px ${space[8]}px;
  border: ${strokeWeight[1]}px solid;
  border-radius: ${radius.sm}px;
  white-space: nowrap;
  ${typography.caption};
  font-weight: ${fontWeight.medium};
  ${Object.entries(tones)
    .map(
      ([tone, value]) =>
        `&[data-tone="${tone}"] { color: ${value.fg}; background: ${value.bg}; border-color: ${value.border}; }`,
    )
    .join('\n')}
  &[data-tone='pending'] {
    border-style: dashed;
  }
`;
