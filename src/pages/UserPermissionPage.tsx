import { useState } from 'react';
import styled from '@emotion/styled';
import { useSuspenseQuery } from '@tanstack/react-query';
import { Card } from '@/components/Card/Card';
import { UserListCard } from '@/domains/User/components/UserListCard';
import { userQuery } from '@/domains/User/hooks/userQuery';
import { space } from '@/styles/tokens';

export function UserPermissionPage() {
  const { data: users } = useSuspenseQuery(userQuery.list());
  const [selectedId, setSelectedId] = useState(users[0]?.id ?? null);

  return (
    <Page>
      <UserListCard users={users} selectedId={selectedId} onSelect={setSelectedId} />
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
