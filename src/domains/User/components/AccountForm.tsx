import { useId, useState } from 'react';
import styled from '@emotion/styled';
import { Button } from '@/components/Button/Button';
import { FormField } from '@/components/FormField/FormField';
import { Icon } from '@/components/Icon/Icon';
import { Segmented } from '@/components/Segmented/Segmented';
import { Select } from '@/components/Select/Select';
import { TextField } from '@/components/TextField/TextField';
import { roleLabels } from '@/domains/Auth/constants/role';
import { roles, type Role } from '@/domains/Auth/remotes/auth';
import { ResetPasswordModal } from '@/domains/User/components/ResetPasswordModal';
import type { UserDetail } from '@/domains/User/remotes/users';
import { formatDate } from '@/domains/User/utils/date';
import { colors, fontWeight, space, typography } from '@/styles/tokens';

const LOCK_ICON_SIZE = 14;

export interface AccountDraft {
  name: string;
  role: Role;
  status: 'active' | 'locked';
}

const roleOptions = roles.map((role) => ({ value: role, label: roleLabels[role] }));
const statusOptions = [
  { value: 'active', label: '활성' },
  { value: 'locked', label: '잠김' },
] as const;

interface Props {
  user: UserDetail;
  value: AccountDraft;
  onChange: (value: AccountDraft) => void;
  isSelf: boolean;
}

export function AccountForm({ user, value, onChange, isSelf }: Props) {
  const titleId = useId();
  const [resetting, setResetting] = useState(false);
  const createdBy = user.created_by_name ? ` · ${user.created_by_name}` : '';

  return (
    <Root aria-labelledby={titleId}>
      <Title id={titleId}>계정 정보</Title>
      <FormField label="이름">
        <TextField
          size="middle"
          value={value.name}
          onChange={(event) => onChange({ ...value, name: event.target.value })}
          error={value.name.trim() === '' && '이름을 입력해 주세요.'}
        />
      </FormField>
      <FormField label="아이디">
        <TextField
          size="middle"
          value={user.username}
          readOnly
          trailingIcon={<Icon name="lock" size={LOCK_ICON_SIZE} color={colors.text.disabled} />}
        />
      </FormField>
      <FormField label="역할">
        <FullSelect
          value={value.role}
          options={roleOptions}
          disabled={isSelf}
          onChange={(role) => onChange({ ...value, role })}
        />
      </FormField>
      <StatusField>
        <span>계정 상태</span>
        <StatusSegmented
          label="계정 상태"
          value={value.status}
          options={statusOptions}
          disabled={isSelf}
          onChange={(status) => onChange({ ...value, status })}
        />
      </StatusField>
      {isSelf && <SelfNote>본인 계정의 역할 변경 · 잠금은 할 수 없어요</SelfNote>}
      <Meta>
        <p>
          생성 {formatDate(user.created_at)}
          {createdBy}
        </p>
        <p>
          {user.must_change_password
            ? '첫 로그인 때 비밀번호 변경 필요'
            : '첫 로그인 후 비밀번호 변경 완료'}
        </p>
        <ResetPasswordButton
          variant="link"
          size="small"
          disabled={isSelf}
          onClick={() => setResetting(true)}
        >
          비밀번호 초기화
        </ResetPasswordButton>
      </Meta>
      {/* 열 때마다 입력값이 비어 있도록 닫히면 모달을 없앰 */}
      {resetting && <ResetPasswordModal user={user} onClose={() => setResetting(false)} />}
    </Root>
  );
}

const Root = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${space[16]}px;
`;
const Title = styled.h3`
  margin: 0;
  ${typography.bodyLg};
  font-weight: ${fontWeight.semibold};
  color: ${colors.text.primary};
`;
const FullSelect = styled(Select<Role>)`
  display: grid;
  width: 100%;
`;
const StatusField = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${space[8]}px;
  > span {
    ${typography.caption};
    font-weight: ${fontWeight.medium};
    color: ${colors.text.secondary};
  }
`;
const StatusSegmented = styled(Segmented<AccountDraft['status']>)`
  display: flex;
  gap: ${space[4]}px;
  padding: ${space[4]}px;
  > label {
    flex: 1;
    text-align: center;
  }
`;
const SelfNote = styled.p`
  margin: 0;
  ${typography.caption};
  color: ${colors.text.secondary};
`;
const Meta = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: ${space[4]}px;
  padding: ${space[4]}px 0;
  ${typography.caption};
  color: ${colors.text.secondary};
  p {
    margin: 0;
  }
`;
// 공통 Button의 link 색보다 우선하도록 선택자 우선순위를 높임
const ResetPasswordButton = styled(Button)`
  && {
    height: auto;
    ${typography.caption};
  }
  &&:not(:disabled) {
    color: ${colors.error.fg};
  }
`;
