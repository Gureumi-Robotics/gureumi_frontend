export const MAP_ID_PATTERN = /^[a-zA-Z0-9_-]{1,64}$/;
const VERSION_PATTERN = /^[a-f0-9]{64}$/;

export interface MapDisplay {
  width: number;
  height: number;
  matrix: [number, number, number, number, number, number];
}

export const mapWarningCodes = [
  'SVG_MISSING',
  'SVG_SOURCE_MISMATCH',
  'SVG_INVALID',
  'SVG_READ_FAILED',
  'DISPLAY_ROTATION_SOURCE_MISMATCH',
  'DISPLAY_ROTATION_INVALID',
] as const;
export type MapWarningCode = (typeof mapWarningCodes)[number];
export type ClientWarningCode = MapWarningCode | 'SVG_LOAD_FAILED';

export const mapWarningMessages = {
  SVG_MISSING: 'SVG 도면이 없어 원본 지도를 표시합니다.',
  SVG_SOURCE_MISMATCH: 'SVG 도면과 지도 버전이 달라 원본 지도를 표시합니다.',
  SVG_INVALID: 'SVG 도면이 올바르지 않아 원본 지도를 표시합니다.',
  SVG_READ_FAILED: 'SVG 도면을 읽지 못해 원본 지도를 표시합니다.',
  DISPLAY_ROTATION_SOURCE_MISMATCH: '지도 표시 설정의 버전이 달라 기본 방향으로 표시합니다.',
  DISPLAY_ROTATION_INVALID: '지도 표시 설정을 읽지 못해 기본 방향으로 표시합니다.',
  SVG_LOAD_FAILED: 'SVG 지도를 불러오지 못해 원본 지도를 표시합니다.',
} as const satisfies Record<ClientWarningCode, string>;

export interface MapWarning {
  code: MapWarningCode;
  message: string;
}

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
  svg_url: string | null;
  svg_version: string | null;
  display: MapDisplay;
  warnings: MapWarning[];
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
    !VERSION_PATTERN.test(data.version) ||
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
  const display = data.display;
  if (
    !display ||
    !Number.isSafeInteger(display.width) ||
    display.width <= 0 ||
    !Number.isSafeInteger(display.height) ||
    display.height <= 0 ||
    !Array.isArray(display.matrix) ||
    display.matrix.length !== 6 ||
    !display.matrix.every(isFiniteNumber)
  )
    throw new Error('지도 표시 정보가 올바르지 않습니다.');
  const [a, b, c, d] = display.matrix;
  if (Math.abs(a * d - b * c) < Number.EPSILON) {
    throw new Error('지도 표시 행렬이 올바르지 않습니다.');
  }

  if (
    !Array.isArray(data.warnings) ||
    !data.warnings.every((warning: unknown) => {
      if (typeof warning !== 'object' || warning === null) return false;
      const item = warning as Partial<MapWarning>;
      return typeof item.code === 'string' && typeof item.message === 'string';
    })
  )
    throw new Error('지도 경고 정보가 올바르지 않습니다.');

  const hasNoSvg = data.svg_url === null && data.svg_version === null;
  const hasValidSvg =
    typeof data.svg_url === 'string' &&
    data.svg_url.trim().length > 0 &&
    typeof data.svg_version === 'string' &&
    VERSION_PATTERN.test(data.svg_version);
  if (!hasNoSvg && !hasValidSvg) {
    throw new Error('SVG 지도 정보가 올바르지 않습니다.');
  }

  return {
    ...data,
    warnings: data.warnings.filter(({ code }) => mapWarningCodes.includes(code)),
  } as MapMetadata;
}
