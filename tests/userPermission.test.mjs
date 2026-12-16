import assert from 'node:assert/strict';
import { test } from 'node:test';
import { describePermissionChange, setPermission } from '../src/domains/User/utils/permission.ts';

const base = { robot_id: 'R-01', robot_name: '1호기', connected: true };
const none = { ...base, can_view: false, can_control: false };
const viewOnly = { ...base, can_view: true, can_control: false };
const full = { ...base, can_view: true, can_control: true };

test('조작을 켜면 조회도 함께 켜진다', () => {
  assert.deepEqual(setPermission(none, 'control', true), full);
});

test('조회를 끄면 조작도 함께 꺼진다', () => {
  assert.deepEqual(setPermission(full, 'view', false), none);
});

test('조작만 끄면 조회는 유지된다', () => {
  assert.deepEqual(setPermission(full, 'control', false), viewOnly);
});

test('조회를 켜도 조작은 켜지지 않는다', () => {
  assert.deepEqual(setPermission(none, 'view', true), viewOnly);
});

test('바뀐 권한을 한 문구로 설명한다', () => {
  assert.equal(describePermissionChange(full, viewOnly), '조작 해제');
  assert.equal(describePermissionChange(viewOnly, none), '조회 해제');
  assert.equal(describePermissionChange(full, none), '조회 해제');
  assert.equal(describePermissionChange(none, full), '조작 부여');
  assert.equal(describePermissionChange(none, viewOnly), '조회 부여');
  assert.equal(describePermissionChange(full, full), null);
});
