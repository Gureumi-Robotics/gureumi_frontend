import assert from 'node:assert/strict';
import { test } from 'node:test';
import axios, { AxiosError } from 'axios';
import { fetchMap, getMapErrorMessage } from '@/domains/Map/remotes/mapRequest.ts';

function setup(
  t,
  {
    failures = [],
    decode,
    width = 80,
    type = 'image/png',
    svg = false,
    svgFailures = [],
    svgType = 'image/svg+xml',
    svgWidth = 80,
    svgDecode,
    svgUrl,
  } = {},
) {
  const requests = [];
  let metadataCount = 0;
  let imageCount = 0;
  let svgCount = 0;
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
          svg_url: svg
            ? (svgUrl ??
              `/maps/room/map.svg?version=${(metadataCount === 1 ? 'c' : 'd').repeat(64)}`)
            : null,
          svg_version: svg ? (metadataCount === 1 ? 'c' : 'd').repeat(64) : null,
          display: { width: 95, height: 80, matrix: [0, 1, -1, 0, 95, 0] },
          warnings: svg ? [] : [{ code: 'SVG_MISSING', message: 'no svg' }],
        };
      } else {
        const isSvg = config.url.includes('/map.svg');
        const status = isSvg ? svgFailures[svgCount++] : failures[imageCount++];
        if (status) {
          throw new AxiosError('Request failed', undefined, config, undefined, {
            status,
            config,
            headers: {},
            statusText: 'Error',
            data: {},
          });
        }
        data = new Blob(['image'], { type: isSvg ? svgType : type });
      }
      return { data, status: 200, statusText: 'OK', headers: {}, config };
    },
  });

  class FakeFileReader {
    result = 'data:image/png;base64,aW1hZ2U=';
    readAsDataURL(blob) {
      this.result = `data:${blob.type};base64,aW1hZ2U=`;
      this.onload();
    }
  }
  class FakeImage {
    get naturalWidth() {
      return this.src?.includes('svg+xml') ? svgWidth : width;
    }
    naturalHeight = 95;
    async decode() {
      if (this.src?.includes('svg+xml')) await svgDecode?.(controller);
      else await decode?.(controller);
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

test('SVG가 정상이면 PNG 요청과 해독 없이 표시하고 BE 행렬을 유지한다', async (t) => {
  const { run, requests } = setup(t, {
    svg: true,
    failures: [500],
    decode: () => {
      throw new Error('PNG must not be decoded');
    },
  });
  const result = await run();
  assert.equal(result.imageSrc, 'data:image/svg+xml;base64,aW1hZ2U=');
  assert.equal(result.imageFormat, 'svg');
  assert.equal(result.svgText, 'image');
  assert.deepEqual(result.metadata.display.matrix, [0, 1, -1, 0, 95, 0]);
  assert.deepEqual(result.warnings, []);
  assert.equal(requests.length, 2);
  assert.ok(requests[1].includes('/map.svg'));
  assert.ok(!requests.some((url) => url.includes('/image.png')));
});

test('서버가 SVG를 제외하면 PNG와 경고를 반환하고 SVG는 요청하지 않는다', async (t) => {
  const { run, requests } = setup(t);
  const result = await run();
  assert.equal(result.imageFormat, 'png');
  assert.equal(result.svgText, undefined);
  assert.equal(result.imageSrc, 'data:image/png;base64,aW1hZ2U=');
  assert.deepEqual(result.warnings, ['SVG_MISSING']);
  assert.equal(requests.length, 2);
});

for (const status of [404, 500]) {
  test(`SVG ${status} 오류는 지도 전체 오류 대신 PNG로 대체한다`, async (t) => {
    const { run, requests } = setup(t, { svg: true, svgFailures: [status] });
    const result = await run();
    assert.equal(result.imageFormat, 'png');
    assert.equal(result.imageSrc, 'data:image/png;base64,aW1hZ2U=');
    assert.deepEqual(result.warnings, ['SVG_LOAD_FAILED']);
    assert.equal(requests.length, 3);
  });
}

test('SVG 409는 메타데이터부터 한 번만 다시 조회한다', async (t) => {
  const { run, requests } = setup(t, { svg: true, svgFailures: [409] });
  const result = await run();
  assert.equal(result.metadata.version, 'b'.repeat(64));
  assert.equal(result.metadata.svg_version, 'd'.repeat(64));
  assert.equal(result.imageFormat, 'svg');
  assert.equal(requests.filter((url) => url === '/maps/room').length, 2);
});

test('SVG 409가 반복되면 PNG로 대체하고 재조회를 끝낸다', async (t) => {
  const { run, requests } = setup(t, { svg: true, svgFailures: [409, 409] });
  const result = await run();
  assert.equal(result.imageFormat, 'png');
  assert.equal(result.imageSrc, 'data:image/png;base64,aW1hZ2U=');
  assert.deepEqual(result.warnings, ['SVG_LOAD_FAILED']);
  assert.equal(requests.length, 5);
});

test('SVG MIME이 다르거나 이미지 크기가 다르면 PNG로 대체한다', async (t) => {
  for (const options of [{ svgType: 'text/html' }, { svgWidth: 81 }]) {
    const { run } = setup(t, { svg: true, ...options });
    const result = await run();
    assert.equal(result.imageFormat, 'png');
    assert.equal(result.imageSrc, 'data:image/png;base64,aW1hZ2U=');
    assert.deepEqual(result.warnings, ['SVG_LOAD_FAILED']);
  }
});

test('SVG 브라우저 해독 실패는 PNG로 대체한다', async (t) => {
  const { run } = setup(t, {
    svg: true,
    svgDecode: () => {
      throw new Error('broken SVG');
    },
  });
  const result = await run();
  assert.equal(result.imageFormat, 'png');
  assert.equal(result.imageSrc, 'data:image/png;base64,aW1hZ2U=');
  assert.deepEqual(result.warnings, ['SVG_LOAD_FAILED']);
});

test('SVG 요청 취소를 PNG 대체 성공으로 바꾸지 않는다', async (t) => {
  const { run } = setup(t, { svg: true, svgDecode: (controller) => controller.abort() });
  await assert.rejects(run, (error) => error.name === 'AbortError');
});

test('다른 출처의 SVG URL에는 인증된 요청을 보내지 않는다', async (t) => {
  const { run, requests } = setup(t, {
    svg: true,
    svgUrl: 'https://other.example.com/maps/room/map.svg',
  });
  const result = await run();
  assert.equal(result.imageFormat, 'png');
  assert.equal(result.imageSrc, 'data:image/png;base64,aW1hZ2U=');
  assert.deepEqual(result.warnings, ['SVG_LOAD_FAILED']);
  assert.equal(requests.length, 2);
});

for (const failures of [[401], [409, 401]]) {
  test(`SVG 인증 오류 ${failures.join(' → ')}는 PNG 대체로 숨기지 않는다`, async (t) => {
    const { run, requests } = setup(t, { svg: true, svgFailures: failures });
    await assert.rejects(run, (error) => {
      assert.equal(error.response?.status, 401);
      assert.equal(getMapErrorMessage(error), '로그인이 만료되었습니다. 다시 로그인해 주세요.');
      return true;
    });
    assert.equal(requests.filter((url) => url === '/maps/room').length, failures.length);
  });
}
