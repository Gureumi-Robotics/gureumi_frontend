import type { Meta, StoryObj } from '@storybook/react-vite';
import { useArgs } from 'storybook/preview-api';
import { fn } from 'storybook/test';
import { Sidebar } from './Sidebar';
import { navigationGroups, sampleUser } from '../../../.storybook/fixtures/navigation';

const meta = {
  title: 'Layout/Sidebar',
  component: Sidebar,
  parameters: { layout: 'padded' },
  args: {
    groups: navigationGroups,
    activeItem: '',
    collapsed: false,
    user: sampleUser,
    onNavigate: fn(),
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
          onNavigate={(id) => {
            args.onNavigate(id);
            updateArgs({ activeItem: id });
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
