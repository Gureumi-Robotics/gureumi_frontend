import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { Search } from './Search';

const meta = {
  title: 'Common/Search',
  component: Search,
  args: {
    'aria-label': '내용 검색',
    placeholder: '내용 · 명령 · 사용자 검색',
    onChange: fn(),
    disabled: false,
  },
} satisfies Meta<typeof Search>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Disabled: Story = { args: { disabled: true } };
