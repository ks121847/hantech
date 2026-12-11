import { useFrame, useThree } from "@react-three/fiber";
import { Line } from "@react-three/drei";
import { useEffect, useMemo, useRef } from "react";
import { BufferGeometry, Float32BufferAttribute, Vector3, type Color, type Group } from "three";
import {
  contourSegments,
  elevationProfile,
  toScene,
  type SamplePoint,
  type SpatialSample,
} from "../../lib/spatial-sample";
import { profileLine } from "./profile-line";

/** Camera framing per lifecycle stage: one landscape, six viewpoints. */
const shots: [number, number, number][] = [
  [0, 125, 62],
  [72, 62, 84],
  [-70, 72, 66],
  [86, 48, 46],
  [0, 58, 98],
  [118, 108, 128],
];
export function CameraRig({ stage, reduced }: { stage: number; reduced: boolean }) {
  const { camera, controls, invalidate } = useThree() as unknown as {
    camera: { position: Vector3; lookAt: (x: number, y: number, z: number) => void };
    controls: { target: Vector3; update: () => void } | null;
    invalidate: () => void;
  };
  const goal = useRef<Vector3 | null>(null);
  useEffect(() => {
    const s = shots[stage];
    if (!s) return;
    goal.current = new Vector3(...s);
    if (reduced) {
      camera.position.copy(goal.current);
      controls?.target.set(0, 6, 0);
      controls?.update();
      goal.current = null;
    }
    invalidate();
  }, [stage, reduced, camera, controls, invalidate]);
  useFrame((_, dt) => {
    if (!goal.current) return;
    const k = 1 - Math.exp(-dt * 2.6);
    camera.position.lerp(goal.current, k);
    controls?.target.lerp(new Vector3(0, 6, 0), k);
    controls?.update();
    if (camera.position.distanceTo(goal.current) < 0.15) goal.current = null;
    invalidate();
  });
  return null;
}

const lift = (data: SpatialSample, p: SamplePoint, y: number) => {
  const [a, b, c] = toScene(data, p);
  return new Vector3(a, b + y, c);
};

/** Survey lines across the sample area (illustrative planning only). */
export function flightLines(): SamplePoint[] {
  return [0.22, 0.34, 0.46, 0.58, 0.7, 0.8].flatMap((v, i) =>
    i % 2
      ? ([
          [0.82, v],
          [0.18, v],
        ] as SamplePoint[])
      : ([
          [0.18, v],
          [0.82, v],
        ] as SamplePoint[]),
  );
}

function DroneModel({ color, accent }: { color: Color; accent: Color }) {
  const arms = [45, 135, 225, 315].map((d) => (d * Math.PI) / 180);
  return (
    <group scale={2.6}>
      <mesh>
        <capsuleGeometry args={[0.55, 1.3, 6, 16]} />
        <meshStandardMaterial color={color} roughness={0.35} metalness={0.25} />
      </mesh>
      {arms.map((a) => (
        <group key={a} rotation={[0, a, 0]}>
          <mesh position={[1.4, 0.1, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.09, 0.09, 2.2, 10]} />
            <meshStandardMaterial color={color} roughness={0.4} />
          </mesh>
          <mesh position={[2.45, 0.3, 0]}>
            <cylinderGeometry args={[0.16, 0.2, 0.36, 12]} />
            <meshStandardMaterial color={accent} roughness={0.5} />
          </mesh>
          <mesh position={[2.45, 0.52, 0]}>
            <cylinderGeometry args={[1, 1, 0.03, 32]} />
            <meshStandardMaterial color={color} transparent opacity={0.22} />
          </mesh>
        </group>
      ))}
      <mesh position={[0, -0.75, 0.35]}>
        <sphereGeometry args={[0.32, 16, 12]} />
        <meshStandardMaterial color={accent} roughness={0.2} metalness={0.5} />
      </mesh>
    </group>
  );
}

export function AcquisitionStage({
  data,
  colors,
  animate,
}: {
  data: SpatialSample;
  colors: { line: Color; drone: Color; accent: Color; footprint: Color };
  animate: boolean;
}) {
  const path = useMemo(() => flightLines().map((p) => lift(data, p, 16)), [data]);
  const lengths = useMemo(() => {
    const l = [0];
    for (let i = 1; i < path.length; i++) l.push(l[i - 1]! + path[i]!.distanceTo(path[i - 1]!));
    return l;
  }, [path]);
  const total = lengths[lengths.length - 1]!;
  const drone = useRef<Group>(null);
  const progress = useRef(animate ? 0 : total * 0.55);
  const shown = useRef<Group>(null);
  const footprints = useMemo(() => {
    const out: Vector3[] = [];
    for (let d = 0; d < total; d += 7.5) out.push(at(d));
    return out;
    function at(d: number) {
      let i = 1;
      while (i < lengths.length - 1 && lengths[i]! < d) i++;
      const f = (d - lengths[i - 1]!) / (lengths[i]! - lengths[i - 1]! || 1);
      return path[i - 1]!.clone().lerp(path[i]!, f);
    }
  }, [path, lengths, total]);
  const { invalidate } = useThree();
  useFrame((_, dt) => {
    if (animate) {
      progress.current = (progress.current + dt * 9) % total;
      invalidate();
    }
    const d = progress.current;
    let i = 1;
    while (i < lengths.length - 1 && lengths[i]! < d) i++;
    const f = (d - lengths[i - 1]!) / (lengths[i]! - lengths[i - 1]! || 1);
    const p = path[i - 1]!.clone().lerp(path[i]!, f);
    if (drone.current) {
      drone.current.position.copy(p);
      drone.current.rotation.y = path[i]!.x > path[i - 1]!.x ? -Math.PI / 2 : Math.PI / 2;
    }
    shown.current?.children.forEach((c, k) => {
      c.visible = k * 7.5 <= d;
    });
  });
  return (
    <>
      <Line points={path} color={colors.line} lineWidth={1.6} dashed dashSize={2} gapSize={1.2} />
      <group ref={shown}>
        {footprints.map((p, k) => (
          <mesh key={k} position={[p.x, p.y - 15.4, p.z]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[11, 8]} />
            <meshBasicMaterial color={colors.footprint} transparent opacity={0.14} depthWrite={false} />
          </mesh>
        ))}
      </group>
      <group ref={drone}>
        <DroneModel color={colors.drone} accent={colors.accent} />
      </group>
    </>
  );
}

export function DiscoveryStage({ data, color }: { data: SpatialSample; color: Color }) {
  const boundary = useMemo(
    () =>
      (
        [
          [0.13, 0.15],
          [0.85, 0.15],
          [0.85, 0.84],
          [0.13, 0.84],
          [0.13, 0.15],
        ] as SamplePoint[]
      ).map((p) => lift(data, p, 0.9)),
    [data],
  );
  const controls: SamplePoint[] = [
    [0.18, 0.2],
    [0.8, 0.2],
    [0.8, 0.79],
    [0.18, 0.79],
    [0.5, 0.5],
  ];
  return (
    <>
      <Line points={boundary} color={color} lineWidth={2.4} />
      {controls.map((p, i) => {
        const v = lift(data, p, 0);
        return (
          <group key={i} position={v}>
            <mesh position={[0, 2.2, 0]}>
              <coneGeometry args={[0.9, 2.4, 3]} />
              <meshStandardMaterial color={color} />
            </mesh>
            <mesh position={[0, 0.3, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <ringGeometry args={[1.3, 1.7, 32]} />
              <meshBasicMaterial color={color} />
            </mesh>
          </group>
        );
      })}
    </>
  );
}

export function ValidationStage({ data, colors }: { data: SpatialSample; colors: { ok: Color; check: Color } }) {
  const tiles = useMemo(() => {
    const out: { p: Vector3; k: number }[] = [];
    for (let i = 0; i < 6; i++)
      for (let j = 0; j < 6; j++)
        out.push({ p: lift(data, [0.13 + (i + 0.5) * 0.12, 0.15 + (j + 0.5) * 0.115], 0.7), k: i + j });
    return out;
  }, [data]);
  const checks: SamplePoint[] = [
    [0.2, 0.3],
    [0.72, 0.6],
    [0.48, 0.82],
  ];
  return (
    <>
      {tiles.map((t, i) => (
        <mesh key={i} position={t.p} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[11.4, 10.9]} />
          <meshBasicMaterial color={colors.ok} transparent opacity={t.k % 2 ? 0.1 : 0.18} depthWrite={false} />
        </mesh>
      ))}
      {checks.map((p, i) => (
        <mesh key={i} position={lift(data, p, 1.2)} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[1.6, 2.1, 32]} />
          <meshBasicMaterial color={colors.check} />
        </mesh>
      ))}
    </>
  );
}

export function Contours({ data, color }: { data: SpatialSample; color: Color }) {
  const geo = useMemo(() => {
    const pts: number[] = [];
    const step = 10;
    for (let l = Math.ceil(data.minimum / step) * step; l < data.maximum; l += step)
      for (const [a, b] of contourSegments(data, l))
        for (const p of [a, b]) {
          const v = lift(data, p, 0.25);
          pts.push(v.x, v.y, v.z);
        }
    const g = new BufferGeometry();
    g.setAttribute("position", new Float32BufferAttribute(pts, 3));
    return g;
  }, [data]);
  useEffect(() => () => geo.dispose(), [geo]);
  return (
    <lineSegments geometry={geo}>
      <lineBasicMaterial color={color} transparent opacity={0.7} />
    </lineSegments>
  );
}

export function ProfileStage({ data, color }: { data: SpatialSample; color: Color }) {
  const pts = useMemo(
    () => elevationProfile(data, ...profileLine, 60).map((s) => lift(data, [s.u, s.v], 1)),
    [data],
  );
  const curtain = useMemo(() => {
    const p: number[] = [];
    pts.forEach((v, i) => {
      if (i % 3) return;
      p.push(v.x, v.y, v.z, v.x, v.y + 6, v.z);
    });
    const g = new BufferGeometry();
    g.setAttribute("position", new Float32BufferAttribute(p, 3));
    return g;
  }, [pts]);
  useEffect(() => () => curtain.dispose(), [curtain]);
  return (
    <>
      <Line points={pts} color={color} lineWidth={3} />
      <Line points={pts.map((v) => v.clone().setY(v.y + 6))} color={color} lineWidth={1} transparent opacity={0.5} />
      <lineSegments geometry={curtain}>
        <lineBasicMaterial color={color} transparent opacity={0.35} />
      </lineSegments>
    </>
  );
}
