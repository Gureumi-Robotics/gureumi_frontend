import type { Meta, StoryObj } from '@storybook/react-vite';
import { useArgs } from 'storybook/preview-api';
import { fn } from 'storybook/test';
import { Checkbox } from './Checkbox';
import { colors, typography } from '@/styles/tokens';

const meta = {
  title: 'Common/Checkbox',
  component: Checkbox,
  args: {
    'aria-label': '조회 권한',
    checked: false,
    indeterminate: false,
    disabled: false,
    onChange: fn(),
  },
  render: function Controlled(args) {
    const [, updateArgs] = useArgs();
    return (
      <Checkbox
        {...args}
        onChange={(checked) => {
          args.onChange(checked);
          updateArgs({ checked, indeterminate: false });
        }}
      />
    );
  },
} satisfies Meta<typeof Checkbox>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Unchecked: Story = {};
export const Checked: Story = { args: { checked: true } };
export const Indeterminate: Story = { args: { indeterminate: true } };
export const Disabled: Story = { args: { disabled: true } };
export const DisabledChecked: Story = { args: { disabled: true, checked: true } };

const states = [
  { label: 'Unchecked', checked: false },
  { label: 'Checked', checked: true },
  { label: 'Indeterminate', checked: false, indeterminate: true },
  { label: 'Disabled', checked: false, disabled: true },
  { label: 'Disabled · Checked', checked: true, disabled: true },
];

export const All: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: 'flex', gap: 32 }}>
      {states.map(({ label, ...state }) => (
        <label
          key={label}
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 8,
            ...typography.caption,
            color: colors.text.secondary,
          }}
        >
          <Checkbox {...state} onChange={fn()} />
          {label}
        </label>
      ))}
    </div>
  ),
};
