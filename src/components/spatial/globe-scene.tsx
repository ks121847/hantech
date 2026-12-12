import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, useTexture, Html } from "@react-three/drei";
import { Suspense, useEffect, useMemo, useRef } from "react";
import { SRGBColorSpace, Vector3, type Group, type PerspectiveCamera } from "three";
import earth from "../../assets/earth.asset.json";
import { globeFitDistance } from "../../lib/globe-camera";
import { sceneColor } from "./palette";
export const markets = [
  { name: "India", lat: 28.61, lon: 77.21, label: "New Delhi delivery centre" },
  { name: "North America", lat: 40, lon: -98, label: "Target market" },
  { name: "Europe", lat: 50, lon: 10, label: "Target market" },
  { name: "Middle East", lat: 25, lon: 50, label: "Target market" },
  { name: "Asia-Pacific", lat: -15, lon: 135, label: "Target market" },
];
const R = 2;
export function latLon(lat: number, lon: number, r = R) {
  const phi = ((90 - lat) * Math.PI) / 180;
  const theta = ((lon + 180) * Math.PI) / 180;
  return new Vector3(-r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(theta));
}
function Earth({
  onReady,
  market,
  spin,
  onPick,
}: {
  onReady: () => void;
  market: string;
  spin: boolean;
  onPick: (m: string) => void;
}) {
  const ready = useRef(false);
  const group = useRef<Group>(null);
  const target = useRef<Vector3 | null>(null);
  const flightDistance = useRef(7.4);
  const { invalidate, camera, controls, size } = useThree() as any;
  const fitDistance = globeFitDistance(
    (camera as PerspectiveCamera).fov,
    size.width / Math.max(1, size.height),
    R * 1.04,
  );
  const t = useTexture(earth.url);
  useEffect(() => {
    t.colorSpace = SRGBColorSpace;
    t.anisotropy = 4;
  }, [t]);
  useEffect(() => {
    camera.position.normalize().multiplyScalar(fitDistance);
    controls?.update?.();
    invalidate();
  }, [fitDistance, camera, controls, invalidate]);
  useEffect(() => {
    const m = markets.find((x) => x.name === market);
    if (m) {
      const g = group.current;
      const p = latLon(m.lat, m.lon);
      target.current = (g ? g.localToWorld(p) : p).normalize();
      flightDistance.current = fitDistance;
    }
    invalidate();
  }, [market, fitDistance, invalidate]);
  const arcs = useMemo(() => {
    const home = markets[0]!;
    return markets.slice(1).map((m) => {
      const a = latLon(home.lat, home.lon, R * 1.003);
      const b = latLon(m.lat, m.lon, R * 1.003);
      const pts: number[] = [];
      for (let i = 0; i <= 48; i++) {
        const f = i / 48;
        const v = a.clone().lerp(b, f).normalize().multiplyScalar(R * (1.003 + Math.sin(Math.PI * f) * 0.18));
        pts.push(v.x, v.y, v.z);
      }
      return new Float32Array(pts);
    });
  }, []);
  const accent = useMemo(() => sceneColor("--scene-boundary"), []);
  const blue = useMemo(() => sceneColor("--scene-water"), []);
  useFrame((_, dt) => {
    if (!ready.current) {
      ready.current = true;
      onReady();
    }
    const g = group.current;
    if (!g) return;
    if (target.current !== null) {
      const cur = camera.position as Vector3;
      const dist = cur.length();
      const k = Math.min(1, dt * 2.4);
      const dir = cur.clone().normalize().lerp(target.current, k).normalize();
      cur.copy(dir.clone().multiplyScalar(dist + (flightDistance.current - dist) * k));
      camera.lookAt(0, 0, 0);
      controls?.update?.();
      if (dir.angleTo(target.current) < 0.003) target.current = null;
      invalidate();
    } else if (spin) {
      g.rotation.y += dt * 0.12;
      invalidate();
    }
  });
  return (
    <group ref={group} rotation={[0, -1.6, 0]}>
      <mesh>
        <sphereGeometry args={[R, 96, 48]} />
        <meshStandardMaterial map={t} roughness={0.95} />
      </mesh>
      <mesh scale={1.025}>
        <sphereGeometry args={[R, 48, 24]} />
        <meshBasicMaterial color={blue} transparent opacity={0.08} />
      </mesh>
      {arcs.map((a, i) => (
        <line key={i}>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[a, 3]} />
          </bufferGeometry>
          <lineBasicMaterial color={accent} transparent opacity={0.85} />
        </line>
      ))}
      {markets.map((m) => {
        const p = latLon(m.lat, m.lon, R * 1.01);
        const activeM = m.name === market;
        return (
          <group key={m.name} position={p}>
            <mesh
              onClick={(e) => {
                e.stopPropagation();
                onPick(m.name);
              }}
            >
              <sphereGeometry args={[m.name === "India" ? 0.07 : 0.05, 16, 16]} />
              <meshBasicMaterial color={m.name === "India" ? accent : blue} />
            </mesh>
            {activeM && (
              <Html center distanceFactor={3} zIndexRange={[5, 0]}>
                <span className="globe-pin">
                  <strong>{m.name}</strong>
                  {m.label}
                </span>
              </Html>
            )}
          </group>
        );
      })}
    </group>
  );
}
export default function GlobeScene({
  onReady,
  market,
  spin,
  onPick,
}: {
  onReady: () => void;
  market: string;
  spin: boolean;
  onPick: (m: string) => void;
}) {
  return (
    <Canvas dpr={[1, 1.5]} frameloop="demand" camera={{ position: [0, 1.2, 7.4], fov: 40 }}>
      <ambientLight intensity={1.5} />
      <directionalLight position={[5, 3, 5]} intensity={2.2} />
      <Suspense fallback={null}>
        <Earth onReady={onReady} market={market} spin={spin} onPick={onPick} />
      </Suspense>
      <OrbitControls makeDefault enableZoom={false} enablePan={false} rotateSpeed={0.6} />
    </Canvas>
  );
}
