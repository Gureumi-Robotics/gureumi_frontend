import { useState } from 'react';
import styled from '@emotion/styled';
import { Icon } from '@/components/Icon/Icon';
import { TextField, type TextFieldProps } from '@/components/TextField/TextField';
import { colors, iconSize } from '@/styles/tokens';

type Props = Omit<TextFieldProps, 'type' | 'trailingIcon'>;

export function PasswordField({ size = 'large', disabled, ...props }: Props) {
  const [visible, setVisible] = useState(false);

  return (
    <TextField
      {...props}
      size={size}
      disabled={disabled}
      type={visible ? 'text' : 'password'}
      trailingIcon={
        <Toggle
          type="button"
          aria-label={visible ? '비밀번호 숨기기' : '비밀번호 보기'}
          disabled={disabled}
          onClick={() => setVisible((prev) => !prev)}
        >
          <Icon
            name={visible ? 'eye' : 'eyeOff'}
            size={size === 'middle' ? iconSize.sm : iconSize.md}
          />
        </Toggle>
      }
    />
  );
}

const Toggle = styled.button`
  display: flex;
  flex-shrink: 0;
  padding: 0;
  border: 0;
  background: transparent;
  color: ${colors.text.secondary};
  cursor: pointer;
  &:disabled {
    color: ${colors.text.disabled};
    cursor: not-allowed;
  }
`;
