import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fitZoom, hasMapModel, toPlaneMatrix, toWallBoxes } from '@/domains/Map/utils/mapModel.ts';

const display = { width: 95, height: 80, matrix: [0, 1, -1, 0, 95, 0] };

function near(actual, expected) {
  assert.ok(Math.abs(actual - expected) < 1e-9, `${actual} != ${expected}`);
}

test('3D model needs both floor and wall roles', () => {
  assert.equal(hasMapModel('<svg><path data-role="floor"/><path data-role="wall"/></svg>'), true);
  assert.equal(hasMapModel('<svg><path data-role="floor"/></svg>'), false);
  assert.equal(hasMapModel('<svg><path fill="none"/></svg>'), false);
  assert.equal(hasMapModel(undefined), false);
});

test('plane matrix applies the display matrix once and centers the map', () => {
  const m = toPlaneMatrix(display);
  const place = (x, y) => [m[0] * x + m[2] * y + m[3], m[8] * x + m[10] * y + m[11]];
  assert.deepEqual(place(0, 0), [47.5, -40]);
  assert.deepEqual(place(80, 95), [-47.5, 40]);
  assert.deepEqual([m[4], m[5], m[6], m[7]], [0, 1, 0, 0]);
});

test('wall boxes follow each segment and fill only shared corners', () => {
  const boxes = toWallBoxes(
    [
      [
        [0, 0],
        [10, 0],
        [10, 6],
      ],
      [
        [20, 0],
        [20, 4],
      ],
    ],
    2,
  );
  assert.equal(boxes.length, 3);
  near(boxes[0].length, 11);
  near(boxes[0].x, 5.5);
  near(boxes[0].z, 0);
  near(boxes[0].rotationY, 0);
  near(boxes[1].length, 7);
  near(boxes[1].x, 10);
  near(boxes[1].z, 2.5);
  near(boxes[1].rotationY, -Math.PI / 2);
  near(boxes[2].length, 4);
  near(boxes[2].z, 2);
});

test('zero length wall segments are skipped', () => {
  assert.deepEqual(
    toWallBoxes(
      [
        [
          [1, 1],
          [1, 1],
        ],
      ],
      2,
    ),
    [],
  );
});

test('fit zoom is limited by the tighter side', () => {
  const diameter = Math.hypot(95, 80);
  near(fitZoom(100, 10_000, display, 6), (0.9 * 100) / diameter);
  near(fitZoom(10_000, 100, display, 6), (0.9 * 100) / (diameter / Math.sqrt(3) + 6));
});
