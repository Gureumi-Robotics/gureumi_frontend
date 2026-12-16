import type { Meta, StoryObj } from '@storybook/react-vite';
import { useArgs } from 'storybook/preview-api';
import { fn } from 'storybook/test';
import { TopBar } from './TopBar';
import { Tag } from '@/components/Tag/Tag';

const meta = {
  title: 'Layout/TopBar',
  component: TopBar,
  parameters: { layout: 'padded' },
  args: {
    title: '호기 관제',
    breadcrumb: '모니터링 / 호기 관제',
    connected: true,
    notificationCount: 5,
    onNotifications: fn(),
    target: { value: 'R-03', options: [{ value: 'R-03', label: '3호기 (R-03)' }], onChange: fn() },
  },
  render: function Controlled(args) {
    const [, updateArgs] = useArgs();
    return (
      <TopBar
        {...args}
        target={
          args.target
            ? {
                ...args.target,
                onChange: (value) => {
                  args.target?.onChange(value);
                  updateArgs({ target: { ...args.target, value } });
                },
              }
            : undefined
        }
      />
    );
  },
} satisfies Meta<typeof TopBar>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Connected: Story = {};
// 대상 호기 선택이 없는 관리 화면은 역할 태그를 표시
export const AdminOnly: Story = {
  args: {
    title: '사용자 · 권한',
    breadcrumb: '관리 / 사용자 · 권한',
    target: undefined,
    roleTag: <Tag tone="processing">관리자 전용</Tag>,
  },
};
