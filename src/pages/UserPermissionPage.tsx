import styled from '@emotion/styled';
import { useSuspenseQuery } from '@tanstack/react-query';
import { CardHeader } from '@/components/CardHeader/CardHeader';
import { userQuery } from '@/domains/User/hooks/userQuery';
import { colors, radius, space, typography } from '@/styles/tokens';

export function UserPermissionPage() {
  const { data: users } = useSuspenseQuery(userQuery.list());

  return (
    <Page>
      <Card aria-label="사용자 목록">
        <CardHeader title="사용자 목록" meta={<Count>{users.length}명</Count>} />
      </Card>
      <Card aria-label="사용자 상세" />
    </Page>
  );
}

const Page = styled.div`
  flex: 1;
  display: grid;
  grid-template-columns: minmax(0, 2fr) minmax(0, 3fr);
  gap: ${space[12]}px;
`;
const Card = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${space[16]}px;
  padding: ${space[24]}px;
  border-radius: ${radius.lg}px;
  background: ${colors.bg.surface};
`;
const Count = styled.span`
  ${typography.bodyMd};
  color: ${colors.text.secondary};
`;
