import type { Meta, StoryObj } from '@storybook/react-vite';
import { useArgs } from 'storybook/preview-api';
import { fn } from 'storybook/test';
import { MemoryRouter } from 'react-router';
import { Sidebar } from './Sidebar';
import { navigationGroups, sampleUser } from '../../../.storybook/fixtures/navigation';

const meta = {
  title: 'Layout/Sidebar',
  component: Sidebar,
  parameters: { layout: 'padded' },
  decorators: [
    (Story) => (
      <MemoryRouter initialEntries={['/']}>
        <Story />
      </MemoryRouter>
    ),
  ],
  args: {
    groups: navigationGroups,
    collapsed: false,
    user: sampleUser,
    onToggle: fn(),
    onLogout: fn(),
  },
  render: function Controlled(args) {
    const [, updateArgs] = useArgs();
    return (
      <div style={{ height: 720, display: 'flex' }}>
        <Sidebar
          {...args}
          onToggle={() => {
            args.onToggle();
            updateArgs({ collapsed: !args.collapsed });
          }}
        />
      </div>
    );
  },
} satisfies Meta<typeof Sidebar>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Expanded: Story = {};
export const Collapsed: Story = { args: { collapsed: true } };
