import type { UserListItem } from '@/domains/User/remotes/users';
import type { Tone } from '@/styles/tokens';

export type AccountStatus = 'active' | 'locked' | 'neverLoggedIn';

export const accountStatuses: Record<AccountStatus, { label: string; tone: Tone }> = {
  active: { label: '활성', tone: 'success' },
  locked: { label: '잠김', tone: 'error' },
  neverLoggedIn: { label: '첫 로그인 전', tone: 'pending' },
};

export function getAccountStatus(user: UserListItem): AccountStatus {
  if (user.locked_at !== null) return 'locked';
  if (user.last_login_at === null) return 'neverLoggedIn';
  return 'active';
}
