"use client";
import * as THREE from "three";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment, useGLTF, Center } from "@react-three/drei";

function Model() {
  const { scene } = useGLTF("/atlantic_explorer_submarineglb.glb");

  // Fix transparency & backface issues
  scene.traverse((child: any) => {
    if (child.isMesh) {
      if (child.material) {
        child.material.side = THREE.DoubleSide; // render both sides
        child.material.transparent = false; // disable alpha blending
        child.material.opacity = 1; // ensure fully opaque
      }
    }
  });

  return <primitive object={scene} scale={1.5} />;
}
useGLTF.preload("/atlantic_explorer_submarineglb.glb");

export default function Home() {
  return (
    <div className="w-full h-screen bg-black">
      <Canvas camera={{ position: [3, 3, 3], fov: 50 }}>
        {/* Lights */}
        {/* <ambientLight intensity={0.6} /> */}
        {/* <directionalLight position={[5, 5, 5]} intensity={1} /> */}

        {/* Auto-center & scale model */}
        <Center>
          <Model />
        </Center>

        {/* Studio-like reflections */}
        <Environment preset="studio" />

        {/* Orbit Controls */}
        <OrbitControls target={[0, 0, 0]} />
      </Canvas>
    </div>
  );
}
