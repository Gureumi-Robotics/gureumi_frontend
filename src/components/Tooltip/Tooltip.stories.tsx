import type { Meta, StoryObj } from '@storybook/react-vite';
import { Tooltip } from './Tooltip';
import { Icon } from '@/components/Icon/Icon';
import { iconSize } from '@/styles/tokens';

const meta = {
  title: 'Common/Tooltip',
  component: Tooltip,
  parameters: { layout: 'padded' },
  args: {
    label: '도움말',
    trigger: <Icon name="info" size={iconSize.sm} />,
    children: '마우스를 올리거나 키보드로 포커스하면 설명이 보입니다.',
  },
  argTypes: { trigger: { control: false }, children: { control: 'text' } },
} satisfies Meta<typeof Tooltip>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
