import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  getControlOwner,
  isHoldingControl,
  parseRobotState,
} from '../src/domains/Robot/remotes/robotState.ts';

test('mode와 control_holder를 읽는다', () => {
  assert.deepEqual(parseRobotState({ jetson_status: 1, control_holder: 'jisoo', mode: 'manual' }), {
    mode: 'manual',
    controlHolder: 'jisoo',
  });
});

test('control_holder가 null이면 아무도 안 쥔 상태', () => {
  assert.deepEqual(parseRobotState({ jetson_status: 0, control_holder: null, mode: 'switching' }), {
    mode: 'switching',
    controlHolder: null,
  });
});

for (const bad of [
  { jetson_status: 1, control_holder: null, mode: 'unknown' },
  { jetson_status: 1, control_holder: 42, mode: 'auto' },
  { jetson_status: 1, mode: 'auto' },
  { jetson_status: 1 },
  null,
]) {
  test(`형식이 틀리면 null: ${JSON.stringify(bad)}`, () => {
    assert.equal(parseRobotState(bad), null);
  });
}

test('조작 권한은 나 / 다른 사람 / 없음으로 나뉜다', () => {
  assert.equal(getControlOwner('jisoo', 'jisoo'), 'me');
  assert.equal(getControlOwner('sumin', 'jisoo'), 'other');
  assert.equal(getControlOwner(null, 'jisoo'), 'none');
  assert.equal(getControlOwner('sumin', undefined), 'other');
});

test('조작권은 내 이름이면 잡고, 다른 사람이면 놓치고, 없음이면 이전 상태를 유지한다', () => {
  assert.equal(isHoldingControl(false, 'jisoo', 'jisoo'), true);
  assert.equal(isHoldingControl(true, 'sumin', 'jisoo'), false);
  assert.equal(isHoldingControl(true, null, 'jisoo'), true);
  assert.equal(isHoldingControl(false, null, 'jisoo'), false);
});
