import type { MapDisplay } from '@/domains/Map/remotes/mapMetadata.ts';

export type Point = readonly [number, number];

export interface WallBox {
  x: number;
  z: number;
  length: number;
  rotationY: number;
}

export const MAP_ROLE = { floor: 'floor', wall: 'wall', obstacle: 'obstacle' } as const;
export const CAMERA_DIRECTION = [1, 1, 1] as const;

const CAMERA_ELEVATION_SIN = CAMERA_DIRECTION[1] / Math.hypot(...CAMERA_DIRECTION);
const FIT_MARGIN = 0.9;

export function hasMapModel(svgText: string | undefined): svgText is string {
  const hasRole = (role: string) => !!svgText?.includes(` data-role="${role}"`);
  return hasRole(MAP_ROLE.floor) && hasRole(MAP_ROLE.wall);
}

export function toPlaneMatrix(display: MapDisplay) {
  const [a, b, c, d, e, f] = display.matrix;
  // prettier-ignore
  return [
    a, 0, c, e - display.width / 2,
    0, 1, 0, 0,
    b, 0, d, f - display.height / 2,
    0, 0, 0, 1,
  ] as const;
}

export function toWallBoxes(lines: readonly (readonly Point[])[], thickness: number): WallBox[] {
  const segments = lines.flatMap((line) =>
    line.slice(1).map((end, index) => [line[index], end] as const),
  );
  const key = ([x, y]: Point) => `${x.toFixed(3)},${y.toFixed(3)}`;
  const joints = new Map<string, number>();
  for (const point of segments.flat()) joints.set(key(point), (joints.get(key(point)) ?? 0) + 1);
  const cornerExtension = (point: Point) => ((joints.get(key(point)) ?? 0) > 1 ? thickness / 2 : 0);

  return segments.flatMap(([start, end]) => {
    const dx = end[0] - start[0];
    const dy = end[1] - start[1];
    const length = Math.hypot(dx, dy);
    if (length === 0) return [];
    const startExtension = cornerExtension(start);
    const endExtension = cornerExtension(end);
    const centerShiftRatio = (endExtension - startExtension) / 2 / length;
    return [
      {
        x: (start[0] + end[0]) / 2 + dx * centerShiftRatio,
        z: (start[1] + end[1]) / 2 + dy * centerShiftRatio,
        length: length + startExtension + endExtension,
        rotationY: Math.atan2(-dy, dx),
      },
    ];
  });
}

export function fitZoom(
  viewWidth: number,
  viewHeight: number,
  display: MapDisplay,
  wallHeight: number,
) {
  const diameter = Math.hypot(display.width, display.height);
  return (
    FIT_MARGIN *
    Math.min(viewWidth / diameter, viewHeight / (diameter * CAMERA_ELEVATION_SIN + wallHeight))
  );
}
