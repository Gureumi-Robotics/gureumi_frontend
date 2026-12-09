import type { Meta, StoryObj } from '@storybook/react-vite';
import { Tag } from './Tag';
import { space, tones, type Tone } from '@/styles/tokens';

const toneLabels: Record<Tone, string> = {
  success: '정상',
  warning: '경고',
  error: '오류',
  processing: '운행 중',
  default: '대기',
  pending: '미정',
};

const meta = {
  title: 'Common/Tag',
  component: Tag,
  args: { children: toneLabels.success, tone: 'success' },
  argTypes: {
    children: { control: 'text' },
    tone: { control: 'select', options: Object.keys(tones) },
  },
} satisfies Meta<typeof Tag>;
export default meta;
type Story = StoryObj<typeof meta>;

const toneStory = (tone: Tone): Story => ({ args: { tone, children: toneLabels[tone] } });

export const Success = toneStory('success');
export const Warning = toneStory('warning');
export const Error = toneStory('error');
export const Processing = toneStory('processing');
export const Default = toneStory('default');
export const Pending = toneStory('pending');
export const AllTones: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: space[12], flexWrap: 'wrap' }}>
      {(Object.keys(tones) as Tone[]).map((tone) => (
        <Tag key={tone} tone={tone}>
          {toneLabels[tone]}
        </Tag>
      ))}
    </div>
  ),
};
