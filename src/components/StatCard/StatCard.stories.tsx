import type { Meta, StoryObj } from '@storybook/react-vite';
import { StatCard } from './StatCard';

const meta = {
  title: 'Common/StatCard',
  component: StatCard,
  args: {
    title: '전체 호기',
    value: 6,
    unit: '대',
    description: '조회 6 · 조작 5',
    tone: 'default',
  },
  argTypes: {
    tone: { control: 'select', options: ['default', 'success', 'warning', 'error'] },
  },
} satisfies Meta<typeof StatCard>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
