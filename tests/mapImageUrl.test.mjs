import assert from 'node:assert/strict';
import { test } from 'node:test';
import { resolveMapImageUrl } from '../src/domains/Map/utils/mapImageUrl.ts';

test('BE가 내려준 절대 URL의 API 접두 경로와 버전을 그대로 사용한다', () => {
  const image = 'https://example.com/api/maps/room/image.png?version=abc';
  assert.equal(
    resolveMapImageUrl(image, 'https://example.com/api', 'http://localhost:5174/control'),
    image,
  );
});

test('상대 이미지 URL은 FE가 아닌 API 서버를 기준으로 해석한다', () => {
  assert.equal(
    resolveMapImageUrl(
      '/api/maps/room/image.png?version=abc',
      'https://example.com/api',
      'http://localhost:5174/control',
    ),
    'https://example.com/api/maps/room/image.png?version=abc',
  );
});

test('동일 출처 API와 상대 baseURL도 지원한다', () => {
  assert.equal(
    resolveMapImageUrl(
      '/api/maps/room/image.png?version=abc',
      '/api',
      'https://example.com/control',
    ),
    'https://example.com/api/maps/room/image.png?version=abc',
  );
  assert.equal(
    resolveMapImageUrl(
      '/maps/room/image.png?version=abc',
      undefined,
      'https://example.com/control',
    ),
    'https://example.com/maps/room/image.png?version=abc',
  );
});

test('다른 출처, 비HTTP 주소, 자격 증명이 포함된 주소는 요청하지 않는다', () => {
  for (const image of [
    '',
    'https://other.example/maps/room.png',
    '//other.example/map.png',
    'data:image/png,abc',
    'javascript:alert(1)',
    'https://user:password@example.com/map.png',
  ]) {
    assert.throws(() =>
      resolveMapImageUrl(image, 'https://example.com/api', 'http://localhost:5174/control'),
    );
  }
});
