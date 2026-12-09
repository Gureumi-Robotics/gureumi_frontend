import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { CardHeader } from './CardHeader';
import { Tag } from '@/components/Tag/Tag';

const meta = {
  title: 'Card/Header',
  component: CardHeader,
  parameters: { layout: 'padded' },
  args: {
    title: '카드 제목',
    tag: <Tag tone="processing">보조 태그</Tag>,
    link: { onClick: fn() },
    style: { width: 524 },
  },
  argTypes: { tag: { control: false }, meta: { control: false }, link: { control: false } },
} satisfies Meta<typeof CardHeader>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const TitleOnly: Story = { args: { tag: undefined, link: undefined } };
export const WithoutLink: Story = { args: { link: undefined } };
