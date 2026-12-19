import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Html, Line, Sparkles, Stars } from '@react-three/drei';
import * as THREE from 'three';
import { UNIVERSE_PLANETS, type UniversePlanet } from '../../data/planets';

interface UniverseCanvas3DProps {
  hoveredId: string | null;
  onHoverPlanet: (id: string | null) => void;
  onSelectPlanet: (planet: UniversePlanet) => void;
  onCoreClick: () => void;
  reducedMotion: boolean;
  isLight: boolean;
  overclocked: boolean;
  compact: boolean;
}

const CentralCore: React.FC<{
  reducedMotion: boolean;
  isLight: boolean;
  overclocked: boolean;
  onCoreClick: () => void;
}> = ({ reducedMotion, isLight, overclocked, onCoreClick }) => {
  const coreRef = useRef<THREE.Mesh>(null);
  const cageRef = useRef<THREE.Mesh>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (reducedMotion) return;
    const boost = overclocked ? 2.4 : 1;
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.22 * boost;
    }
    if (cageRef.current) {
      cageRef.current.rotation.y -= delta * 0.14 * boost;
      cageRef.current.rotation.x += delta * 0.08 * boost;
    }
    if (ringARef.current) {
      ringARef.current.rotation.z += delta * 0.18 * boost;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.z -= delta * 0.12 * boost;
    }
  });

  const primaryColor = overclocked ? '#22d3ee' : isLight ? '#6d28d9' : '#7c3aed';
  const emissiveColor = overclocked ? '#06b6d4' : '#8b5cf6';
  const haloColor = overclocked ? '#67e8f9' : '#38bdf8';

  return (
    <group
      onClick={(e) => {
        e.stopPropagation();
        onCoreClick();
      }}
      onPointerOver={() => {
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        document.body.style.cursor = 'auto';
      }}
    >
      {/* Inner plasma core */}
      <mesh ref={coreRef}>
        <sphereGeometry args={[1.18, 48, 48]} />
        <meshStandardMaterial
          color={primaryColor}
          emissive={emissiveColor}
          emissiveIntensity={isLight ? 0.65 : 1.05}
          roughness={0.22}
          metalness={0.35}
        />
      </mesh>

      {/* Geodesic wireframe digital shell */}
      <mesh ref={cageRef} scale={1.32}>
        <icosahedronGeometry args={[1, 2]} />
        <meshBasicMaterial
          color={haloColor}
          wireframe
          transparent
          opacity={isLight ? 0.28 : 0.22}
        />
      </mesh>

      {/* Soft atmosphere */}
      <mesh scale={1.52}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshBasicMaterial
          color={emissiveColor}
          transparent
          opacity={isLight ? 0.09 : 0.14}
          side={THREE.BackSide}
          depthWrite={false}
        />
      </mesh>

      {/* Twin gyroscope rings */}
      <mesh ref={ringARef} rotation={[Math.PI * 0.44, 0.22, 0]}>
        <torusGeometry args={[1.76, 0.018, 12, 96]} />
        <meshBasicMaterial color={haloColor} transparent opacity={0.55} />
      </mesh>
      <mesh ref={ringBRef} rotation={[Math.PI * 0.62, -0.35, 0.2]}>
        <torusGeometry args={[2.02, 0.014, 12, 96]} />
        <meshBasicMaterial color="#c4b5fd" transparent opacity={0.35} />
      </mesh>

      {/* Core label */}
      <Html
        position={[0, -1.85, 0]}
        center
        distanceFactor={12}
        zIndexRange={[10, 0]}
        style={{ pointerEvents: 'none' }}
      >
        <div className="px-2.5 py-0.5 rounded-full border border-violet-glow/35 bg-[#09061a]/75 backdrop-blur-md text-[10px] font-mono tracking-[0.18em] uppercase text-[#e9e5ff] whitespace-nowrap shadow-lg">
          Jaisree · Core
        </div>
      </Html>
    </group>
  );
};

const OrbitingPlanet: React.FC<{
  planet: UniversePlanet;
  isHovered: boolean;
  onHover: (id: string | null) => void;
  onSelect: (planet: UniversePlanet) => void;
  reducedMotion: boolean;
  overclocked: boolean;
  isLight: boolean;
}> = ({ planet, isHovered, onHover, onSelect, reducedMotion, overclocked, isLight }) => {
  const groupRef = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const angleRef = useRef<number>(planet.initialAngle);

  const orbitPoints = useMemo(() => {
    const pts: [number, number, number][] = [];
    const segs = 128;
    for (let i = 0; i <= segs; i++) {
      const t = (i / segs) * Math.PI * 2;
      const x = Math.cos(t) * planet.orbitRadius;
      const z = Math.sin(t) * planet.orbitRadius;
      const y = Math.sin(t) * planet.orbitRadius * Math.sin(planet.tilt);
      pts.push([x, y, z]);
    }
    return pts;
  }, [planet.orbitRadius, planet.tilt]);

  useFrame((_, delta) => {
    const speedFactor = reducedMotion ? 0 : isHovered ? 0.25 : overclocked ? 2.1 : 1;
    angleRef.current += delta * planet.speed * speedFactor;

    const x = Math.cos(angleRef.current) * planet.orbitRadius;
    const z = Math.sin(angleRef.current) * planet.orbitRadius;
    const y = Math.sin(angleRef.current) * planet.orbitRadius * Math.sin(planet.tilt);

    if (groupRef.current) {
      groupRef.current.position.set(x, y, z);
    }
    if (meshRef.current && !reducedMotion) {
      meshRef.current.rotation.y += delta * 0.6;
      const targetScale = isHovered ? 1.38 : 1;
      meshRef.current.scale.lerp(
        new THREE.Vector3(targetScale, targetScale, targetScale),
        0.12
      );
    }
  });

  const startX = Math.cos(planet.initialAngle) * planet.orbitRadius;
  const startZ = Math.sin(planet.initialAngle) * planet.orbitRadius;
  const startY = Math.sin(planet.initialAngle) * planet.orbitRadius * Math.sin(planet.tilt);

  return (
    <group>
      {/* Orbital track */}
      <Line
        points={orbitPoints}
        color={isHovered ? planet.glowColor : isLight ? '#6d28d9' : '#8b5cf6'}
        lineWidth={isHovered ? 1.5 : 0.75}
        transparent
        opacity={isHovered ? 0.65 : isLight ? 0.22 : 0.2}
      />

      {/* Planet node */}
      <group ref={groupRef} position={[startX, startY, startZ]}>
        {/* Invisible larger hit sphere for easy clicking */}
        <mesh
          onPointerOver={(e) => {
            e.stopPropagation();
            onHover(planet.id);
            document.body.style.cursor = 'pointer';
          }}
          onPointerOut={(e) => {
            e.stopPropagation();
            onHover(null);
            document.body.style.cursor = 'auto';
          }}
          onClick={(e) => {
            e.stopPropagation();
            onSelect(planet);
          }}
        >
          <sphereGeometry args={[planet.size * 1.9, 16, 16]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>

        {/* Visible planet sphere */}
        <mesh ref={meshRef}>
          <sphereGeometry args={[planet.size, 32, 32]} />
          <meshStandardMaterial
            color={planet.color}
            emissive={planet.color}
            emissiveIntensity={isHovered ? 1.15 : isLight ? 0.45 : 0.62}
            roughness={0.28}
            metalness={0.25}
          />
        </mesh>

        {/* Outer soft halo */}
        <mesh scale={isHovered ? 1.9 : 1.48}>
          <sphereGeometry args={[planet.size, 24, 24]} />
          <meshBasicMaterial
            color={planet.glowColor}
            transparent
            opacity={isHovered ? 0.26 : 0.12}
            side={THREE.BackSide}
            depthWrite={false}
          />
        </mesh>

        {/* Optional planetary ring */}
        {planet.hasRing && (
          <mesh rotation={[Math.PI * 0.42, 0.28, 0]}>
            <torusGeometry args={[planet.size * 1.55, 0.025, 10, 64]} />
            <meshBasicMaterial
              color={planet.glowColor}
              transparent
              opacity={isHovered ? 0.85 : 0.5}
            />
          </mesh>
        )}

        {/* Always-subtle label, elevated card on hover */}
        <Html
          position={[0, planet.size + 0.48, 0]}
          center
          zIndexRange={[20, 0]}
          style={{ pointerEvents: 'none' }}
        >
          <div
            className={`transition-all duration-200 whitespace-nowrap rounded-lg border px-2.5 py-1 backdrop-blur-md shadow-lg ${
              isHovered
                ? 'bg-[#0b071e]/95 border-azure-core/60 scale-105'
                : 'bg-[#080515]/70 border-white/15 opacity-90'
            }`}
          >
            <div className="flex items-center gap-1.5">
              <span
                className="h-1.5 w-1.5 rounded-full shrink-0"
                style={{ backgroundColor: planet.glowColor }}
              />
              <span className="font-mono text-[10px] font-medium tracking-wide text-[#f4f3ff]">
                {isHovered ? planet.label : planet.shortLabel}
              </span>
            </div>
            {isHovered && (
              <p className="mt-0.5 text-[9px] font-mono text-[#9ecff8]">
                Click to explore →
              </p>
            )}
          </div>
        </Html>
      </group>
    </group>
  );
};

const CameraRig: React.FC<{
  reducedMotion: boolean;
  hoveredId: string | null;
  compact: boolean;
}> = ({ reducedMotion, hoveredId, compact }) => {
  const { camera, pointer } = useThree();
  const baseZ = compact ? 15.8 : 13.8;
  const baseY = compact ? 5.6 : 4.8;
  const targetVec = useMemo(() => new THREE.Vector3(), []);

  useFrame(() => {
    const parallaxFactor = reducedMotion || hoveredId ? 0.15 : 1.05;
    targetVec.set(
      pointer.x * parallaxFactor * 1.15,
      baseY + pointer.y * parallaxFactor * 0.55,
      baseZ
    );
    camera.position.lerp(targetVec, 0.045);
    camera.lookAt(0, -0.15, 0);
  });

  return null;
};

const UniverseScene: React.FC<UniverseCanvas3DProps> = ({
  hoveredId,
  onHoverPlanet,
  onSelectPlanet,
  onCoreClick,
  reducedMotion,
  isLight,
  overclocked,
  compact,
}) => {
  return (
    <>
      <ambientLight intensity={isLight ? 0.85 : 0.42} />
      <pointLight
        position={[0, 0, 0]}
        intensity={overclocked ? 6.5 : 4.2}
        color={overclocked ? '#22d3ee' : '#a78bfa'}
        distance={26}
      />
      <directionalLight position={[10, 12, 8]} intensity={isLight ? 1.1 : 0.65} color="#e0f2fe" />
      <directionalLight position={[-9, -6, -6]} intensity={0.35} color="#8b5cf6" />

      {!isLight && (
        <Stars
          radius={52}
          depth={38}
          count={compact ? 900 : 1700}
          factor={2.6}
          saturation={0.2}
          fade
          speed={reducedMotion ? 0 : 0.4}
        />
      )}

      {!reducedMotion && (
        <Sparkles
          count={compact ? 28 : 55}
          scale={[18, 9, 14]}
          size={isLight ? 1.8 : 2.1}
          speed={overclocked ? 0.65 : 0.22}
          color={overclocked ? '#22d3ee' : '#c4b5fd'}
          opacity={isLight ? 0.35 : 0.55}
        />
      )}

      <group position={[0, 0, 0]}>
        <CentralCore
          reducedMotion={reducedMotion}
          isLight={isLight}
          overclocked={overclocked}
          onCoreClick={onCoreClick}
        />

        {UNIVERSE_PLANETS.map((planet) => (
          <OrbitingPlanet
            key={planet.id}
            planet={planet}
            isHovered={hoveredId === planet.id}
            onHover={onHoverPlanet}
            onSelect={onSelectPlanet}
            reducedMotion={reducedMotion}
            overclocked={overclocked}
            isLight={isLight}
          />
        ))}
      </group>

      <CameraRig reducedMotion={reducedMotion} hoveredId={hoveredId} compact={compact} />
    </>
  );
};

const UniverseCanvas3D: React.FC<UniverseCanvas3DProps> = (props) => {
  return (
    <div
      className="relative h-full w-full select-none"
      aria-label="Interactive 3D Developer Universe solar system"
    >
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, props.compact ? 5.6 : 4.8, props.compact ? 15.8 : 13.8], fov: 44 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener('webglcontextlost', (e) => {
            e.preventDefault();
          });
        }}
      >
        <UniverseScene {...props} />
      </Canvas>
    </div>
  );
};

export default UniverseCanvas3D;
