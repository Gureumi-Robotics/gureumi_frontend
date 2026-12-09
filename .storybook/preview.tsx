import type { Preview } from '@storybook/react-vite';
import { GlobalStyle } from '../src/styles/GlobalStyle';
import { colors } from '../src/styles/tokens';

const preview: Preview = {
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <>
        <GlobalStyle />
        <Story />
      </>
    ),
  ],
  parameters: {
    layout: 'centered',
    controls: { matchers: { color: /(background|color)$/i } },
    backgrounds: {
      options: {
        page: { name: 'Page', value: colors.bg.page },
        surface: { name: 'Surface', value: colors.bg.surface },
      },
    },
    options: {
      storySort: { order: ['Foundations', 'Common', 'Feedback', 'Navigation', 'Layout'] },
    },
    a11y: { test: 'todo' },
  },
  initialGlobals: { backgrounds: { value: 'page' } },
};

export default preview;
