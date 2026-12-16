import type { SelectHTMLAttributes } from 'react';
import styled from '@emotion/styled';
import { Icon } from '@/components/Icon/Icon';
import {
  colors,
  controlHeight,
  iconSize,
  radius,
  shadow,
  space,
  strokeWeight,
  typography,
} from '@/styles/tokens';

const CHEVRON_SIZE = { md: iconSize.md, sm: 12 } as const;
const CHEVRON_SPACE = {
  md: space[8] + CHEVRON_SIZE.md + space[12],
  sm: space[8] + CHEVRON_SIZE.sm + space[8],
} as const;
const MENU_MIN_WIDTH = 170;

export interface SelectOption<T extends string = string> {
  value: T;
  label: string;
}

export interface SelectProps<T extends string = string> extends Omit<
  SelectHTMLAttributes<HTMLSelectElement>,
  'onChange' | 'value' | 'multiple' | 'size'
> {
  options: SelectOption<T>[];
  value: T;
  onChange: (value: T) => void;
  size?: 'md' | 'sm';
}

export function Select<T extends string>({
  options,
  value,
  onChange,
  size = 'md',
  className,
  style,
  ...props
}: SelectProps<T>) {
  return (
    <Root className={className} style={style}>
      <Field
        value={value}
        data-size={size}
        onChange={(event) => {
          const option = options.find((option) => option.value === event.target.value);
          if (option) onChange(option.value);
        }}
        {...props}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </Field>
      <LongestLabel aria-hidden data-size={size}>
        {options.map((option) => (
          <span key={option.value}>{option.label}</span>
        ))}
      </LongestLabel>
      <Chevron name="chevron" size={CHEVRON_SIZE[size]} />
    </Root>
  );
}

const Root = styled.div`
  position: relative;
  display: inline-grid;
  grid-template-columns: minmax(0, 1fr);
`;
// base-select는 선택한 값에 너비를 맞추므로, 옵션을 모두 안 보이게 깔아 가장 긴 옵션 너비를 유지한다
const LongestLabel = styled.div`
  grid-area: 1 / 1;
  height: 0;
  overflow: hidden;
  visibility: hidden;
  padding: 0 ${CHEVRON_SPACE.md}px 0 ${space[12]}px;
  border: solid transparent;
  border-width: 0 ${strokeWeight[1]}px;
  ${typography.bodyMd};
  white-space: nowrap;
  span {
    display: block;
  }
  &[data-size='sm'] {
    padding-right: ${CHEVRON_SPACE.sm}px;
    ${typography.caption};
  }
`;
const Chevron = styled(Icon)`
  position: absolute;
  top: 50%;
  right: ${space[8]}px;
  transform: translateY(-50%);
  pointer-events: none;
  color: ${colors.text.secondary};
`;
const Field = styled.select`
  appearance: none;
  grid-area: 1 / 1;
  width: 100%;
  min-width: 0;
  white-space: nowrap;
  height: ${controlHeight.md}px;
  padding: ${space[8]}px ${CHEVRON_SPACE.md}px ${space[8]}px ${space[12]}px;
  ${typography.bodyMd};
  color: ${colors.text.primary};
  background: ${colors.bg.surface};
  border: ${strokeWeight[1]}px solid ${colors.border};
  border-radius: ${radius.md}px;
  outline: none;
  cursor: pointer;
  &:hover:not(:disabled) {
    background: ${colors.bg.page};
  }
  &:focus {
    border-color: ${colors.brand.primary};
  }
  &:disabled {
    background: ${colors.bg.page};
    color: ${colors.text.disabled};
    cursor: not-allowed;
  }
  &[data-size='sm'] {
    height: ${controlHeight.sm}px;
    padding: ${space[4]}px ${CHEVRON_SPACE.sm}px ${space[4]}px ${space[12]}px;
    ${typography.caption};
  }

  /* 펼친 메뉴를 시안 모양으로 그린다. 지원하지 않는 브라우저는 OS 기본 메뉴를 쓴다 */
  @supports (appearance: base-select) {
    &,
    &::picker(select) {
      appearance: base-select;
    }
    &::picker-icon {
      display: none;
    }
    &::picker(select) {
      min-width: max(anchor-size(width), ${MENU_MIN_WIDTH}px);
      margin-top: ${space[4]}px;
      padding: ${space[4]}px;
      border: ${strokeWeight[1]}px solid ${colors.border};
      border-radius: ${radius.md}px;
      background: ${colors.bg.surface};
      box-shadow: ${shadow.md};
    }
    &[data-size='sm']::picker(select) {
      min-width: anchor-size(width);
    }
    option {
      height: ${controlHeight.md}px;
      padding: 0 ${space[12]}px;
      border-radius: ${radius.sm}px;
      ${typography.bodyMd};
      color: ${colors.text.primary};
    }
    option + option {
      margin-top: ${space[2]}px;
    }
    &[data-size='sm'] option {
      height: ${controlHeight.sm}px;
      padding: 0 ${space[8]}px;
      ${typography.caption};
    }
    option::checkmark {
      display: none;
    }
    option:hover {
      background: ${colors.bg.page};
    }
    option:checked {
      background: ${colors.brand.bg};
      color: ${colors.brand.primary};
    }
  }
`;
