import { sceneColor } from "./palette";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, Line } from "@react-three/drei";
import type { OrbitControls as OrbitControlsType } from "three-stdlib";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  BufferGeometry,
  Float32BufferAttribute,
  PlaneGeometry,
  Color,
  TextureLoader,
  SRGBColorSpace,
  Shape,
  ExtrudeGeometry,
  Vector3,
} from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import dataAsset from "../../assets/innsbruck-data.asset.json";
import mapAsset from "../../assets/innsbruck-map.asset.json";
import {
  heightAt,
  toScene,
  type SceneLayers,
  type SceneMode,
  type SpatialSample,
} from "../../lib/spatial-sample";
export type CameraAction = { id: number; action: "reset" | "in" | "out" | "rotate" };
type Props = {
  mode: SceneMode;
  layers: SceneLayers;
  stage: number;
  cameraAction: CameraAction;
  onReady: () => void;
  onUnavailable: () => void;
};
function World({
  data,
  mode,
  layers,
  stage,
  cameraAction,
  onReady,
}: { data: SpatialSample } & Omit<Props, "onUnavailable">) {
  const controls = useRef<OrbitControlsType>(null);
  const { invalidate, camera } = useThree();
  const ready = useRef(false);
  const palette = useMemo(
    () => ({
      ground: sceneColor("--scene-ground"),
      low: sceneColor("--scene-low"),
      high: sceneColor("--scene-high"),
      building: sceneColor("--scene-building"),
      road: sceneColor("--scene-road"),
      water: sceneColor("--scene-water"),
      rail: sceneColor("--scene-rail"),
      boundary: sceneColor("--scene-boundary"),
      background: sceneColor("--scene-background"),
    }),
    [],
  );
  const texture = useMemo(() => {
    const t = new TextureLoader().load(mapAsset.url, () => invalidate());
    t.colorSpace = SRGBColorSpace;
    return t;
  }, [invalidate]);
  const terrain = useMemo(() => {
    const g = new PlaneGeometry(100, 100, data.grid - 1, data.grid - 1);
    g.rotateX(-Math.PI / 2);
    const pos = g.getAttribute("position");
    const colors = [];
    for (let i = 0; i < pos.count; i++) {
      const u = (pos.getX(i) + 50) / 100,
        v = (pos.getZ(i) + 50) / 100,
        h = heightAt(data, u, v);
      pos.setY(i, ((h - data.minimum) / 17) * data.verticalScale);
      const c = palette.low
        .clone()
        .lerp(palette.high, (h - data.minimum) / (data.maximum - data.minimum));
      colors.push(c.r, c.g, c.b);
    }
    g.setAttribute("color", new Float32BufferAttribute(colors, 3));
    g.computeVertexNormals();
    return g;
  }, [data, palette]);
  const buildings = useMemo(() => {
    const geos: BufferGeometry[] = [];
    for (const b of data.features.buildings) {
      const shape = new Shape();
      b.points.forEach(([u, v], i) => {
        const x = (u - 0.5) * 100,
          z = (v - 0.5) * 100;
        if (i === 0) shape.moveTo(x, -z);
        else shape.lineTo(x, -z);
      });
      const g = new ExtrudeGeometry(shape, {
        depth: Math.min(b.height, 60) / 17,
        bevelEnabled: false,
      });
      g.rotateX(-Math.PI / 2);
      const p = b.points[0];
      if (p) g.translate(0, toScene(data, p)[1] + 0.12, 0);
      geos.push(g);
    }
    const merged = mergeGeometries(geos);
    geos.forEach((g) => g.dispose());
    return merged;
  }, [data]);
  const lines = useMemo(() => {
    const build = (paths: { points: [number, number][] }[]) => {
      const points: number[] = [];
      for (const path of paths) {
        for (let i = 1; i < path.points.length; i++) {
          const a = path.points[i - 1],
            b = path.points[i];
          if (!a || !b || [...a, ...b].some((x) => x < 0 || x > 1)) continue;
          for (const p of [a, b]) {
            const [x, y, z] = toScene(data, p);
            points.push(x, y + 0.3, z);
          }
        }
      }
      const g = new BufferGeometry();
      g.setAttribute("position", new Float32BufferAttribute(points, 3));
      return g;
    };
    return {
      roads: build(data.features.roads),
      water: build(data.features.water.map((points) => ({ points }))),
      rail: build(data.features.rail.map((points) => ({ points }))),
    };
  }, [data]);
  useEffect(
    () => () => {
      terrain.dispose();
      buildings?.dispose();
      Object.values(lines).forEach((g) => g.dispose());
      texture.dispose();
    },
    [terrain, buildings, lines, texture],
  );
  useEffect(() => {
    const c = controls.current;
    if (!c) return;
    if (cameraAction.action === "reset") {
      camera.position.set(78, 78, 90);
      c.target.set(0, 6, 0);
    } else if (cameraAction.action === "rotate") {
      const offset = camera.position.clone().sub(c.target);
      offset.applyAxisAngle(new Vector3(0, 1, 0), Math.PI / 8);
      camera.position.copy(c.target).add(offset);
    } else {
      const offset = camera.position
        .clone()
        .sub(c.target)
        .multiplyScalar(cameraAction.action === "in" ? 0.83 : 1.2);
      if (offset.length() > 50 && offset.length() < 280) camera.position.copy(c.target).add(offset);
    }
    c.update();
    invalidate();
  }, [cameraAction, camera, invalidate]);
  useEffect(() => invalidate(), [mode, layers, stage, invalidate]);
  useFrame(() => {
    if (!ready.current) {
      ready.current = true;
      onReady();
    }
  });
  const boundary = useMemo(
    () =>
      [
        [0.13, 0.15],
        [0.85, 0.15],
        [0.85, 0.84],
        [0.13, 0.84],
        [0.13, 0.15],
      ].map((p) => {
        const [x, y, z] = toScene(data, [p[0] ?? 0, p[1] ?? 0]);
        return new Vector3(x, y + 0.8, z);
      }),
    [data],
  );
  const routes = useMemo(
    () =>
      [0.24, 0.39, 0.54, 0.69, 0.79]
        .flatMap((v, i) => [
          [i % 2 ? 0.8 : 0.2, v],
          [i % 2 ? 0.2 : 0.8, v],
        ])
        .map((p) => {
          const [x, y, z] = toScene(data, [p[0] ?? 0, p[1] ?? 0]);
          return new Vector3(x, y + 7, z);
        }),
    [data],
  );
  return (
    <>
      <color attach="background" args={[palette.background]} />
      <ambientLight intensity={1.4} />
      <directionalLight position={[40, 110, 30]} intensity={2.4} />
      <hemisphereLight intensity={0.5} />
      <group position={[0, -7, 0]}>
        {mode === "samples" ? (
          <points geometry={terrain}>
            <pointsMaterial size={0.65} vertexColors sizeAttenuation />
          </points>
        ) : (
          <mesh geometry={terrain} receiveShadow>
            <meshStandardMaterial
              key={mode}
              color={mode === "elevation" ? new Color(1, 1, 1) : palette.ground}
              map={mode === "map" ? texture : null}
              vertexColors={mode === "elevation"}
              roughness={0.95}
              metalness={0}
            />
          </mesh>
        )}
        {layers.buildings && mode !== "samples" && buildings && (
          <mesh geometry={buildings}>
            <meshStandardMaterial color={palette.building} roughness={0.8} />
          </mesh>
        )}
        {(["roads", "water", "rail"] as const).map(
          (key) =>
            layers[key] && (
              <lineSegments geometry={lines[key]} key={key}>
                <lineBasicMaterial color={palette[key === "roads" ? "road" : key]} />
              </lineSegments>
            ),
        )}
        {stage === 0 && <Line points={boundary} color={palette.boundary} lineWidth={2} />}
        {stage === 1 && (
          <Line
            points={routes}
            color={palette.boundary}
            lineWidth={2}
            dashed
            dashSize={1.5}
            gapSize={1}
          />
        )}
        {stage === 2 &&
          [
            [0.2, 0.3],
            [0.72, 0.6],
            [0.48, 0.82],
          ].map((p, i) => {
            const [x, y, z] = toScene(data, [p[0] ?? 0, p[1] ?? 0]);
            return (
              <mesh key={i} position={[x, y + 1, z]} rotation={[-Math.PI / 2, 0, 0]}>
                <ringGeometry args={[0.8, 1.1, 24]} />
                <meshBasicMaterial color={palette.boundary} />
              </mesh>
            );
          })}
      </group>
      <OrbitControls
        ref={controls}
        makeDefault
        enableDamping
        dampingFactor={0.12}
        enableZoom={false}
        enablePan={false}
        minDistance={50}
        maxDistance={280}
        maxPolarAngle={Math.PI * 0.47}
        target={[0, 6, 0]}
      />
    </>
  );
}
export default function TerrainScene(props: Props) {
  const [data, setData] = useState<SpatialSample | null>(null);
  useEffect(() => {
    const abort = new AbortController();
    fetch(dataAsset.url, { signal: abort.signal })
      .then((r) => {
        if (!r.ok) throw Error("Sample unavailable");
        return r.json();
      })
      .then((d) => setData(d as SpatialSample))
      .catch((e) => {
        if (e.name !== "AbortError") props.onUnavailable();
      });
    return () => abort.abort();
  }, [props.onUnavailable]);
  if (!data)
    return <div className="scene-loading">Loading public terrain and mapped features…</div>;
  return (
    <Canvas
      dpr={[1, 1.25]}
      frameloop="demand"
      camera={{ position: [78, 78, 90], fov: 42, near: 1, far: 600 }}
      gl={{ antialias: true, alpha: false }}
    >
      <World data={data} {...props} />
    </Canvas>
  );
}
