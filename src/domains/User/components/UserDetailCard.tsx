import { useState } from 'react';
import styled from '@emotion/styled';
import { useMutation, useSuspenseQuery } from '@tanstack/react-query';
import { Button } from '@/components/Button/Button';
import { Card } from '@/components/Card/Card';
import { Tag } from '@/components/Tag/Tag';
import { roleLabels, roleTones } from '@/domains/Auth/constants/role';
import { authQuery } from '@/domains/Auth/hooks/authQuery';
import { AccountForm, type AccountDraft } from '@/domains/User/components/AccountForm';
import { RobotPermissionSection } from '@/domains/User/components/RobotPermissionSection';
import { userMutation } from '@/domains/User/hooks/userMutation';
import { userQuery } from '@/domains/User/hooks/userQuery';
import type { UserDetail } from '@/domains/User/remotes/users';
import { accountStatuses, getAccountStatus } from '@/domains/User/utils/accountStatus';
import { formatDateTime } from '@/domains/User/utils/date';
import { describePermissionChange } from '@/domains/User/utils/permission';
import { colors, fontWeight, space, strokeWeight, typography } from '@/styles/tokens';

const AVATAR_SIZE = 48;

interface Props {
  userId: number;
}

export function UserDetailCard({ userId }: Props) {
  const { data: user } = useSuspenseQuery(userQuery.detail({ id: userId }));
  const { data: permissions } = useSuspenseQuery(userQuery.permissions({ id: userId }));
  const { data: me } = useSuspenseQuery(authQuery.me());
  const originalAccount = toAccountDraft(user);
  const [account, setAccount] = useState(originalAccount);
  const [permissionDraft, setPermissionDraft] = useState(permissions);
  const updateUser = useMutation(userMutation.update());
  const lockUser = useMutation(userMutation.lock());
  const unlockUser = useMutation(userMutation.unlock());
  const saving = updateUser.isPending || lockUser.isPending || unlockUser.isPending;

  const accountChangeCount = accountFields.filter(
    (field) => account[field] !== originalAccount[field],
  ).length;
  const permissionChanges = permissionDraft.map((permission, index) =>
    describePermissionChange(permissions[index], permission),
  );
  const permissionChangeCount = permissionChanges.filter((change) => change !== null).length;
  const changeCount = accountChangeCount + permissionChangeCount;

  const cancelChanges = () => {
    setAccount(originalAccount);
    setPermissionDraft(permissions);
  };

  // 이름·역할은 PATCH 한 번, 계정 상태는 잠금·해제 요청으로 바뀐 것만 보냄
  // TODO: 호기별 권한 API 연결 시 권한 저장 추가
  const saveChanges = async () => {
    const nameChanged = account.name !== originalAccount.name;
    const roleChanged = account.role !== originalAccount.role;
    try {
      if (nameChanged || roleChanged) {
        await updateUser.mutateAsync({
          id: user.id,
          ...(nameChanged && { name: account.name }),
          ...(roleChanged && { role: account.role }),
        });
      }
      if (account.status !== originalAccount.status) {
        const changeStatus = account.status === 'locked' ? lockUser : unlockUser;
        await changeStatus.mutateAsync({ id: user.id });
      }
    } catch {
      // TODO: 저장 실패 메시지
    }
  };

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
        <AccountForm
          user={user}
          value={account}
          onChange={setAccount}
          isSelf={me?.id === user.id}
        />
        <RobotPermissionSection
          value={permissionDraft}
          changes={permissionChanges}
          changeCount={permissionChangeCount}
          onChange={setPermissionDraft}
        />
      </Body>
      <SaveBar>
        <SaveSummary>
          {changeCount > 0 ? (
            <strong>저장하지 않은 변경 {changeCount}건</strong>
          ) : (
            <span>변경 사항 없음</span>
          )}
          <p>
            저장하면 즉시 반영 · 접속 중인 사용자는 다음 화면 갱신 때 적용 · 사용자 활동 로그에 기록
          </p>
        </SaveSummary>
        <Button disabled={changeCount === 0 || saving} onClick={cancelChanges}>
          변경 취소
        </Button>
        <Button variant="primary" disabled={changeCount === 0 || saving} onClick={saveChanges}>
          저장
        </Button>
      </SaveBar>
    </Root>
  );
}

const accountFields = ['name', 'role', 'status'] as const;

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
  flex: 1;
  display: grid;
  grid-template-columns: minmax(0, 2fr) minmax(0, 3fr);
  gap: ${space[24]}px;
  align-items: start;
`;
const SaveBar = styled.footer`
  position: sticky;
  bottom: 0;
  display: flex;
  align-items: center;
  gap: ${space[8]}px;
  margin-bottom: -${space[24]}px;
  padding: ${space[16]}px 0 ${space[24]}px;
  border-top: ${strokeWeight[1]}px solid ${colors.border};
  background: ${colors.bg.surface};
`;
const SaveSummary = styled.div`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: ${space[4]}px;
  strong,
  span {
    ${typography.bodyMd};
    font-weight: ${fontWeight.semibold};
  }
  strong {
    color: ${colors.warning.fg};
  }
  span {
    color: ${colors.text.secondary};
  }
  p {
    margin: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    ${typography.caption};
    color: ${colors.text.secondary};
  }
`;
