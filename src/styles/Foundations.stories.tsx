import type { Meta, StoryObj } from '@storybook/react-vite';
import { colors, fontWeight, typography } from './tokens';

const meta = {
  title: 'Foundations/Tokens',
  parameters: { layout: 'padded', controls: { disable: true } },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Colors: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {Object.entries(colors).map(([group, values]) => (
        <section key={group}>
          <h2 style={typography.title}>{group}</h2>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            {Object.entries(typeof values === 'string' ? { [group]: values } : values).map(
              ([name, color]) => (
                <div
                  key={name}
                  style={{
                    width: 186,
                    border: `1px solid ${colors.divider}`,
                    borderRadius: 12,
                    overflow: 'hidden',
                    background: colors.bg.surface,
                  }}
                >
                  <div style={{ height: 80, background: color }} />
                  <div style={{ padding: 12, ...typography.bodyMd }}>
                    <strong>{name}</strong>
                    <div style={{ color: colors.text.secondary, ...typography.caption }}>
                      {color.toUpperCase()}
                    </div>
                  </div>
                </div>
              ),
            )}
          </div>
        </section>
      ))}
    </div>
  ),
};

type TypographyName = keyof typeof typography;
type WeightName = keyof typeof fontWeight;

const typographySpecs: {
  name: TypographyName;
  label: string;
  usage: string;
  weights: WeightName[];
}[] = [
  { name: 'headingLg', label: 'heading-lg', usage: '서비스명', weights: ['semibold'] },
  { name: 'headingMd', label: 'heading-md', usage: '페이지 제목', weights: ['medium'] },
  { name: 'headingSm', label: 'heading-sm', usage: '카드 제목', weights: ['semibold'] },
  { name: 'title', label: 'title', usage: '소제목', weights: ['semibold'] },
  {
    name: 'bodyLg',
    label: 'body-lg',
    usage: '입력창 · 메뉴',
    weights: ['regular', 'medium', 'semibold'],
  },
  {
    name: 'bodyMd',
    label: 'body-md',
    usage: '본문 · 표',
    weights: ['regular', 'medium', 'semibold'],
  },
  {
    name: 'caption',
    label: 'caption',
    usage: '보조 설명 · 태그',
    weights: ['regular', 'medium', 'semibold'],
  },
];
const weightColumns: { key: WeightName; label: string }[] = [
  { key: 'regular', label: 'Regular' },
  { key: 'medium', label: 'Medium' },
  { key: 'semibold', label: 'SemiBold' },
];
const cell = {
  padding: '16px 12px 16px 0',
  borderBottom: `1px solid ${colors.divider}`,
  textAlign: 'left',
  verticalAlign: 'middle',
} as const;
const headCell = {
  ...cell,
  ...typography.caption,
  fontWeight: fontWeight.medium,
  color: colors.text.secondary,
} as const;

export const Typography: Story = {
  render: () => (
    <div style={{ padding: 24, borderRadius: 12, background: colors.bg.surface }}>
      <h2 style={{ ...typography.title, margin: 0 }}>Typography</h2>
      <p style={{ ...typography.bodyMd, color: colors.text.secondary, margin: '4px 0 24px' }}>
        Pretendard · 자간 0 · 줄 높이는 px
      </p>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th style={headCell}>Style</th>
            <th style={headCell}>Size / Line</th>
            {weightColumns.map((column) => (
              <th key={column.key} style={headCell}>
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {typographySpecs.map((spec) => {
            const style = typography[spec.name];
            return (
              <tr key={spec.name}>
                <td style={cell}>
                  <div style={{ ...typography.bodyMd, fontWeight: fontWeight.medium }}>
                    {spec.label}
                  </div>
                  <div style={{ ...typography.caption, color: colors.text.secondary }}>
                    {spec.usage} · <code>typography.{spec.name}</code>
                  </div>
                </td>
                <td style={{ ...cell, ...typography.bodyMd }}>
                  {style.fontSize} / {style.lineHeight.replace('px', '')}
                </td>
                {weightColumns.map((column) => (
                  <td key={column.key} style={cell}>
                    {spec.weights.includes(column.key) && (
                      <span style={{ ...style, fontWeight: fontWeight[column.key] }}>
                        Gureumi 구르미 123
                      </span>
                    )}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  ),
};
