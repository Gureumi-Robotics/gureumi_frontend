import type { Meta, StoryObj } from '@storybook/react-vite';
import { useArgs } from 'storybook/preview-api';
import { fireEvent, fn, within } from 'storybook/test';
import { DateTimeField } from './DateTimeField';

const autoplay = { docs: { story: { autoplay: true } } };

// pointerdown을 보내면 Docs의 다른 스토리 팝오버가 바깥 클릭으로 닫혀서 click만 보낸다
const openPicker = async (canvasElement: HTMLElement) => {
  fireEvent.click(within(canvasElement).getByRole('button', { name: /시작 일시/ }));
};

const meta = {
  title: 'Common/DateTimeField',
  component: DateTimeField,
  args: {
    label: '시작 일시',
    value: new Date(2026, 10, 9, 0, 0),
    max: new Date(2026, 10, 9, 23, 59),
    disabled: false,
    onChange: fn(),
  },
  decorators: [
    (Story) => (
      <div style={{ minHeight: 380 }}>
        <Story />
      </div>
    ),
  ],
  render: function Controlled(args) {
    const [, updateArgs] = useArgs();
    return (
      <DateTimeField
        {...args}
        onChange={(value) => {
          args.onChange(value);
          updateArgs({ value });
        }}
      />
    );
  },
} satisfies Meta<typeof DateTimeField>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const DateStep: Story = {
  parameters: autoplay,
  play: ({ canvasElement }) => openPicker(canvasElement),
};
export const TimeStep: Story = {
  parameters: autoplay,
  play: async ({ canvasElement }) => {
    await openPicker(canvasElement);
    fireEvent.click(await within(canvasElement).findByRole('button', { name: '2026-11-09' }));
  },
};
export const WithMinimum: Story = {
  parameters: autoplay,
  args: { value: new Date(2026, 10, 5, 14, 30), min: new Date(2026, 10, 5, 14, 30) },
  play: async ({ canvasElement }) => {
    await openPicker(canvasElement);
    fireEvent.click(await within(canvasElement).findByRole('button', { name: '2026-11-05' }));
  },
};
export const Disabled: Story = { args: { disabled: true } };
