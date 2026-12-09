import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { MenuItem } from './MenuItem';
import { iconNames } from '@/components/Icon/iconAssets';

const meta = {
  title: 'Navigation/MenuItem',
  component: MenuItem,
  args: { label: '대시보드', icon: 'dashboard', selected: false, collapsed: false, onClick: fn() },
  argTypes: { icon: { control: 'select', options: iconNames } },
  decorators: [
    (Story, context) => (
      <div style={{ width: context.args.collapsed ? 56 : 248 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof MenuItem>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Selected: Story = { args: { selected: true } };
export const Collapsed: Story = { args: { collapsed: true } };
export const CollapsedSelected: Story = { args: { collapsed: true, selected: true } };
export const WithBadge: Story = { args: { label: '이상 상태 알림', icon: 'bell', badge: 5 } };
export const CollapsedWithBadge: Story = { args: { ...WithBadge.args, collapsed: true } };
