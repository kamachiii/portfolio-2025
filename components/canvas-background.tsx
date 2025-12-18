"use client";

import { Canvas, useFrame } from "@react-three/fiber";

import { Float, Stars, Trail, Sparkles, MeshDistortMaterial } from "@react-three/drei";
import { useRef, useState } from "react";
import * as THREE from "three";
import { useTheme } from "next-themes";

type ShapeType = "icosahedron" | "torusknot" | "dodecahedron" | "box" | "sphere";

function FloatingObject({ shape }: { shape: ShapeType }) {
  const meshRef = useRef<THREE.Group>(null);
  const { theme } = useTheme();

  useFrame((state) => {
    if (!meshRef.current) return;
    // Different rotation speeds for different shapes
    const speed = shape === "dodecahedron" ? 0.5 : 0.2;
    meshRef.current.rotation.x = state.clock.getElapsedTime() * speed;
    meshRef.current.rotation.y = state.clock.getElapsedTime() * (speed * 0.8);
  });

  const materialColor = theme === "dark" ? "#71717a" : "#e4e4e7";

  // Standard wireframe material
  const WireframeMaterial = () => (
    <meshPhongMaterial
      color={materialColor}
      emissive={materialColor}
      emissiveIntensity={0.1}
      shininess={100}
      wireframe={true}
    />
  );

  return (
    <Float speed={1.5} rotationIntensity={1} floatIntensity={2}>
      <group ref={meshRef}>
        <mesh position={[0, 0, 0]} scale={shape === "torusknot" ? 1.8 : 2.5}>
          {shape === "icosahedron" && (
            <>
              <icosahedronGeometry args={[1, 1]} />
              <WireframeMaterial />
            </>
          )}

          {shape === "torusknot" && (
            <>
              <torusKnotGeometry args={[0.8, 0.3, 100, 16]} />
              <WireframeMaterial />
            </>
          )}

          {shape === "dodecahedron" && (
            <>
              <dodecahedronGeometry args={[1.2, 0]} />
              <WireframeMaterial />
              {/* Add sparkles specifically for Skills */}
              <Sparkles count={20} scale={3} size={2} speed={0.4} opacity={0.5} color={materialColor} />
            </>
          )}

          {shape === "box" && (
            <>
              <boxGeometry args={[1.8, 1.8, 1.8]} />
              <WireframeMaterial />
            </>
          )}

          {shape === "sphere" && (
             <mesh position={[0,0,0]}>
                <sphereGeometry args={[1.2, 32, 32]} />
                <MeshDistortMaterial
                  color={materialColor}
                  wireframe
                  distort={0.4}
                  speed={2}
                />
             </mesh>
          )}
        </mesh>
      </group>
    </Float>
  );
}

function ShootingStar() {
  const meshRef = useRef<THREE.Mesh>(null);
  const [startPos] = useState(() => new THREE.Vector3(
    (Math.random() - 0.5) * 20,
    (Math.random() - 0.5) * 20,
    (Math.random() - 0.5) * 10
  ));

  // Random speed and direction
  const [velocity] = useState(() => new THREE.Vector3(
    Math.random() * 0.2 + 0.1, // Moving right
    -(Math.random() * 0.2 + 0.1), // Moving down
    0
  ));

  useFrame(() => {
    if (!meshRef.current) return;

    meshRef.current.position.add(velocity);

    // Reset if out of bounds (assuming camera at z=10, looking at 0,0,0)
    if (meshRef.current.position.x > 15 || meshRef.current.position.y < -15) {
      meshRef.current.position.set(
        (Math.random() - 0.5) * 20 - 10, // Start from left/top area
        (Math.random() - 0.5) * 20 + 10,
        (Math.random() - 0.5) * 10
      );
    }
  });

  return (
    <mesh ref={meshRef} position={startPos}>
      <sphereGeometry args={[0.05, 8, 8]} />
      <meshBasicMaterial color="white" transparent opacity={0.8} />
      <Trail
        width={2}
        length={8}
        color={new THREE.Color("white")}
        attenuation={(t) => t * t}
      />
    </mesh>
  );
}

function FloatingDebris() {
  const { theme } = useTheme();
  const materialColor = theme === "dark" ? "#71717a" : "#a1a1aa";

  // Static random seeds for debris to avoid re-randomizing on rerenders
  const [debris] = useState(() => [...Array(8)].map(() => ({
    position: [
        (Math.random() - 0.5) * 15,
        (Math.random() - 0.5) * 15,
        (Math.random() - 0.5) * 5
    ] as [number, number, number],
    rotation: [Math.random() * Math.PI, Math.random() * Math.PI, 0] as [number, number, number],
    scale: Math.random() * 0.5 + 0.2,
    type: Math.random() > 0.5 ? 'box' : 'tetrahedron'
  })));

  return (
    <group>
      {debris.map((item, i) => (
         <Float key={i} speed={1} rotationIntensity={2} floatIntensity={1}>
            <mesh position={item.position} rotation={item.rotation} scale={item.scale}>
               {item.type === 'box' ? <boxGeometry args={[0.2, 0.2, 0.2]} /> : <tetrahedronGeometry args={[0.2]} />}
                <meshPhongMaterial
                  color={materialColor}
                  emissive={materialColor}
                  emissiveIntensity={0.1}
                  shininess={100}
                  wireframe={true}
                />
            </mesh>
         </Float>
      ))}
    </group>
  );
}

interface CanvasBackgroundProps {
  shape?: ShapeType;
  withStars?: boolean;
}

export function CanvasBackground({ shape = "icosahedron", withStars = false }: CanvasBackgroundProps) {
  const { theme } = useTheme();
  // Brighter color for dark mode based on previous feedback
  const particleColor = theme === "dark" ? "#71717a" : "#a1a1aa";

  return (
    <div className="absolute inset-0 -z-10 h-full w-full opacity-30 pointer-events-none">
        <Canvas camera={{ position: [0, 0, 10] }} gl={{ alpha: true }}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} />

          <FloatingObject shape={shape} />

          {/* Main atmospheric particles */}
          <Sparkles
            count={100}
            scale={12}
            size={4}
            speed={0.4}
            opacity={0.5}
            color={particleColor}
          />

          {/* Secondary finer dust */}
          <Sparkles
            count={50}
            scale={20}
            size={2}
            speed={0.2}
            opacity={0.2}
            color={particleColor}
          />

          <FloatingDebris />

          {withStars && (
            <>
              <Stars
                radius={100}
                depth={50}
                count={5000}
                factor={4}
                saturation={0}
                fade
                speed={1}
              />
              <ShootingStar />
              <ShootingStar />
            </>
          )}
        </Canvas>
    </div>
  );
}
