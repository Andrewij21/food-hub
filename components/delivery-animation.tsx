"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { PerspectiveCamera, Environment } from "@react-three/drei";
import { Suspense, useMemo, useRef } from "react";
import type { DeliveryAnimationProps } from "@/lib/types";
import type { Group } from "three";
import { MathUtils } from "three";

interface DeliverySceneProps {
  status: string;
}

function DeliveryScene({ status }: DeliverySceneProps) {
  const getXPosition = useMemo(() => {
    switch (status) {
      case "preparing":
        return -3;
      case "dispatched":
        return 0;
      case "approaching":
        return 2;
      case "completed":
        return 3;
      default:
        return -3;
    }
  }, [status]);

  // 1. Buat 'ref' untuk mengakses grup truk
  const truckRef = useRef<Group>(null!);

  // 2. Gunakan useFrame untuk menganimasikan truk di setiap frame
  useFrame(() => {
    if (truckRef.current) {
      // 'lerp' akan menganimasikan posisi 'x' secara mulus
      truckRef.current.position.x = MathUtils.lerp(
        truckRef.current.position.x, // Posisi saat ini
        getXPosition, // Posisi target
        0.1 // Kecepatan animasi (bisa diubah)
      );
    }
  });

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 1, 5]} />
      <Environment preset="sunset" />

      {/* Light */}
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} />

      {/* Map/Road */}
      <mesh position={[0, -1, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[8, 8]} />
        <meshStandardMaterial color="#d4a574" />
      </mesh>

      {/* Delivery Truck */}
      {/* 3. Ganti <motion.group> dengan <group> dan pasang ref */}
      <group ref={truckRef} position={[getXPosition, 0, 0]}>
        {/* Properti 'animate' dan 'transition' dihapus */}
        <mesh position={[0, 0.3, 0]}>
          <boxGeometry args={[1, 0.6, 0.5]} />
          <meshStandardMaterial color="#e74c3c" />
        </mesh>
        <mesh position={[-0.4, 0.15, 0]}>
          <boxGeometry args={[0.4, 0.3, 0.4]} />
          <meshStandardMaterial color="#34495e" />
        </mesh>
        {/* Wheels */}
        <mesh position={[-0.15, -0.2, 0.3]}>
          <cylinderGeometry args={[0.2, 0.2, 0.2]} />
          <meshStandardMaterial color="#1a1a1a" />
        </mesh>
        <mesh position={[0.15, -0.2, 0.3]}>
          <cylinderGeometry args={[0.2, 0.2, 0.2]} />
          <meshStandardMaterial color="#1a1a1a" />
        </mesh>
      </group>

      {/* House/Destination */}
      <mesh position={[3, 0, 0]}>
        <boxGeometry args={[0.8, 0.8, 0.6]} />
        <meshStandardMaterial color="#3498db" />
      </mesh>
      <mesh position={[3, 0.5, 0]}>
        <coneGeometry args={[0.5, 0.5, 4]} />
        <meshStandardMaterial color="#e74c3c" />
      </mesh>

      {/* Start Point */}
      <mesh position={[-3, 0, 0]}>
        <boxGeometry args={[0.8, 0.8, 0.6]} />
        <meshStandardMaterial color="#27ae60" />
      </mesh>
    </>
  );
}

export default function DeliveryAnimation({ status }: DeliveryAnimationProps) {
  return (
    <div className="w-full h-64 rounded-lg overflow-hidden bg-gradient-to-b from-blue-100 to-sky-100">
      <Suspense
        fallback={
          <div className="w-full h-full flex items-center justify-center">
            Memproses...
          </div>
        }
      >
        <Canvas>
          <DeliveryScene status={status} />
        </Canvas>
      </Suspense>
    </div>
  );
}
