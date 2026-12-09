import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { Button, type ButtonSize, type ButtonVariant } from './Button';
import { iconNames } from '@/components/Icon/iconAssets';
import { colors, typography } from '@/styles/tokens';

const meta = {
  title: 'Common/Button',
  component: Button,
  args: {
    children: '버튼',
    variant: 'primary',
    size: 'middle',
    loading: false,
    disabled: false,
    onClick: fn(),
  },
  argTypes: {
    variant: { control: 'inline-radio', options: ['primary', 'default', 'link'] },
    size: { control: 'inline-radio', options: ['large', 'middle', 'small'] },
    icon: { control: 'select', options: [undefined, ...iconNames] },
    children: { control: 'text' },
  },
} satisfies Meta<typeof Button>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {};
export const Default: Story = { args: { variant: 'default' } };
export const Link: Story = { args: { variant: 'link', size: 'small' } };
export const Loading: Story = { args: { loading: true } };
export const Disabled: Story = { args: { disabled: true } };
export const WithIcon: Story = {
  args: { variant: 'default', icon: 'download', children: '다운로드' },
};

const rows: { label: string; variant: ButtonVariant; size: ButtonSize }[] = [
  { label: 'Primary · Large 52', variant: 'primary', size: 'large' },
  { label: 'Primary · Middle 40', variant: 'primary', size: 'middle' },
  { label: 'Default · Middle 40', variant: 'default', size: 'middle' },
  { label: 'Default · Small 28', variant: 'default', size: 'small' },
  { label: 'Link · Small', variant: 'link', size: 'small' },
];
const states = ['Default', 'Disabled', 'Loading'] as const;

export const Matrix: Story = {
  parameters: { layout: 'padded', controls: { disable: true } },
  render: () => (
    <table style={{ borderCollapse: 'separate', borderSpacing: '32px 16px' }}>
      <thead>
        <tr>
          <th />
          {states.map((state) => (
            <th
              key={state}
              style={{ ...typography.caption, color: colors.text.secondary, textAlign: 'left' }}
            >
              {state}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.label}>
            <td style={{ ...typography.caption, color: colors.text.secondary }}>{row.label}</td>
            {states.map((state) => (
              <td key={state}>
                <Button
                  variant={row.variant}
                  size={row.size}
                  disabled={state === 'Disabled'}
                  loading={state === 'Loading'}
                >
                  버튼
                </Button>
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  ),
};
