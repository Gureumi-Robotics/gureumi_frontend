import assert from 'node:assert/strict';
import { test } from 'node:test';
import axios, { AxiosError } from 'axios';
import { fetchMap } from '../src/domains/Map/remotes/mapRequest.ts';

function setup(t, { failures = [], decode, width = 80, type = 'image/png' } = {}) {
  const requests = [];
  let metadataCount = 0;
  let imageCount = 0;
  const controller = new AbortController();
  const client = axios.create({
    baseURL: 'https://api.example.com',
    adapter: async (config) => {
      requests.push(config.url);
      let data;
      if (config.url === '/maps/room') {
        metadataCount += 1;
        const version = (metadataCount === 1 ? 'a' : 'b').repeat(64);
        data = {
          map_id: 'room',
          version,
          image_url: `/maps/room/image.png?version=${version}`,
          width: 80,
          height: 95,
          resolution: 0.05,
          origin: { x: 0, y: 0, yaw: 0 },
          mode: 'trinary',
          negate: 0,
          occupied_thresh: 0.65,
          free_thresh: 0.25,
          svg_url: null,
          svg_version: null,
          display: { width: 95, height: 80, matrix: [0, 1, -1, 0, 95, 0] },
          warnings: [],
        };
      } else {
        const status = failures[imageCount++];
        if (status) {
          throw new AxiosError('Request failed', undefined, config, undefined, {
            status,
            config,
            headers: {},
            statusText: 'Error',
            data: {},
          });
        }
        data = new Blob(['image'], { type });
      }
      return { data, status: 200, statusText: 'OK', headers: {}, config };
    },
  });

  class FakeFileReader {
    result = 'data:image/png;base64,aW1hZ2U=';
    readAsDataURL() {
      this.onload();
    }
  }
  class FakeImage {
    naturalWidth = width;
    naturalHeight = 95;
    async decode() {
      await decode?.(controller);
    }
  }
  for (const [name, value] of Object.entries({ FileReader: FakeFileReader, Image: FakeImage })) {
    const original = Object.getOwnPropertyDescriptor(globalThis, name);
    Object.defineProperty(globalThis, name, { configurable: true, value });
    t.after(() => {
      if (original) Object.defineProperty(globalThis, name, original);
      else delete globalThis[name];
    });
  }
  return {
    requests,
    run: () => fetchMap(client, 'room', controller.signal, 'https://web.example.com/control'),
  };
}

test('이미지 버전이 바뀌면 메타데이터부터 다시 읽고 새 이미지 URL을 사용한다', async (t) => {
  const { run, requests } = setup(t, { failures: [409] });
  const result = await run();
  assert.equal(result.metadata.version, 'b'.repeat(64));
  assert.equal(result.imageSrc, 'data:image/png;base64,aW1hZ2U=');
  assert.deepEqual(requests, [
    '/maps/room',
    `https://api.example.com/maps/room/image.png?version=${'a'.repeat(64)}`,
    '/maps/room',
    `https://api.example.com/maps/room/image.png?version=${'b'.repeat(64)}`,
  ]);
});

test('두 번째 이미지도 409이면 재조회를 반복하지 않는다', async (t) => {
  const { run, requests } = setup(t, { failures: [409, 409] });
  await assert.rejects(run, (error) => error.response?.status === 409);
  assert.equal(requests.length, 4);
});

test('409 이외의 요청 실패는 재조회하지 않는다', async (t) => {
  const { run, requests } = setup(t, { failures: [500] });
  await assert.rejects(run, (error) => error.response?.status === 500);
  assert.equal(requests.length, 2);
});

test('PNG가 아닌 응답은 이미지로 표시하지 않는다', async (t) => {
  const { run } = setup(t, { type: 'text/html' });
  await assert.rejects(run, { message: '지도 이미지 형식이 올바르지 않습니다.' });
});

test('손상된 PNG의 브라우저 오류는 한국어 메시지로 표시한다', async (t) => {
  const { run } = setup(t, {
    decode: () => {
      throw new DOMException('The source image cannot be decoded.', 'EncodingError');
    },
  });
  await assert.rejects(run, { message: '지도 이미지를 읽을 수 없습니다.' });
});

test('이미지 크기가 메타데이터와 다르면 거절한다', async (t) => {
  const { run } = setup(t, { width: 81 });
  await assert.rejects(run, { message: '지도 이미지 크기가 지도 정보와 일치하지 않습니다.' });
});

test('해독 중 취소된 요청은 이미지 오류로 바꾸지 않는다', async (t) => {
  const { run } = setup(t, {
    decode: (controller) => {
      controller.abort();
      throw new DOMException('The source image cannot be decoded.', 'EncodingError');
    },
  });
  await assert.rejects(run, { name: 'AbortError' });
});
