import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { Icon } from '@/components/Icon/Icon';
import { TextField } from './TextField';

const meta = {
  title: 'Common/TextField',
  component: TextField,
  args: {
    placeholder: '아이디',
    onChange: fn(),
    disabled: false,
  },
} satisfies Meta<typeof TextField>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Filled: Story = { args: { value: 'operator_a' } };
export const Error: Story = { args: { error: '아이디를 입력해 주세요.' } };
export const Disabled: Story = { args: { disabled: true } };
export const Middle: Story = { args: { size: 'middle', placeholder: '이름 입력' } };
export const ReadOnly: Story = {
  args: {
    size: 'middle',
    value: 'operator_b',
    readOnly: true,
    trailingIcon: <Icon name="lock" size={14} />,
  },
};
