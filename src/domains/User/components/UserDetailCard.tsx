import { useState } from 'react';
import styled from '@emotion/styled';
import { useMutation, useSuspenseQuery } from '@tanstack/react-query';
import { Button } from '@/components/Button/Button';
import { Card } from '@/components/Card/Card';
import { Tag } from '@/components/Tag/Tag';
import { roleLabels, roleTones } from '@/domains/Auth/constants/role';
import { authQuery } from '@/domains/Auth/hooks/authQuery';
import { AccountForm, type AccountDraft } from '@/domains/User/components/AccountForm';
import { LockedAccountNotice } from '@/domains/User/components/LockedAccountNotice';
import { ResetPasswordModal } from '@/domains/User/components/ResetPasswordModal';
import { RobotPermissionSection } from '@/domains/User/components/RobotPermissionSection';
import { userMutation } from '@/domains/User/hooks/userMutation';
import { userQuery } from '@/domains/User/hooks/userQuery';
import type { RobotPermission, UserDetail } from '@/domains/User/remotes/users';
import { accountStatuses, getAccountStatus } from '@/domains/User/utils/accountStatus';
import { formatDateTime } from '@/domains/User/utils/date';
import { describePermissionChange } from '@/domains/User/utils/permission';
import { getErrorMessage } from '@/remotes/getErrorMessage';
import { colors, fontWeight, radius, space, strokeWeight, typography } from '@/styles/tokens';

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
  const [saveResult, setSaveResult] = useState<SaveResult | null>(null);
  const [unlockWithReset, setUnlockWithReset] = useState(false);
  const [resettingForUnlock, setResettingForUnlock] = useState(false);
  const [unlockError, setUnlockError] = useState('');

  const trimmedName = account.name.trim();
  const accountDraft = { ...account, name: trimmedName };
  const accountChangeCount = accountFields.filter(
    (field) => accountDraft[field] !== originalAccount[field],
  ).length;
  const permissionChanges = permissionDraft.map((permission, index) =>
    describePermissionChange(permissions[index], permission),
  );
  const permissionChangeCount = permissionChanges.filter((change) => change !== null).length;
  const changeCount = accountChangeCount + permissionChangeCount;

  const changeAccount = (value: AccountDraft) => {
    setAccount(value);
    setSaveResult(null);
  };
  const changePermissions = (value: RobotPermission[]) => {
    setPermissionDraft(value);
    setSaveResult(null);
  };
  const cancelChanges = () => {
    setAccount(originalAccount);
    setPermissionDraft(permissions);
    setSaveResult(null);
  };

  // 이름·역할은 PATCH 한 번, 계정 상태는 잠금·해제 요청으로 바뀐 것만 보냄
  // TODO: 호기별 권한 API 연결 시 권한 저장 추가
  const saveChanges = async () => {
    const nameChanged = trimmedName !== originalAccount.name;
    const roleChanged = account.role !== originalAccount.role;
    setSaveResult(null);
    try {
      if (nameChanged || roleChanged) {
        await updateUser.mutateAsync({
          id: user.id,
          ...(nameChanged && { name: trimmedName }),
          ...(roleChanged && { role: account.role }),
        });
      }
      if (account.status !== originalAccount.status) {
        const changeStatus = account.status === 'locked' ? lockUser : unlockUser;
        await changeStatus.mutateAsync({ id: user.id });
      }
      setSaveResult({ status: 'success', name: trimmedName, count: accountChangeCount });
    } catch {
      setSaveResult({ status: 'error' });
    }
  };

  const markUnlocked = () => setAccount((prev) => ({ ...prev, status: 'active' }));

  const unlockAccount = async () => {
    setUnlockError('');
    if (unlockWithReset) {
      setResettingForUnlock(true);
      return;
    }
    try {
      await unlockUser.mutateAsync({ id: user.id });
      markUnlocked();
    } catch (error) {
      setUnlockError(getErrorMessage(error, '잠금을 해제하지 못했어요. 다시 시도해 주세요.'));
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
        {user.locked_at !== null && (
          <Button variant="primary" disabled={saving} onClick={unlockAccount}>
            잠금 해제
          </Button>
        )}
      </Header>
      {user.locked_at !== null && (
        <LockedAccountNotice
          reason={user.locked_reason}
          lockedAt={user.locked_at}
          resetPassword={unlockWithReset}
          onResetPasswordChange={setUnlockWithReset}
          error={unlockError}
        />
      )}
      {resettingForUnlock && (
        <ResetPasswordModal
          user={user}
          unlock
          onSuccess={markUnlocked}
          onClose={() => setResettingForUnlock(false)}
        />
      )}
      <Body>
        <AccountForm
          user={user}
          value={account}
          onChange={changeAccount}
          isSelf={me?.id === user.id}
        />
        <RobotPermissionSection
          value={permissionDraft}
          changes={permissionChanges}
          changeCount={permissionChangeCount}
          onChange={changePermissions}
        />
      </Body>
      <SaveBar>
        {saveResult?.status === 'success' && (
          <SaveMessage role="status" data-tone="success">
            <p>
              {saveResult.name}의 변경 {saveResult.count}건을 저장했어요 · 다음 화면 갱신 때 적용
            </p>
          </SaveMessage>
        )}
        {saveResult?.status === 'error' && (
          <SaveMessage role="alert" data-tone="error">
            <p>저장하지 못했어요 · 변경 내용은 그대로 남아 있어요</p>
            <Button size="small" disabled={saving} onClick={saveChanges}>
              다시 시도
            </Button>
          </SaveMessage>
        )}
        <SaveRow>
          <SaveSummary>
            {changeCount > 0 ? (
              <strong>저장하지 않은 변경 {changeCount}건</strong>
            ) : (
              <span>변경 사항 없음</span>
            )}
            <p>
              저장하면 즉시 반영 · 접속 중인 사용자는 다음 화면 갱신 때 적용 · 사용자 활동 로그에
              기록
            </p>
          </SaveSummary>
          <Button disabled={changeCount === 0 || saving} onClick={cancelChanges}>
            변경 취소
          </Button>
          <Button
            variant="primary"
            disabled={changeCount === 0 || trimmedName === '' || saving}
            onClick={saveChanges}
          >
            저장
          </Button>
        </SaveRow>
      </SaveBar>
    </Root>
  );
}

const accountFields = ['name', 'role', 'status'] as const;

type SaveResult = { status: 'success'; name: string; count: number } | { status: 'error' };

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
  flex-direction: column;
  gap: ${space[12]}px;
  margin-bottom: -${space[24]}px;
  padding: ${space[16]}px 0 ${space[24]}px;
  border-top: ${strokeWeight[1]}px solid ${colors.border};
  background: ${colors.bg.surface};
`;
const SaveMessage = styled.div`
  display: flex;
  align-items: center;
  gap: ${space[8]}px;
  padding: ${space[12]}px;
  border: ${strokeWeight[1]}px solid;
  border-radius: ${radius.md}px;
  p {
    flex: 1;
    min-width: 0;
    margin: 0;
    ${typography.caption};
    font-weight: ${fontWeight.medium};
  }
  &[data-tone='success'] {
    border-color: ${colors.success.border};
    background: ${colors.success.bg};
    color: ${colors.success.fg};
  }
  &[data-tone='error'] {
    border-color: ${colors.error.border};
    background: ${colors.error.bg};
    color: ${colors.error.fg};
  }
`;
const SaveRow = styled.div`
  display: flex;
  align-items: center;
  gap: ${space[8]}px;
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
