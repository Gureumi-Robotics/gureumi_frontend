import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { AlertBanner } from './AlertBanner';

const meta = {
  title: 'Feedback/AlertBanner',
  component: AlertBanner,
  parameters: { layout: 'padded' },
  args: {
    title: '[심각] 4호기 통신 끊김',
    description: '마지막 수신 14:29:02 · 3분 경과 · 재접속 시도 중',
    onView: fn(),
    onConfirm: fn(),
  },
} satisfies Meta<typeof AlertBanner>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Critical: Story = {
  render: function DismissibleBanner(args) {
    const [visible, setVisible] = useState(true);
    return (
      <>
        {visible && (
          <AlertBanner
            {...args}
            onConfirm={() => {
              args.onConfirm?.();
              setVisible(false);
            }}
          />
        )}
      </>
    );
  },
};
