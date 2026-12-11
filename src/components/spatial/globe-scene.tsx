import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, useTexture } from "@react-three/drei";
import { Suspense, useEffect, useRef } from "react";
import { SRGBColorSpace } from "three";
import earth from "../../assets/earth.asset.json";
function Earth({ onReady, market }: { onReady: () => void; market: string }) {
  const ready = useRef(false);
  const { invalidate } = useThree();
  const rotations: Record<string, number> = {
    India: 1.7,
    "North America": -1.7,
    Europe: 3.0,
    "Middle East": 2.4,
    "Asia-Pacific": 0.9,
  };
  useFrame(() => {
    if (!ready.current) {
      ready.current = true;
      onReady();
    }
  });
  useEffect(() => invalidate(), [market, invalidate]);
  const t = useTexture(earth.url);
  useEffect(() => {
    t.colorSpace = SRGBColorSpace;
  }, [t]);
  return (
    <mesh rotation={[0, rotations[market] ?? -1.25, 0.08]}>
      <sphereGeometry args={[2, 64, 32]} />
      <meshStandardMaterial map={t} roughness={1} />
    </mesh>
  );
}
export default function GlobeScene({ onReady, market }: { onReady: () => void; market: string }) {
  return (
    <Canvas dpr={[1, 1.25]} frameloop="demand" camera={{ position: [0, 1, 7], fov: 40 }}>
      <ambientLight intensity={1.7} />
      <directionalLight position={[5, 3, 5]} intensity={2} />
      <Suspense fallback={null}>
        <Earth onReady={onReady} market={market} />
      </Suspense>
      <OrbitControls enableZoom={false} enablePan={false} />
    </Canvas>
  );
}
