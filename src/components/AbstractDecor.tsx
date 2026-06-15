import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, Float, MeshDistortMaterial } from '@react-three/drei';

export default function AbstractDecor() {
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 45 }} className="w-full h-full cursor-grab active:cursor-grabbing">
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} color="#fdfbf7" />
      
      <Float speed={2} rotationIntensity={1.5} floatIntensity={2}>
        <mesh position={[2, 0, -1]} scale={1.2}>
          <torusGeometry args={[1, 0.4, 32, 100]} />
          <meshPhysicalMaterial 
            color="#d4a373" 
            metalness={0.6}
            roughness={0.2}
            clearcoat={1}
            clearcoatRoughness={0.1}
          />
        </mesh>
      </Float>

      <Float speed={1.5} rotationIntensity={2} floatIntensity={1}>
         <mesh position={[-2, 0.5, -2]}>
          <sphereGeometry args={[1, 64, 64]} />
          <MeshDistortMaterial 
            color="#f4e7d3" 
            envMapIntensity={1} 
            clearcoat={1} 
            clearcoatRoughness={0.1} 
            metalness={0.2} 
            roughness={0.1}
            distort={0.4}
            speed={2}
          />
        </mesh>
      </Float>

      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
      <Environment preset="city" />
    </Canvas>
  );
}
