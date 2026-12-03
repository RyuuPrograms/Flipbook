import { Canvas } from '@react-three/fiber'
import { Sparkles, MeshReflectorMaterial, SpotLight } from '@react-three/drei'

export default function Scene() {
  return (
    <Canvas dpr={[1, 1.5]} camera={{ position: [0, 1.5, 7], fov: 45 }} gl={{ antialias: true, powerPreference: 'high-performance' }}>
      <color attach="background" args={['#02040c']} />
      <fog attach="fog" args={['#02040c', 6, 18]} />
      <ambientLight intensity={0.25} color="#8aa0ff" />
      <SpotLight position={[0, 8, 2]} angle={0.45} penumbra={1} intensity={60} color="#ffd98a" attenuation={9} anglePower={5} distance={14} />
      <mesh position={[0, -1.6, 0]}>
        <cylinderGeometry args={[2.6, 3, 0.5, 64]} />
        <meshStandardMaterial color="#1a1208" metalness={0.8} roughness={0.35} />
      </mesh>
      <mesh rotation-x={-Math.PI / 2} position={[0, -1.86, 0]}>
        <planeGeometry args={[30, 30]} />
        <MeshReflectorMaterial blur={[300, 80]} resolution={512} mixBlur={1} mixStrength={25} roughness={1} color="#050814" metalness={0.6} mirror={0.4} />
      </mesh>
      <Sparkles count={120} scale={[12, 7, 8]} size={2.2} speed={0.25} color="#f3d98a" opacity={0.7} />
    </Canvas>
  )
}
