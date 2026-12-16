import type { RobotPermission } from '@/domains/User/remotes/users';

export type PermissionKind = 'view' | 'control';

// 조작은 조회가 있어야 가능: 조작을 켜면 조회도 켜고, 조회를 끄면 조작도 끔
export function setPermission(
  permission: RobotPermission,
  kind: PermissionKind,
  checked: boolean,
): RobotPermission {
  if (kind === 'view') {
    return { ...permission, can_view: checked, can_control: checked && permission.can_control };
  }
  return { ...permission, can_control: checked, can_view: checked || permission.can_view };
}

export function describePermissionChange(
  original: RobotPermission,
  current: RobotPermission,
): string | null {
  if (!original.can_control && current.can_control) return '조작 부여';
  if (original.can_view && !current.can_view) return '조회 해제';
  if (!original.can_view && current.can_view) return '조회 부여';
  if (original.can_control && !current.can_control) return '조작 해제';
  return null;
}
