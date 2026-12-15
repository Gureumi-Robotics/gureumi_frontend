import type { Meta, StoryObj } from '@storybook/react-vite';
import { useArgs } from 'storybook/preview-api';
import { fireEvent, fn, within } from 'storybook/test';
import { Select } from './Select';

const meta = {
  title: 'Common/Select',
  component: Select,
  args: {
    label: '호기',
    value: 'all',
    size: 'md',
    disabled: false,
    onChange: fn(),
    options: [
      { value: 'all', label: '전체 호기' },
      ...[1, 2, 3, 4, 5, 6].map((unit) => ({ value: `${unit}호기`, label: `${unit}호기` })),
    ],
  },
  decorators: [
    (Story) => (
      <div style={{ minHeight: 360 }}>
        <Story />
      </div>
    ),
  ],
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

// pointerdown을 보내면 Docs의 다른 스토리 목록이 바깥 클릭으로 닫혀서 click만 보낸다
const openOnLoad: Pick<Story, 'parameters' | 'play'> = {
  parameters: { docs: { story: { autoplay: true } } },
  play: async ({ canvasElement, args }) => {
    fireEvent.click(
      within(canvasElement).getByRole('button', { name: new RegExp(`^${args.label}`) }),
    );
  },
};

export const Default: Story = {};
export const Open: Story = { ...openOnLoad };
export const Period: Story = {
  ...openOnLoad,
  args: {
    label: '기간',
    value: 'today',
    options: [
      { value: 'hour', label: '1시간' },
      { value: 'today', label: '오늘' },
      { value: 'week', label: '7일' },
      { value: 'custom', label: '직접 선택' },
    ],
  },
};
export const Disabled: Story = { args: { disabled: true } };

export const Small: Story = { args: { size: 'sm' } };
export const SmallOpen: Story = { ...openOnLoad, args: { size: 'sm' } };
export const SmallDisabled: Story = { args: { size: 'sm', disabled: true } };
