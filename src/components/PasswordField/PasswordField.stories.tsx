import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { PasswordField } from './PasswordField';

const meta = {
  title: 'Common/PasswordField',
  component: PasswordField,
  args: {
    placeholder: '비밀번호',
    onChange: fn(),
    disabled: false,
  },
} satisfies Meta<typeof PasswordField>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Filled: Story = { args: { value: 'temporary-1234' } };
export const Middle: Story = { args: { size: 'middle', value: 'temporary-1234' } };
export const Error: Story = { args: { error: '비밀번호를 입력해 주세요.' } };
export const Disabled: Story = { args: { disabled: true } };
