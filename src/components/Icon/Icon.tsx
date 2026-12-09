import type { CSSProperties } from 'react';
import { iconSize } from '@/styles/tokens';
import { iconAssets, type IconName } from './iconAssets';

export type { IconName };

interface Props {
  name: IconName;
  size?: number;
  color?: string;
  label?: string;
  className?: string;
  style?: CSSProperties;
}

export function Icon({ name, size = iconSize.md, color, label, className, style }: Props) {
  const Svg = iconAssets[name];
  return (
    <Svg
      width={size}
      height={size}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable={false}
      className={className}
      style={{ display: 'inline-block', flexShrink: 0, color, ...style }}
    />
  );
}
