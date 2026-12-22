import { useEffect, useMemo, useRef } from 'react';
import styled from '@emotion/styled';
import { Canvas, useThree } from '@react-three/fiber';
import {
  BoxGeometry,
  ExtrudeGeometry,
  Matrix4,
  type OrthographicCamera,
  type ShapePath,
} from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { SVGLoader } from 'three/addons/loaders/SVGLoader.js';
import type { MapMetadata } from '@/domains/Map/remotes/mapMetadata';
import {
  CAMERA_DIRECTION,
  MAP_ROLE,
  fitZoom,
  toPlaneMatrix,
  toWallBoxes,
  type Point,
} from '@/domains/Map/utils/mapModel';
import { colors, radius, shadow, space, typography } from '@/styles/tokens';

const WALL_HEIGHT_M = 0.3;
const WALL_THICKNESS_M = 0.06;
const FLOOR_THICKNESS_M = 0.1;
const WALL_COLOR = '#d9d9de';
const FLOOR_COLOR = '#ffffff';
const MIN_ZOOM_RATIO = 0.6;
const MAX_ZOOM_RATIO = 8;
const HORIZON_MARGIN_RAD = 0.15;

interface Props {
  metadata: MapMetadata;
  svgText: string;
}

function extrudeDown(path: ShapePath, depth: number) {
  return new ExtrudeGeometry(path.toShapes(), {
    depth,
    bevelEnabled: false,
  }).rotateX(Math.PI / 2);
}

function buildModel(svgText: string, resolution: number) {
  const wallHeight = WALL_HEIGHT_M / resolution;
  const floorThickness = FLOOR_THICKNESS_M / resolution;
  const floors: ExtrudeGeometry[] = [];
  const obstacles: ExtrudeGeometry[] = [];
  const lines: Point[][] = [];

  for (const path of new SVGLoader().parse(svgText).paths) {
    const role = (path.userData?.node as Element | undefined)?.getAttribute('data-role');
    if (role === MAP_ROLE.wall) {
      for (const subPath of path.subPaths)
        lines.push(subPath.getPoints().map(({ x, y }) => [x, y] as const));
    } else if (role === MAP_ROLE.floor) {
      floors.push(extrudeDown(path, floorThickness));
    } else if (role === MAP_ROLE.obstacle) {
      obstacles.push(extrudeDown(path, wallHeight).translate(0, wallHeight, 0));
    }
  }
  if (floors.length === 0 || lines.length === 0) throw new Error('바닥 또는 벽 정보가 없습니다.');

  const thickness = WALL_THICKNESS_M / resolution;
  return {
    floors,
    obstacles,
    walls: toWallBoxes(lines, thickness),
    wallGeometry: new BoxGeometry(1, wallHeight, thickness),
    wallHeight,
  };
}

function ViewControls({ zoomAt }: { zoomAt: (width: number, height: number) => number }) {
  const camera = useThree((state) => state.camera) as OrthographicCamera;
  const element = useThree((state) => state.gl.domElement);
  const invalidate = useThree((state) => state.invalidate);
  const width = useThree((state) => state.size.width);
  const height = useThree((state) => state.size.height);
  const controlsRef = useRef<OrbitControls | null>(null);
  const fitZoomRef = useRef<number | null>(null);

  useEffect(() => {
    const controls = new OrbitControls(camera, element);
    controls.enablePan = false;
    controls.maxPolarAngle = Math.PI / 2 - HORIZON_MARGIN_RAD;
    controls.saveState();
    controlsRef.current = controls;

    const render = () => invalidate();
    const reset = () => controls.reset();
    controls.addEventListener('change', render);
    element.addEventListener('dblclick', reset);
    return () => {
      element.removeEventListener('dblclick', reset);
      controls.dispose();
      controlsRef.current = null;
      fitZoomRef.current = null;
    };
  }, [camera, element, invalidate]);

  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) return;
    const fit = zoomAt(width, height);
    const userZoomRatio = fitZoomRef.current === null ? 1 : camera.zoom / fitZoomRef.current;
    fitZoomRef.current = fit;
    controls.minZoom = fit * MIN_ZOOM_RATIO;
    controls.maxZoom = fit * MAX_ZOOM_RATIO;
    controls.zoom0 = fit;
    camera.zoom = fit * userZoomRatio;
    camera.updateProjectionMatrix();
    invalidate();
  }, [camera, invalidate, width, height, zoomAt]);

  return null;
}

export default function MapScene3D({ metadata, svgText }: Props) {
  const { display, resolution } = metadata;
  const model = useMemo(() => {
    try {
      return buildModel(svgText, resolution);
    } catch (error) {
      console.error('3D 지도 모델 생성 실패', error);
      return null;
    }
  }, [svgText, resolution]);
  const planeMatrix = useMemo(() => new Matrix4().set(...toPlaneMatrix(display)), [display]);
  const wallHeight = model?.wallHeight ?? 0;
  const zoomAt = useMemo(
    () => (width: number, height: number) => fitZoom(width, height, display, wallHeight),
    [display, wallHeight],
  );

  if (!model) return <Message role="alert">3D 지도를 표시할 수 없습니다.</Message>;

  const distance = Math.hypot(display.width, display.height);
  return (
    <>
      <Canvas
        orthographic
        flat
        frameloop="demand"
        camera={{
          position: [
            CAMERA_DIRECTION[0] * distance,
            CAMERA_DIRECTION[1] * distance,
            CAMERA_DIRECTION[2] * distance,
          ],
          near: 0.1,
          far: distance * 4,
        }}
        fallback={<Message role="alert">이 브라우저에서는 3D 지도를 표시할 수 없습니다.</Message>}
        role="img"
        aria-label={`${metadata.map_id} 3D 지도`}
      >
        <ambientLight intensity={2.2} />
        <directionalLight position={[-distance, distance * 2, distance / 2]} intensity={1.4} />
        <group matrix={planeMatrix} matrixAutoUpdate={false}>
          {model.floors.map((geometry) => (
            <mesh key={geometry.uuid} geometry={geometry}>
              <meshLambertMaterial color={FLOOR_COLOR} />
            </mesh>
          ))}
          {model.obstacles.map((geometry) => (
            <mesh key={geometry.uuid} geometry={geometry}>
              <meshLambertMaterial color={WALL_COLOR} />
            </mesh>
          ))}
          {model.walls.map((wall, index) => (
            <mesh
              key={index}
              geometry={model.wallGeometry}
              position={[wall.x, model.wallHeight / 2, wall.z]}
              rotation={[0, wall.rotationY, 0]}
              scale={[wall.length, 1, 1]}
            >
              <meshLambertMaterial color={WALL_COLOR} />
            </mesh>
          ))}
        </group>
        <ViewControls zoomAt={zoomAt} />
      </Canvas>
      <Hint>
        <strong>3D 보기</strong> 드래그 회전 · 휠 확대 · 더블클릭 시점 초기화
      </Hint>
    </>
  );
}

const Message = styled.p`
  margin: auto;
  ${typography.bodyMd};
  color: ${colors.text.secondary};
  text-align: center;
`;

const Hint = styled.p`
  position: absolute;
  top: ${space[12]}px;
  left: ${space[12]}px;
  margin: 0;
  padding: ${space[4]}px ${space[12]}px;
  ${typography.caption};
  color: ${colors.text.secondary};
  background: ${colors.bg.surface};
  border-radius: ${radius.md}px;
  box-shadow: ${shadow.sm};
  pointer-events: none;
  strong {
    margin-right: ${space[8]}px;
    color: ${colors.text.primary};
  }
`;
