"use client";

/**
 * The Atelier — a 3D interpretation of the studio's signature
 * installation: a concentric ribbed arch, an organic balloon garland
 * in espresso / champagne / chrome / ivory, a flowing silk drape,
 * real-touch hydrangea clusters, fluted plinths and a mirror ball.
 * Everything is procedural (no model downloads) to stay light.
 */

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer, Sparkles } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

type Props = { quality: "high" | "low"; reduced: boolean; active: boolean };

/* ───────── deterministic randomness so layout is stable ───────── */
function rng(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}
const ease = (t: number) => 1 - Math.pow(1 - Math.min(Math.max(t, 0), 1), 4);

/* ───────── Concentric ribbed arch ───────── */
function archCurve(r: number, h: number) {
  const pts: THREE.Vector3[] = [];
  const steps = 10;
  for (let i = 0; i <= steps; i++) pts.push(new THREE.Vector3(-r, (h * i) / steps, 0));
  for (let i = 1; i < 40; i++) {
    const a = Math.PI - (Math.PI * i) / 40;
    pts.push(new THREE.Vector3(Math.cos(a) * r, h + Math.sin(a) * r, 0));
  }
  for (let i = steps; i >= 0; i--) pts.push(new THREE.Vector3(r, (h * i) / steps, 0));
  return new THREE.CatmullRomCurve3(pts, false, "centripetal");
}

function RibbedArch() {
  const { tubes, panel } = useMemo(() => {
    const tubes: THREE.TubeGeometry[] = [];
    const R = 1.75;
    for (let i = 0; i < 12; i++) {
      const r = R - i * 0.13;
      if (r < 0.2) break;
      tubes.push(new THREE.TubeGeometry(archCurve(r, 1.7), 160, 0.052, 10, false));
    }
    const s = new THREE.Shape();
    s.moveTo(-R - 0.06, 0);
    s.lineTo(-R - 0.06, 1.7);
    s.absarc(0, 1.7, R + 0.06, Math.PI, 0, true);
    s.lineTo(R + 0.06, 0);
    s.lineTo(-R - 0.06, 0);
    const panel = new THREE.ExtrudeGeometry(s, { depth: 0.12, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 3, curveSegments: 48 });
    return { tubes, panel };
  }, []);
  return (
    <group>
      <mesh geometry={panel} position={[0, 0, -0.17]} castShadow receiveShadow>
        <meshStandardMaterial color="#f2eadf" roughness={0.6} />
      </mesh>
      {tubes.map((g, i) => (
        <mesh key={i} geometry={g} castShadow>
          <meshStandardMaterial color={i % 2 ? "#efe6da" : "#f6efe5"} roughness={0.5} />
        </mesh>
      ))}
    </group>
  );
}

/* ───────── Balloon garland (instanced per finish) ───────── */
type Balloon = { p: THREE.Vector3; s: number; phase: number; delay: number };

const FINISHES = [
  { key: "espresso", props: { color: "#33231a", roughness: 0.3, metalness: 0.05, clearcoat: 1, clearcoatRoughness: 0.08 } },
  { key: "champagne", props: { color: "#d6b98f", roughness: 0.28, metalness: 0.55, clearcoat: 1, clearcoatRoughness: 0.15 } },
  { key: "chrome", props: { color: "#dcd8d2", roughness: 0.1, metalness: 1, clearcoat: 1, clearcoatRoughness: 0.05 } },
  { key: "ivory", props: { color: "#f5eee4", roughness: 0.42, metalness: 0, clearcoat: 0.7, clearcoatRoughness: 0.2, sheen: 1, sheenColor: new THREE.Color("#fff6ea") } },
] as const;

function useGarland(count: number) {
  return useMemo(() => {
    const rand = rng(7);
    // path: up the left side of the arch, over the crown, trailing down the right
    const path = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-2.05, -0.05, 0.35),
      new THREE.Vector3(-2.0, 1.0, 0.45),
      new THREE.Vector3(-1.75, 2.35, 0.5),
      new THREE.Vector3(-0.9, 3.25, 0.45),
      new THREE.Vector3(0.1, 3.55, 0.4),
      new THREE.Vector3(0.75, 3.4, 0.4),
    ]);
    const groups: Balloon[][] = FINISHES.map(() => []);
    for (let i = 0; i < count; i++) {
      const t = i / count;
      const c = path.getPoint(Math.pow(t, 0.92));
      const spread = 0.62 * (1 - t * 0.45);
      const p = new THREE.Vector3(
        c.x + (rand() - 0.5) * spread,
        c.y + (rand() - 0.5) * spread,
        c.z + (rand() - 0.2) * 0.6,
      );
      const big = rand() < 0.18;
      const s = big ? 0.3 + rand() * 0.14 : 0.09 + rand() * 0.17;
      const f = rand();
      const finish = f < 0.42 ? 0 : f < 0.66 ? 1 : f < 0.84 ? 2 : 3;
      groups[finish].push({ p, s, phase: rand() * Math.PI * 2, delay: 0.25 + t * 1.3 + rand() * 0.25 });
    }
    // floor cluster on the right, echoing the studio's grounded clusters
    const base = new THREE.Vector3(2.15, 0.25, 0.55);
    for (let i = 0; i < Math.round(count / 6); i++) {
      const p = base.clone().add(new THREE.Vector3((rand() - 0.5) * 0.9, rand() * 0.55, (rand() - 0.5) * 0.5));
      const s = i === 0 ? 0.4 : 0.1 + rand() * 0.16;
      const finish = i === 0 ? 0 : rand() < 0.5 ? 0 : rand() < 0.5 ? 2 : 1;
      groups[finish].push({ p: i === 0 ? new THREE.Vector3(2.35, 0.48, 0.7) : p, s, phase: rand() * 6, delay: 1.2 + rand() * 0.6 });
    }
    return groups;
  }, [count]);
}

function BalloonSet({ items, finish, reduced, start }: { items: Balloon[]; finish: (typeof FINISHES)[number]; reduced: boolean; start: React.MutableRefObject<number> }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const geo = useMemo(() => {
    const g = new THREE.SphereGeometry(1, 40, 28);
    // gentle teardrop: taper the lower hemisphere
    const pos = g.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i++) {
      const y = pos.getY(i);
      const k = y < 0 ? 1 - Math.pow(-y, 2.2) * 0.14 : 1;
      pos.setXYZ(i, pos.getX(i) * k, y * 1.07, pos.getZ(i) * k);
    }
    g.computeVertexNormals();
    return g;
  }, []);

  useFrame(({ clock }) => {
    const m = ref.current;
    if (!m) return;
    const now = clock.getElapsedTime() - start.current;
    items.forEach((b, i) => {
      const k = reduced ? 1 : ease((now - b.delay) / 1.6);
      const bob = reduced ? 0 : Math.sin(now * 0.8 + b.phase) * 0.035;
      dummy.position.set(b.p.x, b.p.y - (1 - k) * 4.5 + bob, b.p.z);
      dummy.rotation.set(Math.sin(now * 0.5 + b.phase) * 0.06, b.phase, Math.cos(now * 0.4 + b.phase) * 0.05);
      dummy.scale.setScalar(b.s * (0.3 + 0.7 * k));
      dummy.updateMatrix();
      m.setMatrixAt(i, dummy.matrix);
    });
    m.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={ref} args={[geo, undefined, items.length]} castShadow frustumCulled={false}>
      <meshPhysicalMaterial {...finish.props} envMapIntensity={1.2} />
    </instancedMesh>
  );
}

/* ───────── Flowing silk drape ───────── */
function Drape({ reduced }: { reduced: boolean }) {
  const ref = useRef<THREE.Mesh>(null);
  const U = 90, V = 10;
  const { geo, curve } = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.55, 2.9, 0.32),
      new THREE.Vector3(-0.4, 2.35, 0.42),
      new THREE.Vector3(0.7, 1.75, 0.38),
      new THREE.Vector3(1.55, 1.2, 0.3),
      new THREE.Vector3(1.95, 0.2, 0.32),
      new THREE.Vector3(2.05, -0.05, 0.6),
    ]);
    const g = new THREE.PlaneGeometry(1, 1, U, V);
    return { geo: g, curve };
  }, []);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = reduced ? 0 : clock.getElapsedTime();
    const pos = geo.attributes.position as THREE.BufferAttribute;
    let idx = 0;
    for (let j = 0; j <= V; j++) {
      const v = j / V;
      for (let i = 0; i <= U; i++) {
        const u = i / U;
        const c = curve.getPoint(u);
        const width = 0.42 + Math.sin(u * Math.PI) * 0.75; // gathered ends, full belly
        const fold = Math.sin(v * Math.PI * 4 + u * 3) * 0.05 * Math.sin(u * Math.PI);
        const wave = Math.sin(u * 9 - t * 1.1 + v * 2) * 0.035 * Math.sin(u * Math.PI);
        pos.setXYZ(idx++, c.x + (v - 0.5) * width * 0.55, c.y - (v - 0.5) * width * 0.75, c.z + fold + wave + v * 0.08);
      }
    }
    pos.needsUpdate = true;
    geo.computeVertexNormals();
  });

  return (
    <mesh ref={ref} geometry={geo} castShadow frustumCulled={false}>
      <meshPhysicalMaterial color="#ead9c3" side={THREE.DoubleSide} roughness={0.42} sheen={1} sheenRoughness={0.35} sheenColor={"#fff3e2"} clearcoat={0.25} />
    </mesh>
  );
}

/* ───────── Real-touch hydrangea clusters ───────── */
function Hydrangea({ position, scale = 1, palette }: { position: [number, number, number]; scale?: number; palette: string[] }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const N = 70;
  useEffect(() => {
    const m = ref.current;
    if (!m) return;
    const rand = rng(Math.round(position[0] * 100 + 13));
    const d = new THREE.Object3D();
    const col = new THREE.Color();
    for (let i = 0; i < N; i++) {
      const u = rand() * Math.PI * 2;
      const v = Math.acos(1 - rand() * 1.2);
      const r = 0.3 * (0.85 + rand() * 0.2);
      d.position.set(Math.sin(v) * Math.cos(u) * r, Math.cos(v) * r * 0.85, Math.sin(v) * Math.sin(u) * r);
      d.lookAt(d.position.clone().multiplyScalar(2));
      d.scale.set(0.075, 0.075, 0.03);
      d.updateMatrix();
      m.setMatrixAt(i, d.matrix);
      m.setColorAt(i, col.set(palette[Math.floor(rand() * palette.length)]));
    }
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
  }, [palette, position]);
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, N]} position={position} scale={scale} castShadow>
      <sphereGeometry args={[1, 12, 8]} />
      <meshStandardMaterial roughness={0.7} />
    </instancedMesh>
  );
}

/* ───────── Fluted plinth ───────── */
function Plinth({ position, height, color }: { position: [number, number, number]; height: number; color: string }) {
  const geo = useMemo(() => {
    const g = new THREE.CylinderGeometry(0.34, 0.34, height, 96, 1, false);
    const p = g.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), z = p.getZ(i), y = p.getY(i);
      if (Math.abs(Math.abs(y) - height / 2) < 1e-4 && Math.hypot(x, z) < 0.01) continue;
      const a = Math.atan2(z, x);
      const k = 1 + Math.abs(Math.cos(a * 16)) * 0.045;
      p.setX(i, x * k); p.setZ(i, z * k);
    }
    g.computeVertexNormals();
    return g;
  }, [height]);
  return (
    <mesh geometry={geo} position={[position[0], position[1] + height / 2, position[2]]} castShadow receiveShadow>
      <meshStandardMaterial color={color} roughness={0.55} />
    </mesh>
  );
}

/* ───────── Mirror ball ───────── */
function MirrorBall({ position, radius = 0.42, reduced }: { position: [number, number, number]; radius?: number; reduced: boolean }) {
  const group = useRef<THREE.Group>(null);
  const tiles = useRef<THREE.InstancedMesh>(null);
  const count = useMemo(() => {
    let n = 0;
    for (let lat = 1; lat < 18; lat++) n += Math.max(6, Math.round(36 * Math.sin((lat / 18) * Math.PI)));
    return n;
  }, []);
  useEffect(() => {
    const m = tiles.current;
    if (!m) return;
    const d = new THREE.Object3D();
    let i = 0;
    const size = (Math.PI * radius) / 18;
    for (let lat = 1; lat < 18; lat++) {
      const phi = (lat / 18) * Math.PI;
      const ring = Math.max(6, Math.round(36 * Math.sin(phi)));
      for (let j = 0; j < ring; j++) {
        const th = (j / ring) * Math.PI * 2 + (lat % 2) * 0.08;
        d.position.set(Math.sin(phi) * Math.cos(th) * radius, Math.cos(phi) * radius, Math.sin(phi) * Math.sin(th) * radius);
        d.lookAt(0, 0, 0);
        d.scale.set(size * 0.9, size * 0.9, 1);
        d.updateMatrix();
        m.setMatrixAt(i++, d.matrix);
      }
    }
    m.instanceMatrix.needsUpdate = true;
  }, [radius]);
  useFrame((_, dt) => { if (group.current && !reduced) group.current.rotation.y += dt * 0.25; });
  return (
    <group ref={group} position={position}>
      <mesh castShadow>
        <sphereGeometry args={[radius * 0.97, 32, 24]} />
        <meshStandardMaterial color="#2a2522" roughness={0.6} />
      </mesh>
      <instancedMesh ref={tiles} args={[undefined, undefined, count]}>
        <planeGeometry args={[1, 1]} />
        <meshStandardMaterial color="#f2efea" metalness={1} roughness={0.08} side={THREE.DoubleSide} envMapIntensity={2.2} />
      </instancedMesh>
    </group>
  );
}

/* ───────── Composition + camera choreography ───────── */
function Composition({ quality, reduced }: { quality: Props["quality"]; reduced: boolean }) {
  const root = useRef<THREE.Group>(null);
  const { size, camera, clock } = useThree();
  const start = useRef(0);
  const garland = useGarland(quality === "high" ? 92 : 50);
  const mobile = size.width < 700;

  useEffect(() => { start.current = clock.getElapsedTime() + 0.2; }, [clock]);

  const pointer = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const on = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", on, { passive: true });
    return () => window.removeEventListener("pointermove", on);
  }, []);

  useFrame(({ clock }) => {
    const g = root.current;
    if (!g) return;
    const t = clock.getElapsedTime() - start.current;
    const scroll = Math.min(window.scrollY / window.innerHeight, 1.2);
    const intro = reduced ? 1 : ease(t / 3);
    const px = reduced ? 0 : pointer.current.x;
    const py = reduced ? 0 : pointer.current.y;
    g.rotation.y += ((-0.32 + intro * 0.32) + px * 0.16 + scroll * 0.25 - g.rotation.y) * 0.05;
    g.rotation.x += (py * 0.05 - g.rotation.x) * 0.05;
    camera.position.x += (px * 0.35 - camera.position.x) * 0.04;
    camera.position.y += ((mobile ? 0.1 : 0.2) - py * 0.2 - camera.position.y) * 0.04;
    camera.position.z = (mobile ? 9.6 : 12.6) - intro * 0.9 + scroll * 1.6;
    camera.lookAt(mobile ? 0.15 : 0.6, mobile ? 0 : 0.1, 0);
  });

  const offset: [number, number, number] = mobile ? [0.1, -1.75, 0] : [2.6, -2.25, 0];
  const scale = mobile ? 0.95 : 0.92;

  return (
    <group ref={root}>
      <group position={offset} scale={scale}>
        <RibbedArch />
        <Drape reduced={reduced} />
        {FINISHES.map((f, i) => (
          <BalloonSet key={f.key} items={garland[i]} finish={f} reduced={reduced} start={start} />
        ))}
        <Hydrangea position={[-1.85, 0.25, 0.75]} palette={["#f5efe6", "#efe2d0", "#e8cfc2", "#fbf7f1"]} />
        <Hydrangea position={[0.85, 3.3, 0.7]} scale={0.8} palette={["#f5efe6", "#d9bf98", "#efe2d0"]} />
        <Hydrangea position={[1.35, 1.12, 0.95]} scale={0.6} palette={["#f5efe6", "#e8cfc2", "#fbf7f1"]} />
        <Plinth position={[0.35, 0, 0.75]} height={0.85} color="#2c1f18" />
        <Plinth position={[1.15, 0, 0.6]} height={1.15} color="#f1e8dc" />
        <MirrorBall position={[0.35, 0.85 + 0.42, 0.75]} reduced={reduced} />
        <MirrorBall position={[-1.2, 0.22, 1.25]} radius={0.22} reduced={reduced} />
        <mesh rotation-x={-Math.PI / 2} position={[0.2, 0.004, 0.4]} receiveShadow>
          <circleGeometry args={[2.9, 64]} />
          <meshStandardMaterial color="#e8dccb" roughness={0.9} />
        </mesh>
        <ContactShadows position={[0.2, 0.01, 0.4]} opacity={0.38} scale={9} blur={2.6} far={3} color="#3b2a20" resolution={quality === "high" ? 512 : 256} />
      </group>
      <Sparkles count={quality === "high" ? 60 : 24} scale={[12, 6, 4]} size={2.2} speed={reduced ? 0 : 0.25} color="#c4a57c" opacity={0.7} />
    </group>
  );
}

export default function HeroScene({ quality, reduced, active }: Props) {
  const [ok, setOk] = useState(true);
  return ok ? (
    <Canvas
      className="!absolute inset-0"
      frameloop={active ? "always" : "never"}
      dpr={quality === "high" ? [1, 1.75] : [1, 1.3]}
      camera={{ position: [0, 0.2, 10.5], fov: 34 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.05;
        gl.domElement.addEventListener("webglcontextlost", () => setOk(false));
      }}
      aria-hidden
    >
      <ambientLight intensity={0.45} color="#fff1e2" />
      <directionalLight position={[-4, 7, 6]} intensity={1.6} color="#fff0de" />
      <directionalLight position={[6, 2, 3]} intensity={0.5} color="#ffd8b0" />
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={3} position={[0, 5, 4]} scale={[10, 2, 1]} color="#fff6ea" />
        <Lightformer form="rect" intensity={1.8} position={[-6, 1, 2]} rotation-y={Math.PI / 2} scale={[8, 3, 1]} color="#ffe7cc" />
        <Lightformer form="rect" intensity={1.2} position={[6, 0, 1]} rotation-y={-Math.PI / 2} scale={[8, 2, 1]} color="#f7f2ec" />
        <Lightformer form="ring" intensity={2} position={[2, 3, 6]} scale={2} color="#ffffff" />
        <Lightformer form="rect" intensity={0.6} position={[0, -3, 3]} rotation-x={Math.PI / 2} scale={[10, 4, 1]} color="#c9a57c" />
      </Environment>
      <Composition quality={quality} reduced={reduced} />
    </Canvas>
  ) : null;
}
