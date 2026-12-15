import styled from '@emotion/styled';
import { colors, typography } from '@/styles/tokens';

interface Props {
  title: string;
}

export function PlaceholderPage({ title }: Props) {
  return <Text>{title} 화면</Text>;
}

const Text = styled.p`
  margin: 0;
  ${typography.bodyMd};
  color: ${colors.text.secondary};
`;
