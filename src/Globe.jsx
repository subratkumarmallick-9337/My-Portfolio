import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";
import { useRef, useMemo } from "react";
import * as THREE from "three";

function DataVortex() {
  const particles = useRef();
  const rings = useRef();

  const count = 18000;

  const data = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);

    const purple = new THREE.Color("#b026ff");
    const blue = new THREE.Color("#008cff");
    const pink = new THREE.Color("#f472ff");

    for (let i = 0; i < count; i++) {
      const radius = 0.85 + Math.random() * 2.5;
      const branch = (i % 5) * ((Math.PI * 2) / 5);
      const spin = radius * 2.1;

      const spread = 0.16 + radius * 0.07;

      const angle =
        branch + spin + (Math.random() - 0.5) * 0.65;

      const x =
        Math.cos(angle) * radius +
        (Math.random() - 0.5) * spread;

      const z =
        Math.sin(angle) * radius +
        (Math.random() - 0.5) * spread;

      const y =
        (Math.random() - 0.5) * spread * 0.65;

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      const color = purple.clone().lerp(
        blue,
        Math.random()
      );

      if (Math.random() > 0.88) {
        color.lerp(pink, 0.8);
      }

      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;

      sizes[i] = 1.5 + Math.random() * 3;
    }

    return { positions, colors, sizes };
  }, []);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
    }),
    []
  );

  useFrame((state, delta) => {
    uniforms.uTime.value = state.clock.elapsedTime;

    if (rings.current) {
      rings.current.rotation.y += delta * 0.08;
    }
  });

  return (
    <group rotation={[0.18, 0, -0.28]}>

      {/* Black hole core */}
      <mesh>
        <sphereGeometry args={[0.8, 64, 64]} />
        <meshBasicMaterial color="#010103" />
      </mesh>

      {/* Glowing event horizon */}
      <mesh>
        <sphereGeometry args={[0.85, 64, 64]} />

        <shaderMaterial
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          vertexShader={`
            varying vec3 vNormal;
            varying vec3 vView;

            void main() {
              vec4 mvPosition =
                modelViewMatrix * vec4(position, 1.0);

              vNormal = normalize(normalMatrix * normal);
              vView = normalize(-mvPosition.xyz);

              gl_Position =
                projectionMatrix * mvPosition;
            }
          `}
          fragmentShader={`
            varying vec3 vNormal;
            varying vec3 vView;

            void main() {
              float glow = pow(
                1.0 - abs(dot(
                  normalize(vNormal),
                  normalize(vView)
                )),
                4.0
              );

              gl_FragColor = vec4(
                0.65, 0.12, 1.0,
                glow
              );
            }
          `}
        />
      </mesh>

      {/* Rotating data particles */}
      <points ref={particles}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[data.positions, 3]}
          />

          <bufferAttribute
            attach="attributes-color"
            args={[data.colors, 3]}
          />

          <bufferAttribute
            attach="attributes-aSize"
            args={[data.sizes, 1]}
          />
        </bufferGeometry>

        <shaderMaterial
          uniforms={uniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          vertexShader={`
            uniform float uTime;

            attribute float aSize;
            attribute vec3 color;

            varying vec3 vColor;

            void main() {
              vColor = color;

              vec3 p = position;

              float radius = length(p.xz);

              float angle =
                atan(p.z, p.x) +
                uTime * (0.28 / pow(radius, 0.8));

              p.x = cos(angle) * radius;
              p.z = sin(angle) * radius;

              p.y += sin(
                uTime * 1.5 + radius * 5.0
              ) * 0.025;

              vec4 mvPosition =
                modelViewMatrix * vec4(p, 1.0);

              gl_Position =
                projectionMatrix * mvPosition;

              gl_PointSize =
                aSize * (8.0 / -mvPosition.z);
            }
          `}
          fragmentShader={`
            varying vec3 vColor;

            void main() {
              float d = distance(
                gl_PointCoord,
                vec2(0.5)
              );

              if (d > 0.5) discard;

              float glow = exp(-d * d * 18.0);

              gl_FragColor = vec4(
                vColor * 1.5,
                glow
              );
            }
          `}
        />
      </points>

      {/* Inner energy rings */}
      <group ref={rings}>
        {[0.94, 1.02, 1.12, 1.25].map(
          (radius, i) => (
            <mesh
              key={i}
              rotation={[-Math.PI / 2, 0, 0]}
            >
              <torusGeometry
                args={[radius, 0.009, 12, 160]}
              />

              <meshBasicMaterial
                color={
                  ["#e879f9", "#a855f7", "#6366f1", "#38bdf8"][i]
                }
                transparent
                opacity={0.8 - i * 0.12}
              />
            </mesh>
          )
        )}
      </group>

    </group>
  );
}

export default function Globe() {
  return (
    <div className="globe-container">
      <Canvas
        camera={{
          position: [0, 4.5, 6.8],
          fov: 48,
        }}
        dpr={[1, 1.5]}
        gl={{
          alpha: true,
          antialias: true,
        }}
      >
        <Stars
          radius={30}
          depth={20}
          count={800}
          factor={2}
          fade
          speed={0.4}
        />

        <DataVortex />

        <OrbitControls
  autoRotate={true}
  autoRotateSpeed={1.5}
  enableRotate={true}
  enableZoom={false}
  enablePan={false}
  enableDamping={true}
  dampingFactor={0.05}
  minPolarAngle={Math.PI / 6}
  maxPolarAngle={Math.PI / 2.1}
/>
      </Canvas>
    </div>
  );
}