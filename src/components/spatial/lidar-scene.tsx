import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState } from "react";
import { BufferGeometry, Float32BufferAttribute, Color } from "three";
import { sceneColor } from "./palette";
import asset from "../../assets/autzen-points.asset.json";
type Cloud = { positions: number[]; colors: number[]; classes: number[]; count: number };
function Points({
  data,
  classified,
  onReady,
}: {
  data: Cloud;
  classified: boolean;
  onReady: () => void;
}) {
  const ready = useRef(false);
  const geometry = useMemo(() => {
    const g = new BufferGeometry();
    g.setAttribute("position", new Float32BufferAttribute(data.positions, 3));
    const colours: number[] = [];
    const ground = sceneColor("--scene-low"),
      unclassified = sceneColor("--scene-building");
    for (let i = 0; i < data.count; i++) {
      const c = classified
        ? data.classes[i] === 2
          ? ground
          : unclassified
        : new Color(
            Math.min((data.colors[i * 3] ?? 0) * 257, 1),
            Math.min((data.colors[i * 3 + 1] ?? 0) * 257, 1),
            Math.min((data.colors[i * 3 + 2] ?? 0) * 257, 1),
          );
      colours.push(c.r, c.g, c.b);
    }
    g.setAttribute("color", new Float32BufferAttribute(colours, 3));
    return g;
  }, [data, classified]);
  useEffect(() => () => geometry.dispose(), [geometry]);
  useFrame(() => {
    if (!ready.current) {
      ready.current = true;
      onReady();
    }
  });
  return (
    <points geometry={geometry}>
      <pointsMaterial size={0.45} vertexColors sizeAttenuation />
    </points>
  );
}
export default function LidarScene({
  classified,
  onReady,
}: {
  classified: boolean;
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
    <Canvas frameloop="demand" dpr={[1, 1.25]} camera={{ position: [65, 50, 65], fov: 40 }}>
      <color attach="background" args={[sceneColor("--scene-background")]} />
      <Points data={data} classified={classified} onReady={onReady} />
      <OrbitControls enableZoom={false} enablePan={false} target={[0, 2, 0]} />
    </Canvas>
  );
}
