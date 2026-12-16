import type { Meta, StoryObj } from '@storybook/react-vite';
import { Card } from './Card';
import { CardHeader } from '@/components/CardHeader/CardHeader';
import { typography } from '@/styles/tokens';

const meta = {
  title: 'Card/Card',
  component: Card,
  parameters: { layout: 'padded' },
  args: {
    style: { width: 524 },
    children: <p style={{ margin: 0, ...typography.bodyMd }}>카드 내용</p>,
  },
  argTypes: { children: { control: false } },
} satisfies Meta<typeof Card>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithHeader: Story = {
  args: {
    children: (
      <>
        <CardHeader title="카드 제목" />
        <p style={{ margin: 0, ...typography.bodyMd }}>카드 내용</p>
      </>
    ),
  },
};
