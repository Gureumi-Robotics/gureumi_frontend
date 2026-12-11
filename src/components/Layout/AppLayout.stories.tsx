import type { Meta, StoryObj } from '@storybook/react-vite';
import { useArgs } from 'storybook/preview-api';
import { fn } from 'storybook/test';
import { MemoryRouter } from 'react-router';
import { AppLayout } from './AppLayout';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';
import { navigationGroups, sampleUser } from '../../../.storybook/fixtures/navigation';
import { colors, radius, typography } from '@/styles/tokens';

const viewports = Object.fromEntries(
  [1024, 1280, 1440, 1920, 2560].map((width) => [
    `w${width}`,
    {
      name: `${width}px`,
      styles: { width: `${width}px`, height: '900px' },
      type: 'desktop' as const,
    },
  ]),
);

function Example({ collapsed, onToggle }: { collapsed: boolean; onToggle: () => void }) {
  return (
    <AppLayout
      sidebar={
        <Sidebar
          groups={navigationGroups}
          collapsed={collapsed}
          onToggle={onToggle}
          user={sampleUser}
          onLogout={fn()}
        />
      }
      topBar={
        <TopBar
          title="호기 관제"
          breadcrumb="모니터링 / 호기 관제"
          connected
          notificationCount={5}
          onNotifications={fn()}
          target={{
            value: 'R-03',
            options: [{ value: 'R-03', label: '3호기 (R-03)' }],
            onChange: fn(),
          }}
        />
      }
    >
      <div
        style={{
          flex: 1,
          minHeight: 480,
          padding: 24,
          borderRadius: radius.lg,
          background: colors.bg.surface,
          ...typography.bodyMd,
          color: colors.text.secondary,
        }}
      >
        페이지 콘텐츠 영역
      </div>
    </AppLayout>
  );
}

const meta = {
  title: 'Layout/AppLayout',
  parameters: { layout: 'fullscreen', viewport: { options: viewports } },
  decorators: [
    (Story) => (
      <MemoryRouter initialEntries={['/control']}>
        <Story />
      </MemoryRouter>
    ),
  ],
  args: { collapsed: false },
  render: function Controlled(args) {
    const [, updateArgs] = useArgs();
    return (
      <Example
        collapsed={args.collapsed}
        onToggle={() => updateArgs({ collapsed: !args.collapsed })}
      />
    );
  },
} satisfies Meta<{ collapsed: boolean }>;
export default meta;
type Story = StoryObj<typeof meta>;

export const W1280: Story = { globals: { viewport: { value: 'w1280' } } };
export const W1440: Story = { globals: { viewport: { value: 'w1440' } } };
export const W1920: Story = { globals: { viewport: { value: 'w1920' } } };
export const W2560: Story = { globals: { viewport: { value: 'w2560' } } };
export const W1024: Story = { globals: { viewport: { value: 'w1024' } } };
export const Collapsed: Story = {
  args: { collapsed: true },
  globals: { viewport: { value: 'w1280' } },
};
