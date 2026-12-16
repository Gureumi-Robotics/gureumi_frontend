import { useState } from 'react';
import styled from '@emotion/styled';
import { useSuspenseQuery } from '@tanstack/react-query';
import { Card } from '@/components/Card/Card';
import { Tag } from '@/components/Tag/Tag';
import { roleLabels, roleTones } from '@/domains/Auth/constants/role';
import { AccountForm, type AccountDraft } from '@/domains/User/components/AccountForm';
import { RobotPermissionSection } from '@/domains/User/components/RobotPermissionSection';
import { userQuery } from '@/domains/User/hooks/userQuery';
import type { UserDetail } from '@/domains/User/remotes/users';
import { accountStatuses, getAccountStatus } from '@/domains/User/utils/accountStatus';
import { formatDateTime } from '@/domains/User/utils/date';
import { colors, space, typography } from '@/styles/tokens';

const AVATAR_SIZE = 48;

interface Props {
  userId: number;
}

export function UserDetailCard({ userId }: Props) {
  const { data: user } = useSuspenseQuery(userQuery.detail({ id: userId }));
  const { data: permissions } = useSuspenseQuery(userQuery.permissions({ id: userId }));
  const [account, setAccount] = useState(() => toAccountDraft(user));
  const [permissionDraft, setPermissionDraft] = useState(permissions);

  const status = accountStatuses[getAccountStatus(user)];
  const lastLogin = user.last_login_at
    ? `마지막 로그인 ${formatDateTime(user.last_login_at)}`
    : '로그인 기록 없음';

  return (
    <Root aria-label="사용자 상세">
      <Header>
        <Avatar aria-hidden>{user.name.charAt(0)}</Avatar>
        <Summary>
          <NameRow>
            <h2>{user.name}</h2>
            <Tag tone={roleTones[user.role]}>{roleLabels[user.role]}</Tag>
            <Tag tone={status.tone}>{status.label}</Tag>
          </NameRow>
          <p>
            {user.username} · {lastLogin}
          </p>
        </Summary>
      </Header>
      <Body>
        <AccountForm user={user} value={account} onChange={setAccount} />
        <RobotPermissionSection
          original={permissions}
          value={permissionDraft}
          onChange={setPermissionDraft}
        />
      </Body>
    </Root>
  );
}

function toAccountDraft(user: UserDetail): AccountDraft {
  return {
    name: user.name,
    role: user.role,
    status: user.locked_at === null ? 'active' : 'locked',
  };
}

const Root = styled(Card)`
  gap: ${space[20]}px;
`;
const Header = styled.header`
  display: flex;
  align-items: center;
  gap: ${space[16]}px;
`;
const Avatar = styled.span`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: ${AVATAR_SIZE}px;
  height: ${AVATAR_SIZE}px;
  border-radius: 50%;
  background: ${colors.bg.page};
  ${typography.headingSm};
  color: ${colors.text.secondary};
`;
const Summary = styled.div`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: ${space[4]}px;
  p {
    margin: 0;
    ${typography.caption};
    color: ${colors.text.secondary};
  }
`;
const NameRow = styled.div`
  display: flex;
  align-items: center;
  gap: ${space[8]}px;
  h2 {
    margin: 0;
    ${typography.headingSm};
    color: ${colors.text.primary};
  }
`;
// 1920·1280 시안 모두 계정 정보:호기별 권한 = 2:3
const Body = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 2fr) minmax(0, 3fr);
  gap: ${space[24]}px;
  align-items: start;
`;
