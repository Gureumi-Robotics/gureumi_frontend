import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { FormField } from './FormField';
import { Icon } from '@/components/Icon/Icon';
import { Select } from '@/components/Select/Select';
import { TextField } from '@/components/TextField/TextField';
import { colors } from '@/styles/tokens';

const meta = {
  title: 'Common/FormField',
  component: FormField,
  parameters: { layout: 'padded' },
  decorators: [(Story) => <div style={{ width: 360 }}>{Story()}</div>],
  args: { label: '이름', children: <TextField size="middle" defaultValue="운영자 B" /> },
  argTypes: { children: { control: false } },
} satisfies Meta<typeof FormField>;
export default meta;
type Story = StoryObj<typeof meta>;

export const WithTextField: Story = {};
export const WithReadOnly: Story = {
  args: {
    label: '아이디',
    children: (
      <TextField
        size="middle"
        defaultValue="operator_b"
        readOnly
        trailingIcon={<Icon name="lock" size={14} color={colors.text.disabled} />}
      />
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
