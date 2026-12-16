import { useId } from 'react';
import styled from '@emotion/styled';
import { Checkbox } from '@/components/Checkbox/Checkbox';
import { Icon } from '@/components/Icon/Icon';
import { Tag } from '@/components/Tag/Tag';
import type { RobotPermission } from '@/domains/User/remotes/users';
import {
  describePermissionChange,
  setPermission,
  type PermissionKind,
} from '@/domains/User/utils/permission';
import {
  colors,
  fontWeight,
  iconSize,
  radius,
  space,
  strokeWeight,
  typography,
} from '@/styles/tokens';

const HEADER_HEIGHT = 48;
const HEADING_HEIGHT = parseInt(typography.caption.lineHeight) + space[4] * 2 + strokeWeight[1] * 2;
const ROW_HEIGHT = 56;
const COLUMN_WIDTHS = { wide: [128, 88, 88], compact: [104, 72, 72] } as const;
const COMPACT_MAX_WIDTH = 440;

const permissionLabels: Record<PermissionKind, string> = { view: '조회', control: '조작' };
const permissionKeys = { view: 'can_view', control: 'can_control' } as const;

const pendingNotes = [
  { tag: '미정', text: '새 호기 등록 시 기존 사용자에게 줄 기본 권한' },
  { tag: '추후', text: '권한 변경 관리자 승인 절차 (핵심 기능 이후)' },
  { tag: '백엔드', text: '호기 등록 · 장비 구성은 백엔드에서 관리, 웹은 조회만' },
];

interface Props {
  original: RobotPermission[];
  value: RobotPermission[];
  onChange: (value: RobotPermission[]) => void;
}

export function RobotPermissionSection({ original, value, onChange }: Props) {
  const titleId = useId();
  const changes = value.map((permission, index) =>
    describePermissionChange(original[index], permission),
  );
  const changeCount = changes.filter((change) => change !== null).length;

  const changeOne = (robotId: string, kind: PermissionKind, checked: boolean) =>
    onChange(
      value.map((permission) =>
        permission.robot_id === robotId ? setPermission(permission, kind, checked) : permission,
      ),
    );
  const changeAll = (kind: PermissionKind, checked: boolean) =>
    onChange(value.map((permission) => setPermission(permission, kind, checked)));

  return (
    <Root aria-labelledby={titleId}>
      <Heading>
        <h3 id={titleId}>호기별 권한</h3>
        {changeCount > 0 && <Tag tone="warning">변경 {changeCount}건</Tag>}
      </Heading>
      <TableWrap>
        <Table>
          <colgroup>
            <col />
            <col />
            <col />
            <col />
          </colgroup>
          <thead>
            <tr>
              <th>호기</th>
              <th>현재 상태</th>
              {(['view', 'control'] as const).map((kind) => {
                const checkedCount = value.filter(
                  (permission) => permission[permissionKeys[kind]],
                ).length;
                return (
                  <th key={kind}>
                    <CheckLabel>
                      <Checkbox
                        aria-label={`전체 ${permissionLabels[kind]} 권한`}
                        checked={value.length > 0 && checkedCount === value.length}
                        indeterminate={checkedCount > 0 && checkedCount < value.length}
                        onChange={(checked) => changeAll(kind, checked)}
                      />
                      {permissionLabels[kind]}
                    </CheckLabel>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {value.map((permission, index) => (
              <tr key={permission.robot_id} data-changed={changes[index] ? true : undefined}>
                <td>
                  <RobotName>
                    <strong>{permission.robot_name}</strong>
                    <span>
                      {permission.robot_id}
                      {changes[index] && <Changed>· {changes[index]} (저장 전)</Changed>}
                    </span>
                  </RobotName>
                </td>
                <td>
                  <Tag tone={permission.connected ? 'success' : 'error'}>
                    {permission.connected ? '연결됨' : '연결 끊김'}
                  </Tag>
                </td>
                <td>
                  <Checkbox
                    aria-label={`${permission.robot_name} 조회 권한`}
                    checked={permission.can_view}
                    onChange={(checked) => changeOne(permission.robot_id, 'view', checked)}
                  />
                </td>
                <td>
                  <Checkbox
                    aria-label={`${permission.robot_name} 조작 권한`}
                    checked={permission.can_control}
                    disabled={!permission.can_view}
                    onChange={(checked) => changeOne(permission.robot_id, 'control', checked)}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </TableWrap>
      <Rules>
        <strong>
          <Icon name="info" size={iconSize.sm} />
          권한 규칙
        </strong>
        <p>
          조회: 해당 호기를 목록 · 지도 · 로그에서 볼 수 있어요. 조회가 없으면 모든 화면에서
          숨겨집니다.
        </p>
        <p>
          조작: 원격 조작 · 모드·속도 변경 · 경로 변경 · 작업 배정. 조회 권한이 있어야 켤 수 있어요.
        </p>
      </Rules>
      <Notes>
        {pendingNotes.map((note) => (
          <li key={note.tag}>
            <Tag tone="pending">{note.tag}</Tag>
            {note.text}
          </li>
        ))}
      </Notes>
    </Root>
  );
}

const Root = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${space[16]}px;
`;
const Heading = styled.div`
  display: flex;
  align-items: center;
  min-height: ${HEADING_HEIGHT}px;
  gap: ${space[8]}px;
  h3 {
    flex: 1;
    margin: 0;
    ${typography.bodyLg};
    font-weight: ${fontWeight.semibold};
    color: ${colors.text.primary};
  }
`;
const TableWrap = styled.div`
  container-type: inline-size;
  overflow: hidden;
  border: ${strokeWeight[1]}px solid ${colors.border};
  border-radius: ${radius.md}px;
`;
const Table = styled.table`
  width: 100%;
  table-layout: fixed;
  border-collapse: collapse;
  ${typography.bodyMd};
  color: ${colors.text.primary};

  ${COLUMN_WIDTHS.wide
    .map((width, index) => `col:nth-of-type(${index + 2}) { width: ${width}px; }`)
    .join('\n')}
  @container (max-width: ${COMPACT_MAX_WIDTH}px) {
    ${COLUMN_WIDTHS.compact
      .map((width, index) => `col:nth-of-type(${index + 2}) { width: ${width}px; }`)
      .join('\n')}
  }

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
  tr {
    border-bottom: ${strokeWeight[1]}px solid ${colors.border};
  }
  tbody tr {
    height: ${ROW_HEIGHT}px;
    background: ${colors.bg.surface};
  }
  tbody tr:last-of-type {
    border-bottom: none;
  }
  tbody tr[data-changed] {
    background: ${colors.warning.bg};
  }
`;
const CheckLabel = styled.span`
  display: inline-flex;
  align-items: center;
  gap: ${space[8]}px;
`;
const RobotName = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${space[4]}px;
  strong {
    font-weight: ${fontWeight.semibold};
  }
  span {
    display: flex;
    gap: ${space[8]}px;
    ${typography.caption};
    color: ${colors.text.secondary};
  }
`;
const Changed = styled.em`
  font-style: normal;
  font-weight: ${fontWeight.medium};
  color: ${colors.warning.fg};
`;
const Rules = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${space[4]}px;
  padding: ${space[12]}px ${space[16]}px;
  border: ${strokeWeight[1]}px solid ${colors.brand.border};
  border-radius: ${radius.md}px;
  background: ${colors.brand.bg};
  strong {
    display: flex;
    align-items: center;
    gap: ${space[8]}px;
    ${typography.bodyMd};
    font-weight: ${fontWeight.semibold};
    color: ${colors.brand.primary};
  }
  p {
    margin: 0;
    ${typography.caption};
    color: ${colors.text.primary};
  }
`;
const Notes = styled.ul`
  display: flex;
  flex-direction: column;
  gap: ${space[8]}px;
  margin: 0;
  padding: 0;
  list-style: none;
  li {
    display: flex;
    align-items: center;
    gap: ${space[8]}px;
    ${typography.caption};
    color: ${colors.text.secondary};
  }
`;
