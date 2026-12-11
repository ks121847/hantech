import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState } from "react";
import { BufferGeometry, Float32BufferAttribute, Color } from "three";
import type { OrbitControls as OrbitImpl } from "three-stdlib";
import { sceneColor } from "./palette";
import asset from "../../assets/powerline-points.asset.json";
import { lidarClasses, groupOf, type LidarGroup } from "../../lib/lidar-classes";
export type LidarCamera = { id: number; action: "in" | "out" | "reset" | "top" };
type Cloud = { count: number; positions: number[]; classes: number[]; heights: number[] };
function Points({
  data,
  colourBy,
  hidden,
  onReady,
  size,
}: {
  size: number;
  data: Cloud;
  colourBy: "height" | "class";
  hidden: LidarGroup[];
  onReady: () => void;
}) {
  const ready = useRef(false);
  const { invalidate } = useThree();
  const geometry = useMemo(() => {
    const g = new BufferGeometry();
    const pos: number[] = [];
    const col: number[] = [];
    const palette = Object.fromEntries(
      lidarClasses.map((c) => [c.id, sceneColor(c.token)]),
    ) as Record<LidarGroup, Color>;
    const low = sceneColor("--scene-low"),
      high = sceneColor("--scene-high"),
      tmp = new Color();
    const maxH = Math.max(...data.heights.slice(0, 5000), 1);
    for (let i = 0; i < data.count; i++) {
      const grp = groupOf(data.classes[i] ?? 1);
      if (hidden.includes(grp)) continue;
      pos.push(data.positions[i * 3] ?? 0, data.positions[i * 3 + 1] ?? 0, data.positions[i * 3 + 2] ?? 0);
      const c =
        colourBy === "class"
          ? palette[grp]
          : tmp.copy(low).lerp(high, Math.min(1, (data.heights[i] ?? 0) / maxH));
      col.push(c.r, c.g, c.b);
    }
    g.setAttribute("position", new Float32BufferAttribute(pos, 3));
    g.setAttribute("color", new Float32BufferAttribute(col, 3));
    return g;
  }, [data, colourBy, hidden]);
  useEffect(() => {
    invalidate();
    return () => geometry.dispose();
  }, [geometry, invalidate]);
  useEffect(() => invalidate(), [size, invalidate]);
  useFrame(() => {
    if (!ready.current) {
      ready.current = true;
      onReady();
    }
  });
  return (
    <points geometry={geometry}>
      <pointsMaterial size={size} vertexColors sizeAttenuation />
    </points>
  );
}
function Camera({ action, spin }: { action: LidarCamera; spin: boolean }) {
  const controls = useRef<OrbitImpl>(null);
  const { camera, invalidate } = useThree();
  useEffect(() => {
    const c = controls.current;
    if (!c) return;
    if (action.action === "reset") camera.position.set(120, 70, 135);
    if (action.action === "top") camera.position.set(0, 260, 1);
    if (action.action === "in" || action.action === "out") {
      const f = action.action === "in" ? 0.78 : 1.28;
      const d = camera.position.clone().sub(c.target).multiplyScalar(f);
      if (d.length() > 25 && d.length() < 520) camera.position.copy(c.target).add(d);
    }
    c.update();
    invalidate();
  }, [action, camera, invalidate]);
  useFrame(() => {
    if (spin && controls.current) {
      controls.current.update();
      invalidate();
    }
  });
  return (
    <OrbitControls
      ref={controls}
      enableZoom={false}
      enablePan={false}
      autoRotate={spin}
      autoRotateSpeed={0.6}
      target={[0, 8, 0]}
    />
  );
}
export default function LidarScene({
  colourBy,
  hidden,
  camera,
  spin,
  onReady,
  size = 0.9,
}: {
  size?: number;
  colourBy: "height" | "class";
  hidden: LidarGroup[];
  camera: LidarCamera;
  spin: boolean;
  onReady: () => void;
}) {
  const [data, setData] = useState<Cloud | null>(null);
  useEffect(() => {
    const abort = new AbortController();
    fetch(asset.url, { signal: abort.signal })
      .then((r) => r.json())
      .then(setData)
      .catch(() => {});
    return () => abort.abort();
  }, []);
  if (!data) return <div className="scene-loading">Loading genuine LiDAR observations…</div>;
  return (
    <Canvas frameloop="demand" dpr={[1, 1.25]} camera={{ position: [120, 70, 135], fov: 40, far: 2000 }}>
      <color attach="background" args={[sceneColor("--scene-lidar-background")]} />
      <Points data={data} colourBy={colourBy} hidden={hidden} onReady={onReady} size={size} />
      <Camera action={camera} spin={spin} />
    </Canvas>
  );
}
