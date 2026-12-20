import assert from 'node:assert/strict';
import { test } from 'node:test';
import { connectRobotStatusSocket } from '../src/domains/Robot/remotes/robotStatusSocket.ts';

function setup(t) {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  t.mock.method(console, 'log', () => {});
  const sockets = [];
  class FakeSocket {
    constructor(url) {
      this.url = url;
      sockets.push(this);
    }
    close() {}
  }
  t.mock.property(globalThis, 'WebSocket', FakeSocket);
  const statuses = [];
  const disconnect = connectRobotStatusSocket(
    'ws://test/ws/robot-status',
    () => {},
    (s) => statuses.push(s),
    () => {},
  );
  t.after(disconnect);
  return { sockets, statuses };
}

test('connects to the given url', (t) => {
  const { sockets } = setup(t);
  assert.equal(sockets[0].url, 'ws://test/ws/robot-status');
});

test('closing with 1008 reports unauthorized and stops reconnecting', (t) => {
  const { sockets, statuses } = setup(t);
  sockets[0].onclose({ code: 1008 });
  t.mock.timers.tick(10000);
  assert.equal(sockets.length, 1);
  assert.deepEqual(statuses, ['unauthorized']);
});

test('other close codes reconnect after 3 seconds', (t) => {
  const { sockets, statuses } = setup(t);
  sockets[0].onclose({ code: 1006 });
  t.mock.timers.tick(2999);
  assert.equal(sockets.length, 1);
  t.mock.timers.tick(1);
  assert.equal(sockets.length, 2);
  sockets[1].onopen();
  assert.deepEqual(statuses, ['reconnecting', 'connected']);
});
