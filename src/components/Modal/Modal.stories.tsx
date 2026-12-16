import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Modal } from './Modal';
import { Button } from '@/components/Button/Button';
import { typography } from '@/styles/tokens';

const meta = {
  title: 'Common/Modal',
  component: Modal,
  parameters: { layout: 'padded' },
  args: { open: false, title: '모달 제목', onClose: () => {}, children: null },
  argTypes: { children: { control: false }, footer: { control: false } },
} satisfies Meta<typeof Modal>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: function Render(args) {
    const [open, setOpen] = useState(false);
    const close = () => setOpen(false);
    return (
      <>
        <Button variant="primary" onClick={() => setOpen(true)}>
          모달 열기
        </Button>
        <Modal
          {...args}
          open={open}
          onClose={close}
          footer={
            <>
              <Button onClick={close}>취소</Button>
              <Button variant="primary" onClick={close}>
                확인
              </Button>
            </>
          }
        >
          <p style={{ margin: 0, ...typography.bodyMd }}>모달 내용</p>
        </Modal>
      </>
    );
  },
};
