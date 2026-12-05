import assert from 'node:assert/strict';
import { test } from 'node:test';
import { connectRobotCommandSocket } from '../src/domains/Robot/remotes/robotCommandSocket.ts';

function setup(t) {
  t.mock.timers.enable({ apis: ['setInterval', 'setTimeout'] });
  const sockets = [];
  class FakeSocket {
    static OPEN = 1;
    readyState = 1;
    bufferedAmount = 0;
    messages = [];
    constructor() {
      sockets.push(this);
    }
    send(message) {
      this.messages.push(JSON.parse(message).command);
    }
    close() {
      this.readyState = 3;
    }
  }
  t.mock.property(globalThis, 'WebSocket', FakeSocket);
  const movement = [];
  const statuses = [];
  const controller = connectRobotCommandSocket(
    'ws://test',
    (s) => statuses.push(s),
    (c) => movement.push(c),
  );
  t.after(() => controller.disconnect());
  return { controller, sockets, movement, statuses, socket: sockets[0] };
}

for (const command of [
  'forward',
  'forward_left',
  'forward_right',
  'backward',
  'backward_left',
  'backward_right',
]) {
  test(`${command}: sends while held and stops after release`, (t) => {
    const { controller, socket, movement } = setup(t);
    controller.start(command);
    t.mock.timers.tick(300);
    assert.deepEqual(socket.messages, Array(4).fill(command));
    controller.stop();
    t.mock.timers.tick(1000);
    assert.deepEqual(socket.messages, [...Array(4).fill(command), 'stop']);
    assert.equal(movement.at(-1), null);
  });
}

test('changing direction replaces the previous repeat timer', (t) => {
  const { controller, socket } = setup(t);
  controller.start('forward');
  t.mock.timers.tick(100);
  controller.start('backward_left');
  t.mock.timers.tick(200);
  assert.deepEqual(socket.messages, [
    'forward',
    'forward',
    'backward_left',
    'backward_left',
    'backward_left',
  ]);
});

test('backpressure stops repeating until a new press', (t) => {
  const { controller, socket, movement } = setup(t);
  controller.start('forward');
  socket.bufferedAmount = 1;
  t.mock.timers.tick(100);
  socket.bufferedAmount = 0;
  t.mock.timers.tick(1000);
  assert.deepEqual(socket.messages, ['forward']);
  assert.equal(movement.at(-1), null);
});

test('reconnection never resumes movement automatically', (t) => {
  const { controller, socket, sockets, statuses } = setup(t);
  controller.start('backward');
  socket.readyState = 3;
  socket.onclose({ code: 1006 });
  t.mock.timers.tick(3000);
  assert.equal(sockets.length, 2);
  sockets[1].onopen();
  t.mock.timers.tick(1000);
  assert.deepEqual(socket.messages, ['backward']);
  assert.deepEqual(sockets[1].messages, []);
  assert.deepEqual(statuses, ['reconnecting', 'connected']);
});

test('closing with 1008 reports unauthorized and stops reconnecting', (t) => {
  const { socket, sockets, statuses } = setup(t);
  socket.onclose({ code: 1008 });
  t.mock.timers.tick(10000);
  assert.equal(sockets.length, 1);
  assert.deepEqual(statuses, ['unauthorized']);
});

test('send errors and disconnect both clear repeating commands', (t) => {
  const { controller, socket, movement } = setup(t);
  controller.start('forward');
  socket.send = () => {
    throw new Error('closed');
  };
  t.mock.timers.tick(100);
  assert.equal(movement.at(-1), null);
  controller.stop();
  controller.disconnect();
  t.mock.timers.tick(4000);
  assert.deepEqual(socket.messages, ['forward']);
});
