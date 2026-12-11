import type { Meta, StoryObj } from '@storybook/react-vite';
import { Icon } from './Icon';
import { iconNames } from './iconAssets';
import { colors, iconSize } from '@/styles/tokens';

const meta = {
  title: 'Foundations/Icons',
  component: Icon,
  args: { name: 'dashboard', size: 20, label: '대시보드', color: colors.text.secondary },
  argTypes: {
    name: { control: 'select', options: iconNames },
    size: { control: { type: 'range', min: 8, max: 48, step: 4 } },
    color: { control: 'color' },
  },
} satisfies Meta<typeof Icon>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Gallery: Story = {
  parameters: { layout: 'padded', controls: { disable: true } },
  render: () => (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(142px, 1fr))',
        gap: 8,
        color: colors.text.secondary,
      }}
    >
      {iconNames.map((name) => (
        <div
          key={name}
          style={{
            display: 'flex',
            height: 80,
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
          }}
        >
          <div
            style={{
              display: 'grid',
              placeItems: 'center',
              height: name === 'loading' ? 32 : 20,
              width: 32,
              borderRadius: 8,
              background: name === 'loading' ? colors.brand.primary : undefined,
            }}
          >
            <Icon
              name={name}
              size={name === 'chevronDown' || name === 'download' ? iconSize.sm : iconSize.md}
            />
          </div>
          <span style={{ fontSize: 12 }}>{name}</span>
        </div>
      ))}
    </div>
  ),
};
export const Colors: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: 'flex', gap: 16 }}>
      {[
        colors.text.secondary,
        colors.text.primary,
        colors.brand.primary,
        colors.error.fg,
        colors.text.disabled,
      ].map((color) => (
        <Icon key={color} name="dashboard" color={color} label={color} />
      ))}
    </div>
  ),
};
