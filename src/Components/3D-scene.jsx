import { useRef, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { PerspectiveCamera, OrbitControls, Float, Plane } from '@react-three/drei';
import * as THREE from 'three';

function AnimatedPlane() {
  const meshRef = useRef();
  const materialRef = useRef();

  useFrame(({ mouse }) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = mouse.y * 0.3;
      meshRef.current.rotation.y = mouse.x * 0.3;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={meshRef} position={[0, 0, 0]} scale={[2.5, 1.8, 1]}>
        <planeGeometry args={[1, 1, 32, 32]} />
        <meshPhysicalMaterial
          ref={materialRef}
          map={null}
          color="#1a472a"
          metalness={0.2}
          roughness={0.4}
          envMapIntensity={1}
        />
      </mesh>
    </Float>
  );
}

function FloatingBox({ position, color, scale, speed }) {
  const meshRef = useRef();

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.x += speed * 0.01;
      meshRef.current.rotation.y += speed * 0.015;
      meshRef.current.position.y += Math.sin(Date.now() * 0.001) * 0.002;
    }
  });

  return (
    <mesh ref={meshRef} position={position} scale={scale}>
      <boxGeometry args={[1, 1, 1]} />
      <meshPhysicalMaterial
        color={color}
        metalness={0.5}
        roughness={0.3}
        emissive={color}
        emissiveIntensity={0.3}
      />
    </mesh>
  );
}

function Scene3D() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 50 }}
      style={{ background: 'linear-gradient(135deg, #0f2818 0%, #1a472a 50%, #0d1f14 100%)' }}
    >
      <PerspectiveCamera makeDefault position={[0, 0, 6]} />
      
      <ambientLight intensity={1.5} color="#ffffff" />
      <pointLight position={[10, 10, 10]} intensity={1} color="#e8d5b7" />
      <pointLight position={[-10, -10, 5]} intensity={0.5} color="#8b5a2b" />
      
      <AnimatedPlane />
      
      <FloatingBox position={[-3, 1.5, -2]} color="#d4af37" scale={[0.4, 0.4, 0.4]} speed={2} />
      <FloatingBox position={[3, -1, -3]} color="#c41e3a" scale={[0.3, 0.3, 0.3]} speed={3} />
      <FloatingBox position={[0, 2, -4]} color="#8b5a2b" scale={[0.35, 0.35, 0.35]} speed={1.5} />
      
      <OrbitControls 
        enableZoom={false}
        autoRotate
        autoRotateSpeed={1}
        enablePan={false}
      />
    </Canvas>
  );
}

export default Scene3D;
