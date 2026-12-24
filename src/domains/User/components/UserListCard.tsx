import { useState } from 'react';
import styled from '@emotion/styled';
import { Button } from '@/components/Button/Button';
import { Card } from '@/components/Card/Card';
import { CardHeader } from '@/components/CardHeader/CardHeader';
import { Icon } from '@/components/Icon/Icon';
import { Search } from '@/components/Search/Search';
import { Segmented } from '@/components/Segmented/Segmented';
import { roleLabels } from '@/domains/Auth/constants/role';
import { roles } from '@/domains/Auth/remotes/auth';
import { AddUserModal } from '@/domains/User/components/AddUserModal';
import { UserTable } from '@/domains/User/components/UserTable';
import type { UserListItem } from '@/domains/User/remotes/users';
import { colors, iconSize, space, typography } from '@/styles/tokens';

const userFilters = ['all', ...roles, 'locked'] as const;
type UserFilter = (typeof userFilters)[number];

const filterLabels: Record<UserFilter, string> = {
  all: '전체',
  ...roleLabels,
  locked: '잠김',
};

interface Props {
  users: UserListItem[];
  selectedId: number | null;
  onSelect: (id: number) => void;
}

export function UserListCard({ users, selectedId, onSelect }: Props) {
  const [keyword, setKeyword] = useState('');
  const [filter, setFilter] = useState<UserFilter>('all');
  const [adding, setAdding] = useState(false);

  const visibleUsers = users.filter(
    (user) => matchesFilter(user, filter) && matchesKeyword(user, keyword),
  );
  const filterOptions = userFilters.map((value) => ({
    value,
    label: `${filterLabels[value]} ${users.filter((user) => matchesFilter(user, value)).length}`,
  }));

  return (
    <Root aria-label="사용자 목록">
      <Header>
        <CardHeader title="사용자 목록" meta={<Count>{users.length}명</Count>} />
        <Button variant="primary" onClick={() => setAdding(true)}>
          + 사용자 추가
        </Button>
      </Header>
      <FullSearch
        aria-label="사용자 검색"
        placeholder="이름 · 아이디 검색"
        value={keyword}
        onChange={(event) => setKeyword(event.target.value)}
      />
      <Filters label="사용자 구분" value={filter} options={filterOptions} onChange={setFilter} />
      <UserTable users={visibleUsers} selectedId={selectedId} onSelect={onSelect} />
      <Note>
        <Icon name="info" size={iconSize.sm} />
        잠김: 로그인 5회 실패 시 자동 잠금 · 해제는 관리자만
      </Note>
      {/* 열 때마다 입력값이 비어 있도록 닫히면 모달을 없앰 */}
      {adding && <AddUserModal onClose={() => setAdding(false)} />}
    </Root>
  );
}

function matchesFilter(user: UserListItem, filter: UserFilter) {
  if (filter === 'all') return true;
  if (filter === 'locked') return user.locked_at !== null;
  return user.role === filter;
}

function matchesKeyword(user: UserListItem, keyword: string) {
  const normalized = keyword.trim().toLowerCase();
  return (
    user.name.toLowerCase().includes(normalized) || user.username.toLowerCase().includes(normalized)
  );
}

const Root = styled(Card)`
  gap: ${space[16]}px;
`;
const Header = styled.div`
  display: flex;
  align-items: center;
  gap: ${space[8]}px;
  > header {
    flex: 1;
  }
`;
const Count = styled.span`
  ${typography.bodyMd};
  color: ${colors.text.secondary};
`;
const FullSearch = styled(Search)`
  width: 100%;
`;
const Filters = styled(Segmented<UserFilter>)`
  display: flex;
  gap: ${space[4]}px;
  padding: ${space[4]}px;
  > label {
    flex: 1;
    text-align: center;
  }
  > label > span {
    padding-inline: ${space[8]}px;
    white-space: nowrap;
  }
`;
const Note = styled.p`
  display: flex;
  align-items: center;
  gap: ${space[8]}px;
  margin: 0;
  ${typography.caption};
  color: ${colors.text.secondary};
`;
