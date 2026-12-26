import styled from '@emotion/styled';
import { useSuspenseQuery } from '@tanstack/react-query';
import { Icon } from '@/components/Icon/Icon';
import { Tag } from '@/components/Tag/Tag';
import { Tooltip } from '@/components/Tooltip/Tooltip';
import { roleLabels, roleTones } from '@/domains/Auth/constants/role';
import { authQuery } from '@/domains/Auth/hooks/authQuery';
import { roles, type Role } from '@/domains/Auth/remotes/auth';
import type { UserListItem } from '@/domains/User/remotes/users';
import { accountStatuses, getAccountStatus } from '@/domains/User/utils/accountStatus';
import {
  colors,
  focusRing,
  fontWeight,
  radius,
  space,
  strokeWeight,
  typography,
} from '@/styles/tokens';

const HEADER_HEIGHT = 48;
const HELP_ICON_SIZE = 14;
const INNER_RADIUS = radius.md - strokeWeight[1];
const ROW_HEIGHT = 64;
const SELECTED_BAR_WIDTH = 4;
// 역할·상태·마지막 로그인 열 너비. 좁으면 최소 px 유지, 넓으면 피그마 1920 비율로 나눔
const COLUMN_WIDTHS = ['max(88px, 17.5%)', 'max(112px, 20%)', 'max(96px, 21.5%)'];

const roleDescriptions: Record<Role, string> = {
  admin: '전체 기능 + 사용자 · 권한 관리, 알림 기준 수정',
  operator: '권한 받은 호기의 조회 · 원격 조작 · 경로 변경 · 작업 배정',
  viewer: '권한 받은 호기의 조회만 (조작 버튼 비활성)',
};

interface Props {
  users: UserListItem[];
  selectedId: number | null;
  onSelect: (id: number) => void;
}

export function UserTable({ users, selectedId, onSelect }: Props) {
  const { data: me } = useSuspenseQuery(authQuery.me());

  return (
    <Root>
      <Table>
        <colgroup>
          <col />
          <col />
          <col />
          <col />
        </colgroup>
        <thead>
          <tr>
            <th>이름 · 아이디</th>
            <th data-help>
              <HeaderWithHelp>
                역할
                <Tooltip label="역할 안내" trigger={<Icon name="info" size={HELP_ICON_SIZE} />}>
                  <RoleGuide>
                    {roles.map((role) => (
                      <div key={role}>
                        <dt>
                          <Tag tone={roleTones[role]}>{roleLabels[role]}</Tag>
                        </dt>
                        <dd>{roleDescriptions[role]}</dd>
                      </div>
                    ))}
                  </RoleGuide>
                  <RoleGuideNote>세부 기능은 백엔드와 정리 예정</RoleGuideNote>
                </Tooltip>
              </HeaderWithHelp>
            </th>
            <th data-help>
              <HeaderWithHelp>
                상태
                <Tooltip label="상태 안내" trigger={<Icon name="info" size={HELP_ICON_SIZE} />}>
                  <StatusGuide>잠김: 로그인 5회 실패 시 자동 잠금 · 해제는 관리자만</StatusGuide>
                </Tooltip>
              </HeaderWithHelp>
            </th>
            <th>마지막 로그인</th>
          </tr>
        </thead>
        <tbody>
          {users.length === 0 && (
            <EmptyRow>
              <td colSpan={4}>조건에 맞는 사용자가 없어요</td>
            </EmptyRow>
          )}
          {users.map((user) => {
            const selected = user.id === selectedId;
            const status = accountStatuses[getAccountStatus(user)];
            return (
              <tr
                key={user.id}
                data-selected={selected || undefined}
                onClick={() => onSelect(user.id)}
              >
                <td>
                  <NameButton type="button" aria-current={selected || undefined}>
                    <strong>
                      {user.name}
                      {user.id === me?.id && ' (나)'}
                    </strong>
                    <span>{user.username}</span>
                  </NameButton>
                </td>
                <td>
                  <Tag tone={roleTones[user.role]}>{roleLabels[user.role]}</Tag>
                </td>
                <td>
                  <Tag tone={status.tone}>{status.label}</Tag>
                </td>
                <LastLogin>{formatLastLogin(user.last_login_at)}</LastLogin>
              </tr>
            );
          })}
        </tbody>
      </Table>
    </Root>
  );
}

function formatLastLogin(value: string | null) {
  if (value === null) return '—';
  const date = new Date(value);
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(today.getDate() - 1);
  const time = timeFormat.format(date);

  if (isSameDay(date, today)) return `오늘 ${time}`;
  if (isSameDay(date, yesterday)) return `어제 ${time}`;
  return `${padTwo(date.getMonth() + 1)}/${padTwo(date.getDate())}`;
}

const timeFormat = new Intl.DateTimeFormat('ko-KR', {
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
});

function padTwo(value: number) {
  return String(value).padStart(2, '0');
}

function isSameDay(a: Date, b: Date) {
  return a.toDateString() === b.toDateString();
}

const Root = styled.div`
  border: ${strokeWeight[1]}px solid ${colors.border};
  border-radius: ${radius.md}px;
`;
const Table = styled.table`
  width: 100%;
  table-layout: fixed;
  border-collapse: collapse;
  ${typography.bodyMd};
  color: ${colors.text.primary};

  ${COLUMN_WIDTHS.map((width, index) => `col:nth-of-type(${index + 2}) { width: ${width}; }`).join(
    '\n',
  )}

  th,
  td {
    padding: 0 ${space[12]}px 0 ${space[16]}px;
    text-align: left;
    white-space: nowrap;
    overflow: hidden;
  }
  thead tr {
    height: ${HEADER_HEIGHT}px;
  }
  th {
    background: ${colors.bg.page};
    font-weight: ${fontWeight.semibold};
    color: ${colors.text.secondary};
  }
  th[data-help] {
    overflow: visible;
  }
  tr {
    border-bottom: ${strokeWeight[1]}px solid ${colors.border};
  }
  tbody tr {
    height: ${ROW_HEIGHT}px;
    cursor: pointer;
  }
  tbody tr:last-of-type {
    border-bottom: none;
  }
  tbody td {
    background: ${colors.bg.surface};
  }
  tbody tr:hover > td {
    background: ${colors.bg.page};
  }
  thead th:first-of-type {
    border-top-left-radius: ${INNER_RADIUS}px;
  }
  thead th:last-of-type {
    border-top-right-radius: ${INNER_RADIUS}px;
  }
  tbody tr:last-of-type > td:first-of-type {
    border-bottom-left-radius: ${INNER_RADIUS}px;
  }
  tbody tr:last-of-type > td:last-of-type {
    border-bottom-right-radius: ${INNER_RADIUS}px;
  }
  tbody tr:has(:focus-visible) {
    outline: ${focusRing.outline};
    outline-offset: -${strokeWeight[2]}px;
  }
  tbody tr[data-selected] > td {
    background: ${colors.brand.bg};
  }
  tbody tr[data-selected] > td:first-of-type {
    box-shadow: inset ${SELECTED_BAR_WIDTH}px 0 ${colors.brand.primary};
  }
`;
const NameButton = styled.button`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: ${space[4]}px;
  max-width: 100%;
  padding: 0;
  border: none;
  background: none;
  color: inherit;
  text-align: left;
  cursor: pointer;
  &:focus-visible {
    outline: none;
  }
  strong,
  span {
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  strong {
    ${typography.bodyMd};
    font-weight: ${fontWeight.semibold};
  }
  span {
    ${typography.caption};
    color: ${colors.text.secondary};
  }
`;
const LastLogin = styled.td`
  color: ${colors.text.secondary};
`;
const EmptyRow = styled.tr`
  && {
    cursor: default;
  }
  && > td {
    background: ${colors.bg.surface};
    text-align: center;
    color: ${colors.text.secondary};
  }
`;
const HeaderWithHelp = styled.span`
  display: inline-flex;
  align-items: center;
  gap: ${space[4]}px;
`;
const RoleGuide = styled.dl`
  display: flex;
  flex-direction: column;
  gap: ${space[12]}px;
  margin: 0;
  > div {
    display: flex;
    align-items: center;
    gap: ${space[12]}px;
  }
  dt {
    display: flex;
  }
  dd {
    margin: 0;
    color: ${colors.text.secondary};
    font-weight: ${fontWeight.regular};
  }
`;
const StatusGuide = styled.p`
  margin: 0;
  color: ${colors.text.secondary};
  font-weight: ${fontWeight.regular};
`;
const RoleGuideNote = styled.p`
  margin: ${space[12]}px 0 0;
  color: ${colors.text.secondary};
  font-weight: ${fontWeight.regular};
`;
