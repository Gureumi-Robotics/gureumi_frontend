import type { Meta, StoryObj } from '@storybook/react-vite';
import { TextInput } from './TextInput';
import { Icon } from '@/components/Icon/Icon';

const meta = {
  title: 'Common/TextInput',
  component: TextInput,
  parameters: { layout: 'padded' },
  args: { defaultValue: '운영자 B', style: { width: 360 } },
  argTypes: { suffix: { control: false } },
} satisfies Meta<typeof TextInput>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Placeholder: Story = { args: { defaultValue: undefined, placeholder: '이름 입력' } };
export const ReadOnly: Story = { args: { defaultValue: 'operator_b', readOnly: true } };
export const WithSuffix: Story = {
  args: { defaultValue: 'operator_b', readOnly: true, suffix: <Icon name="lock" size={14} /> },
};
export const Disabled: Story = { args: { disabled: true } };
