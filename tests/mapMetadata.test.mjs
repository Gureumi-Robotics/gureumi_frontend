import assert from 'node:assert/strict';
import { test } from 'node:test';
import { parseMapMetadata } from '../src/domains/Map/remotes/mapMetadata.ts';

const metadata = {
  map_id: 'room',
  version: 'a'.repeat(64),
  image_url: '/maps/room/image.png',
  width: 80,
  height: 95,
  resolution: 0.05,
  origin: { x: -0.5, y: -3.5, yaw: 0 },
  mode: 'trinary',
  negate: 0,
  occupied_thresh: 0.65,
  free_thresh: 0.25,
};

test('유효한 지도 메타데이터는 읽고 잘못된 좌표, 버전, 크기는 거절한다', () => {
  assert.equal(parseMapMetadata(metadata), metadata);
  for (const value of [
    null,
    {},
    { ...metadata, width: 0 },
    { ...metadata, width: 1.5 },
    { ...metadata, width: Infinity },
    { ...metadata, height: NaN },
    { ...metadata, width: '80' },
    { ...metadata, height: undefined },
    { ...metadata, map_id: '../room' },
    { ...metadata, resolution: NaN },
    { ...metadata, origin: null },
    { ...metadata, origin: { x: 0, y: Infinity, yaw: 0 } },
    { ...metadata, version: 'invalid' },
    { ...metadata, free_thresh: 0.7 },
  ]) {
    assert.throws(() => parseMapMetadata(value));
  }
});
