export const MAP_ID_PATTERN = /^[a-zA-Z0-9_-]{1,64}$/;

export interface MapMetadata {
  map_id: string;
  version: string;
  image_url: string;
  width: number;
  height: number;
  resolution: number;
  origin: { x: number; y: number; yaw: number };
  mode: 'trinary' | 'scale' | 'raw';
  negate: 0 | 1;
  occupied_thresh: number;
  free_thresh: number;
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value);
}

export function parseMapMetadata(value: unknown): MapMetadata {
  if (typeof value !== 'object' || value === null)
    throw new Error('지도 정보가 올바르지 않습니다.');
  const data = value as Partial<MapMetadata>;
  if (
    typeof data.map_id !== 'string' ||
    !MAP_ID_PATTERN.test(data.map_id) ||
    typeof data.version !== 'string' ||
    !/^[a-f0-9]{64}$/.test(data.version) ||
    typeof data.image_url !== 'string' ||
    !Number.isSafeInteger(data.width) ||
    !Number.isSafeInteger(data.height) ||
    typeof data.width !== 'number' ||
    data.width <= 0 ||
    typeof data.height !== 'number' ||
    data.height <= 0 ||
    !isFiniteNumber(data.resolution) ||
    data.resolution <= 0 ||
    typeof data.origin !== 'object' ||
    data.origin === null ||
    !isFiniteNumber(data.origin.x) ||
    !isFiniteNumber(data.origin.y) ||
    !isFiniteNumber(data.origin.yaw) ||
    !['trinary', 'scale', 'raw'].includes(data.mode ?? '') ||
    (data.negate !== 0 && data.negate !== 1) ||
    !isFiniteNumber(data.free_thresh) ||
    data.free_thresh < 0 ||
    !isFiniteNumber(data.occupied_thresh) ||
    data.occupied_thresh > 1 ||
    data.free_thresh >= data.occupied_thresh
  )
    throw new Error('지도 정보가 올바르지 않습니다.');
  return data as MapMetadata;
}
