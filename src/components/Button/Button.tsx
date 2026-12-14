import type { ButtonHTMLAttributes, MouseEvent } from 'react';
import { keyframes } from '@emotion/react';
import styled from '@emotion/styled';
import { Icon, type IconName } from '@/components/Icon/Icon';
import {
  colors,
  controlHeight,
  focusRing,
  fontWeight,
  iconSize,
  radius,
  space,
  strokeWeight,
  typography,
} from '@/styles/tokens';

export type ButtonVariant = 'primary' | 'default' | 'link';
export type ButtonSize = 'large' | 'middle' | 'small';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  icon?: IconName;
}

export function Button({
  variant = 'default',
  size = 'middle',
  loading = false,
  icon,
  type = 'button',
  onClick,
  children,
  ...props
}: ButtonProps) {
  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (loading) return event.preventDefault();
    onClick?.(event);
  };
  return (
    <Root
      type={type}
      data-variant={variant}
      data-size={size}
      data-loading={loading || undefined}
      aria-busy={loading || undefined}
      onClick={handleClick}
      {...props}
    >
      {loading ? (
        <Spinner aria-hidden data-variant={variant} />
      ) : (
        icon && <Icon name={icon} size={iconSize.sm} />
      )}
      {children}
    </Root>
  );
}

const spin = keyframes`to { transform: rotate(360deg); }`;

const Spinner = styled.span`
  width: ${iconSize.sm}px;
  height: ${iconSize.sm}px;
  flex-shrink: 0;
  border: 1.2px solid currentColor;
  border-top-color: transparent;
  border-radius: 50%;
  animation: ${spin} 1s linear infinite;

  &[data-variant='default'] {
    color: ${colors.brand.primary};
  }
`;

const Root = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${space[6]}px;
  min-width: 80px;
  padding: 0 ${space[16]}px;
  border: ${strokeWeight[1]}px solid transparent;
  border-radius: ${radius.md}px;
  ${typography.bodyMd};
  font-weight: ${fontWeight.medium};
  white-space: nowrap;
  cursor: pointer;

  &:focus-visible {
    ${focusRing};
  }

  &[data-size='large'] {
    height: ${controlHeight.lg}px;
    ${typography.bodyLg};
    font-weight: ${fontWeight.medium};
  }
  &[data-size='middle'] {
    height: ${controlHeight.md}px;
  }
  &[data-size='small'] {
    height: ${controlHeight.sm}px;
  }

  &[data-variant='primary'] {
    background: ${colors.brand.primary};
    color: ${colors.bg.surface};
  }
  &[data-variant='primary']:hover:not(:disabled) {
    background: ${colors.brand.hover};
  }

  &[data-variant='default'] {
    background: ${colors.bg.surface};
    border-color: ${colors.border};
    color: ${colors.text.primary};
  }
  &[data-variant='default']:hover:not(:disabled) {
    background: ${colors.bg.page};
  }

  &[data-variant='link'] {
    min-width: 0;
    padding: 0;
    background: transparent;
    color: ${colors.brand.primary};
  }

  &:disabled {
    cursor: not-allowed;
    color: ${colors.text.disabled};
  }
  &[data-variant='primary']:disabled,
  &[data-variant='default']:disabled {
    background: ${colors.bg.page};
    border-color: ${colors.border};
  }

  &[data-loading] {
    cursor: default;
  }
`;
