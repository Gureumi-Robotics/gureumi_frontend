import type { Meta, StoryObj } from '@storybook/react-vite';
import { useArgs } from 'storybook/preview-api';
import { fn } from 'storybook/test';
import { Segmented } from './Segmented';

const meta = {
  title: 'Common/Segmented',
  component: Segmented,
  args: {
    label: '제어 모드',
    value: 'manual',
    onChange: fn(),
    options: [
      { value: 'manual', label: '수동 조작' },
      { value: 'auto', label: '자율주행' },
    ],
  },
  render: function Controlled(args) {
    const [, updateArgs] = useArgs();
    return (
      <Segmented
        {...args}
        onChange={(value) => {
          args.onChange(value);
          updateArgs({ value });
        }}
      />
    );
  },
} satisfies Meta<typeof Segmented>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Selected: Story = {};
export const AutoSelected: Story = { args: { value: 'auto' } };
export const Disabled: Story = { args: { disabled: true } };
