import type { Meta, StoryObj } from '@storybook/react-vite';
import { useArgs } from 'storybook/preview-api';
import { fn } from 'storybook/test';
import { Select } from './Select';

const options = [
  { value: 'all', label: '전체 호기' },
  { value: 'R-01', label: '1호기 (R-01)' },
  { value: 'R-02', label: '2호기 (R-02)' },
  { value: 'R-03', label: '3호기 (R-03)' },
];

const meta = {
  title: 'Common/Select',
  component: Select,
  args: { 'aria-label': '대상 호기', options, value: 'all', disabled: false, onChange: fn() },
  render: function Controlled(args) {
    const [, updateArgs] = useArgs();
    return (
      <Select
        {...args}
        onChange={(value) => {
          args.onChange(value);
          updateArgs({ value });
        }}
      />
    );
  },
} satisfies Meta<typeof Select>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Disabled: Story = { args: { disabled: true } };
export const Small: Story = { args: { size: 'sm' } };
export const SmallDisabled: Story = { args: { size: 'sm', disabled: true } };
