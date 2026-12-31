import assert from 'node:assert/strict';
import { test } from 'node:test';
import { parseMapMetadata } from '@/domains/Map/remotes/mapMetadata.ts';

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
  svg_url: null,
  svg_version: null,
  display: { width: 95, height: 80, matrix: [0, 1, -1, 0, 95, 0] },
  warnings: [],
};

test('유효한 지도 메타데이터는 읽고 잘못된 좌표, 버전, 크기는 거절한다', () => {
  assert.deepEqual(parseMapMetadata(metadata), metadata);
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

test('SVG 정보와 표시 행렬, 경고를 검증한다', () => {
  const withSvg = {
    ...metadata,
    svg_url: '/maps/room/map.svg?version=' + 'b'.repeat(64),
    svg_version: 'b'.repeat(64),
  };
  assert.deepEqual(parseMapMetadata(withSvg), withSvg);
  for (const invalid of [
    { ...metadata, display: null },
    { ...metadata, display: { ...metadata.display, width: 0 } },
    { ...metadata, display: { ...metadata.display, matrix: [0, 1, -1, 0, 95] } },
    { ...metadata, display: { ...metadata.display, matrix: [0, 1, -1, 0, Infinity, 0] } },
    { ...metadata, display: { ...metadata.display, matrix: [0, 0, 0, 0, 0, 0] } },
    { ...metadata, svg_url: '/maps/room/map.svg' },
    { ...withSvg, svg_version: 'wrong' },
    { ...metadata, warnings: [{ code: 1, message: 'invalid code' }] },
    { ...metadata, warnings: [{ code: 'SVG_MISSING', message: null }] },
    { ...metadata, warnings: [null] },
  ])
    assert.throws(() => parseMapMetadata(invalid));
  assert.equal(
    parseMapMetadata({ ...metadata, warnings: [{ code: 'SVG_MISSING', message: 'no svg' }] })
      .warnings[0].code,
    'SVG_MISSING',
  );
});

test('회전 설정 경고와 임의 각도 표시 행렬을 허용한다', () => {
  const value = {
    ...metadata,
    display: { width: 105, height: 90, matrix: [0.1, 0.99, -0.99, 0.1, 95, 0] },
    warnings: [
      { code: 'DISPLAY_ROTATION_SOURCE_MISMATCH', message: '기본 방향 표시' },
      { code: 'DISPLAY_ROTATION_INVALID', message: '설정 오류' },
    ],
  };
  assert.deepEqual(parseMapMetadata(value), value);
});

test('모르는 경고 코드는 제외하고 지도 정보와 알려진 경고는 유지한다', () => {
  const known = { code: 'SVG_MISSING', message: 'no svg' };
  const unknown = { code: 'NEW_CODE', message: 'new server warning' };
  const clientOnly = { code: 'SVG_LOAD_FAILED', message: 'client only' };
  for (const image of [
    { svg_url: null, svg_version: null },
    { svg_url: '/maps/room/map.svg', svg_version: 'b'.repeat(64) },
  ]) {
    const value = { ...metadata, ...image, warnings: [unknown, known, clientOnly] };
    assert.deepEqual(parseMapMetadata(value), { ...value, warnings: [known] });
    assert.deepEqual(value.warnings, [unknown, known, clientOnly]);
  }
  assert.deepEqual(parseMapMetadata({ ...metadata, warnings: [unknown] }), metadata);
});
