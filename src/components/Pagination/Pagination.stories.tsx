import type { Meta, StoryObj } from '@storybook/react-vite';
import { useArgs } from 'storybook/preview-api';
import { fn } from 'storybook/test';
import { Pagination } from './Pagination';

const meta = {
  title: 'Navigation/Pagination',
  component: Pagination,
  globals: { backgrounds: { value: 'surface' } },
  args: {
    page: 1,
    pageCount: 3,
    onPageChange: fn(),
    pageSize: 10,
    pageSizeOptions: [10, 20],
    onPageSizeChange: fn(),
  },
  render: function Controlled(args) {
    const [, updateArgs] = useArgs();
    return (
      <Pagination
        {...args}
        onPageChange={(page) => {
          args.onPageChange(page);
          updateArgs({ page });
        }}
        onPageSizeChange={(pageSize) => {
          args.onPageSizeChange(pageSize);
          updateArgs({ pageSize, page: 1 });
        }}
      />
    );
  },
} satisfies Meta<typeof Pagination>;
export default meta;
type Story = StoryObj<typeof meta>;

export const FirstPage: Story = {};
export const MiddlePage: Story = { args: { page: 2 } };
export const LastPage: Story = { args: { page: 3 } };
export const SinglePage: Story = { args: { pageCount: 1 } };
