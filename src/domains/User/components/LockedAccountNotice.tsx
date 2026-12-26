import styled from '@emotion/styled';
import { Checkbox } from '@/components/Checkbox/Checkbox';
import type { UserDetail } from '@/domains/User/remotes/users';
import { formatDateTime } from '@/domains/User/utils/date';
import { colors, fontWeight, radius, space, strokeWeight, typography } from '@/styles/tokens';

const reasonLabels: Record<NonNullable<UserDetail['locked_reason']>, string> = {
  login_failed: '로그인 5회 연속 실패로 잠긴 계정이에요',
  admin: '관리자에 의해 잠긴 계정이에요',
};

interface Props {
  reason: UserDetail['locked_reason'];
  lockedAt: string;
  // 잠금 해제와 함께 비밀번호 초기화 여부
  resetPassword: boolean;
  onResetPasswordChange: (checked: boolean) => void;
  error?: string;
}

export function LockedAccountNotice({
  reason,
  lockedAt,
  resetPassword,
  onResetPasswordChange,
  error,
}: Props) {
  return (
    <Root>
      <Reason>
        <strong>{reason ? reasonLabels[reason] : '잠긴 계정이에요'}</strong>
        <span>{formatDateTime(lockedAt)}</span>
      </Reason>
      <Option>
        <Checkbox checked={resetPassword} onChange={onResetPasswordChange} />
        잠금 해제와 함께 비밀번호 초기화
      </Option>
      {error && <ErrorMessage role="alert">{error}</ErrorMessage>}
    </Root>
  );
}

const Root = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${space[12]}px;
`;
const Reason = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${space[4]}px;
  padding: ${space[12]}px;
  border: ${strokeWeight[1]}px solid ${colors.error.border};
  border-radius: ${radius.md}px;
  background: ${colors.error.bg};
  color: ${colors.error.fg};
  strong {
    ${typography.bodyMd};
    font-weight: ${fontWeight.semibold};
  }
  span {
    ${typography.caption};
  }
`;
const Option = styled.label`
  display: flex;
  align-items: center;
  gap: ${space[8]}px;
  ${typography.bodyMd};
  color: ${colors.text.primary};
  cursor: pointer;
`;
const ErrorMessage = styled.p`
  margin: 0;
  ${typography.caption};
  color: ${colors.error.fg};
`;
