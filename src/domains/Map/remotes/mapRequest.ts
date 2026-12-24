import { isAxiosError, type AxiosInstance } from 'axios';
import { resolveMapImageUrl } from '@/domains/Map/utils/mapImageUrl.ts';
import {
  MAP_ID_PATTERN,
  parseMapMetadata,
  type MapMetadata,
  type ClientWarningCode,
} from '@/domains/Map/remotes/mapMetadata.ts';

const SVG_REQUEST_TIMEOUT_MS = 5_000;

function readImage(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(new Error('지도 이미지를 읽을 수 없습니다.'));
    reader.readAsDataURL(blob);
  });
}

export interface MapResult {
  metadata: MapMetadata;
  imageSrc: string;
  imageFormat: 'svg' | 'png';
  svgText?: string;
  warnings: ClientWarningCode[];
}

async function loadImage(
  client: AxiosInstance,
  url: string,
  mime: 'image/png' | 'image/svg+xml',
  metadata: MapMetadata,
  signal: AbortSignal,
  pageUrl: string,
) {
  const imageUrl = resolveMapImageUrl(url, client.defaults.baseURL, pageUrl);
  const image = await client.get<Blob>(imageUrl, {
    signal,
    responseType: 'blob',
    ...(mime === 'image/svg+xml' ? { timeout: SVG_REQUEST_TIMEOUT_MS } : {}),
  });
  if (image.data.type.split(';')[0] !== mime)
    throw new Error('지도 이미지 형식이 올바르지 않습니다.');
  const src = await readImage(image.data);
  const decoded = new Image();
  decoded.src = src;
  try {
    await decoded.decode();
  } catch {
    signal.throwIfAborted();
    throw new Error('지도 이미지를 읽을 수 없습니다.');
  }
  if (decoded.naturalWidth !== metadata.width || decoded.naturalHeight !== metadata.height) {
    throw new Error('지도 이미지 크기가 지도 정보와 일치하지 않습니다.');
  }
  const text = mime === 'image/svg+xml' ? await image.data.text() : undefined;
  signal.throwIfAborted();
  return { src, text };
}

async function requestMap(
  client: AxiosInstance,
  mapId: string,
  signal: AbortSignal,
  pageUrl: string,
  onSvgConflict: 'throw' | 'fallback',
): Promise<MapResult> {
  const { data } = await client.get<unknown>(`/maps/${mapId}`, { signal });
  const metadata = parseMapMetadata(data);
  if (metadata.map_id !== mapId) throw new Error('요청한 지도와 응답 정보가 다릅니다.');
  const warnings: MapResult['warnings'] = metadata.warnings.map(({ code }) => code);
  if (metadata.svg_url) {
    try {
      const svg = await loadImage(
        client,
        metadata.svg_url,
        'image/svg+xml',
        metadata,
        signal,
        pageUrl,
      );
      return { metadata, imageSrc: svg.src, imageFormat: 'svg', svgText: svg.text, warnings };
    } catch (error) {
      signal.throwIfAborted();
      if (
        isAxiosError(error) &&
        (error.response?.status === 401 ||
          (onSvgConflict === 'throw' && error.response?.status === 409))
      )
        throw error;
      warnings.push('SVG_LOAD_FAILED');
    }
  }
  const png = await loadImage(client, metadata.image_url, 'image/png', metadata, signal, pageUrl);
  return { metadata, imageSrc: png.src, imageFormat: 'png', warnings };
}

export async function fetchMap(
  client: AxiosInstance,
  mapId: string,
  signal: AbortSignal,
  pageUrl: string,
) {
  if (!MAP_ID_PATTERN.test(mapId)) throw new Error('지도 ID가 올바르지 않습니다.');
  try {
    return await requestMap(client, mapId, signal, pageUrl, 'throw');
  } catch (error) {
    if (!isAxiosError(error) || error.response?.status !== 409) throw error;
    return requestMap(client, mapId, signal, pageUrl, 'fallback');
  }
}

export function getMapErrorMessage(error: unknown): string {
  if (isAxiosError(error)) {
    if (error.response?.status === 404) return '등록된 지도가 없습니다.';
    if (error.response?.status === 401) return '로그인이 만료되었습니다. 다시 로그인해 주세요.';
    if (error.response?.status === 409) return '지도가 변경되었습니다. 다시 불러와 주세요.';
    if (!error.response) return '서버에 연결할 수 없습니다. 연결 상태를 확인해 주세요.';
    return '지도를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.';
  }
  return error instanceof Error ? error.message : '지도를 불러오지 못했습니다.';
}
