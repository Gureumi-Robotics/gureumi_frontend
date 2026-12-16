import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { FormField } from './FormField';
import { Icon } from '@/components/Icon/Icon';
import { Select } from '@/components/Select/Select';
import { TextInput } from '@/components/TextInput/TextInput';

const meta = {
  title: 'Common/FormField',
  component: FormField,
  parameters: { layout: 'padded' },
  decorators: [(Story) => <div style={{ width: 360 }}>{Story()}</div>],
  args: { label: '이름', children: <TextInput defaultValue="운영자 B" /> },
  argTypes: { children: { control: false } },
} satisfies Meta<typeof FormField>;
export default meta;
type Story = StoryObj<typeof meta>;

export const WithTextInput: Story = {};
export const WithReadOnly: Story = {
  args: {
    label: '아이디',
    children: (
      <TextInput defaultValue="operator_b" readOnly suffix={<Icon name="lock" size={14} />} />
    ),
  },
};
export const WithSelect: Story = {
  args: {
    label: '역할',
    children: (
      <Select
        value="operator"
        options={[
          { value: 'admin', label: '관리자' },
          { value: 'operator', label: '운영자' },
          { value: 'viewer', label: '조회자' },
        ]}
        onChange={fn()}
      />
    ),
  },
};
