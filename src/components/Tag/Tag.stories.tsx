import type { Meta, StoryObj } from '@storybook/react-vite';
import { Tag } from './Tag';
import { tones, type Tone } from '@/styles/tokens';

const meta = {
  title: 'Common/Tag',
  component: Tag,
  args: { children: '정상', tone: 'success' },
  argTypes: {
    children: { control: 'text' },
    tone: { control: 'select', options: Object.keys(tones) },
  },
} satisfies Meta<typeof Tag>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Success: Story = {};
export const Warning: Story = { args: { tone: 'warning', children: '경고' } };
export const Error: Story = { args: { tone: 'error', children: '오류' } };
export const Processing: Story = { args: { tone: 'processing', children: '운행 중' } };
export const Default: Story = { args: { tone: 'default', children: '대기' } };
export const Pending: Story = { args: { tone: 'pending', children: '미정' } };
export const AllTones: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
      {(Object.keys(tones) as Tone[]).map((tone, index) => (
        <Tag key={tone} tone={tone}>
          {['정상', '경고', '오류', '운행 중', '대기', '미정'][index]}
        </Tag>
      ))}
    </div>
  ),
};
