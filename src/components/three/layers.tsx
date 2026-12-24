"use client";

import { useMemo } from "react";
import * as THREE from "three";

/* ------------------------------------------------------------------ */
/*  Shared helpers                                                     */
/* ------------------------------------------------------------------ */

export interface LayerVisualProps {
  /** selected from the side panel → warm emissive glow */
  selected?: boolean;
  hovered?: boolean;
}

/** deterministic pseudo-random generator so layer details never change between renders */
function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const glow = (selected?: boolean, hovered?: boolean) => ({
  emissive: "#6b3305",
  emissiveIntensity: selected ? 0.5 : hovered ? 0.22 : 0,
});

/** radius of the top-bun dome profile at a given height */
function bunRadiusAt(y: number): number {
  const prof: [number, number][] = [
    [0.08, 1.0],
    [0.18, 1.04],
    [0.32, 1.0],
    [0.44, 0.9],
    [0.54, 0.72],
    [0.6, 0.45],
    [0.63, 0.16],
  ];
  if (y <= prof[0][0]) return 1.02;
  for (let i = 1; i < prof.length; i++) {
    if (y <= prof[i][0]) {
      const [y0, r0] = prof[i - 1];
      const [y1, r1] = prof[i];
      const t = (y - y0) / (y1 - y0);
      return r0 + (r1 - r0) * t;
    }
  }
  return 0.1;
}

/* ------------------------------------------------------------------ */
/*  Buns                                                               */
/* ------------------------------------------------------------------ */

export function BunTop({ selected, hovered }: LayerVisualProps) {
  const geo = useMemo(() => {
    const pts: [number, number][] = [
      [0, 0],
      [0.55, 0],
      [0.86, 0.02],
      [1.0, 0.08],
      [1.04, 0.18],
      [1.0, 0.32],
      [0.9, 0.44],
      [0.72, 0.54],
      [0.45, 0.6],
      [0.16, 0.63],
      [0, 0.64],
    ];
    return new THREE.LatheGeometry(
      pts.map(([x, y]) => new THREE.Vector2(x, y)),
      72,
    );
  }, []);

  const seeds = useMemo(() => {
    const rng = mulberry32(11);
    const up = new THREE.Vector3(0, 1, 0);
    return Array.from({ length: 44 }, () => {
      const a = rng() * Math.PI * 2;
      const y = 0.22 + rng() * 0.4;
      const r = bunRadiusAt(y) - 0.02;
      const p = new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r);
      const k = Math.min(1.4, Math.max(0.15, 0.9 - y * 1.2));
      const n = new THREE.Vector3(Math.cos(a) * k, 1, Math.sin(a) * k).normalize();
      const q = new THREE.Quaternion().setFromUnitVectors(up, n);
      const spin = new THREE.Quaternion().setFromAxisAngle(up, rng() * Math.PI * 2);
      q.multiply(spin);
      return { p, q };
    });
  }, []);

  const seedGeo = useMemo(() => new THREE.SphereGeometry(0.045, 10, 8), []);

  return (
    <group>
      <mesh geometry={geo}>
        <meshPhysicalMaterial
          color="#e8a659"
          roughness={0.52}
          clearcoat={0.35}
          clearcoatRoughness={0.5}
          {...glow(selected, hovered)}
        />
      </mesh>
      {seeds.map((s, i) => (
        <mesh key={i} geometry={seedGeo} position={s.p} quaternion={s.q} scale={[1, 0.5, 1.5]}>
          <meshStandardMaterial color="#f7e7c3" roughness={0.55} />
        </mesh>
      ))}
    </group>
  );
}

export function BunBottom({ selected, hovered }: LayerVisualProps) {
  const geo = useMemo(() => {
    const pts: [number, number][] = [
      [0, 0.24],
      [0.62, 0.24],
      [0.85, 0.23],
      [0.97, 0.19],
      [1.03, 0.12],
      [1.03, 0.05],
      [0.99, 0.01],
      [0.9, 0],
      [0.4, 0],
      [0, 0],
    ];
    return new THREE.LatheGeometry(
      pts.map(([x, y]) => new THREE.Vector2(x, y)),
      72,
    );
  }, []);
  return (
    <mesh geometry={geo}>
      <meshPhysicalMaterial
        color="#dfa15b"
        roughness={0.55}
        clearcoat={0.3}
        clearcoatRoughness={0.55}
        {...glow(selected, hovered)}
      />
    </mesh>
  );
}

/* ------------------------------------------------------------------ */
/*  Patty                                                              */
/* ------------------------------------------------------------------ */

export function Patty({ selected, hovered }: LayerVisualProps) {
  const geo = useMemo(() => {
    const g = new THREE.CylinderGeometry(1, 1, 0.26, 56, 4);
    const pos = g.attributes.position as THREE.BufferAttribute;
    const v = new THREE.Vector3();
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i);
      const r = Math.hypot(v.x, v.z);
      if (r > 0.001) {
        const n =
          0.045 * Math.sin(9 * v.x + 3.1 * v.z) +
          0.03 * Math.sin(6.3 * v.z - 8 * v.x) +
          0.022 * Math.sin(15 * v.x);
        const k = (r + n) / r;
        v.x *= k;
        v.z *= k;
      }
      if (v.y > 0) v.y += 0.018 * Math.sin(v.x * 11) + 0.014 * Math.cos(v.z * 13);
      else if (v.y < 0) v.y -= 0.012 * Math.sin(v.x * 9 + 1) + 0.01 * Math.cos(v.z * 11);
      pos.setXYZ(i, v.x, v.y, v.z);
    }
    g.computeVertexNormals();
    return g;
  }, []);

  return (
    <mesh geometry={geo}>
      <meshStandardMaterial color="#4e2a18" roughness={0.92} metalness={0.05} {...glow(selected, hovered)} />
    </mesh>
  );
}

/* ------------------------------------------------------------------ */
/*  Cheese                                                             */
/* ------------------------------------------------------------------ */

function cheeseGeometry(holes: { x: number; y: number; r: number }[]) {
  const w = 0.98;
  const r = 0.26;
  const s = new THREE.Shape();
  s.moveTo(-w + r, -w);
  s.lineTo(w - r, -w);
  s.absarc(w - r, -w + r, r, -Math.PI / 2, 0, false);
  s.lineTo(w, w - r);
  s.absarc(w - r, w - r, r, 0, Math.PI / 2, false);
  s.lineTo(-w + r, w);
  s.absarc(-w + r, w - r, r, Math.PI / 2, Math.PI, false);
  s.lineTo(-w, -w + r);
  s.absarc(-w + r, -w + r, r, Math.PI, (Math.PI * 3) / 2, false);
  for (const h of holes) {
    const p = new THREE.Path();
    p.absarc(h.x, h.y, h.r, 0, Math.PI * 2, true);
    s.holes.push(p);
  }
  const g = new THREE.ExtrudeGeometry(s, {
    depth: 0.07,
    bevelEnabled: true,
    bevelThickness: 0.018,
    bevelSize: 0.02,
    bevelSegments: 3,
    curveSegments: 12,
  });
  g.rotateX(-Math.PI / 2);
  // sagging corners
  const pos = g.attributes.position as THREE.BufferAttribute;
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const d = Math.max(Math.abs(v.x), Math.abs(v.z));
    const over = d - 0.6;
    if (over > 0) {
      v.y -= over * 0.5 * (0.75 + 0.25 * Math.sin(3 * v.x + 2 * v.z));
      pos.setXYZ(i, v.x, v.y, v.z);
    }
  }
  g.computeVertexNormals();
  g.translate(0, 0.055, 0);
  return g;
}

export function CheeseAmerican({ selected, hovered }: LayerVisualProps) {
  const geo = useMemo(() => cheeseGeometry([]), []);
  return (
    <mesh geometry={geo}>
      <meshPhysicalMaterial
        color="#f2a93b"
        roughness={0.38}
        clearcoat={0.45}
        clearcoatRoughness={0.4}
        {...glow(selected, hovered)}
      />
    </mesh>
  );
}

export function CheeseSwiss({ selected, hovered }: LayerVisualProps) {
  const geo = useMemo(
    () =>
      cheeseGeometry([
        { x: -0.42, y: -0.3, r: 0.1 },
        { x: 0.3, y: -0.44, r: 0.075 },
        { x: 0.44, y: 0.22, r: 0.11 },
        { x: -0.2, y: 0.4, r: 0.08 },
        { x: 0.02, y: -0.05, r: 0.065 },
        { x: -0.5, y: 0.15, r: 0.07 },
      ]),
    [],
  );
  return (
    <mesh geometry={geo}>
      <meshPhysicalMaterial
        color="#f6c453"
        roughness={0.4}
        clearcoat={0.4}
        clearcoatRoughness={0.45}
        {...glow(selected, hovered)}
      />
    </mesh>
  );
}

/* ------------------------------------------------------------------ */
/*  Fresh layers                                                       */
/* ------------------------------------------------------------------ */

export function Lettuce({ selected, hovered }: LayerVisualProps) {
  const geo = useMemo(() => {
    const N = 72;
    const pts: THREE.Vector2[] = [];
    for (let i = 0; i < N; i++) {
      const a = (i / N) * Math.PI * 2;
      const r = 1.06 + 0.09 * Math.sin(7 * a) + 0.05 * Math.sin(12 * a + 1.7);
      pts.push(new THREE.Vector2(Math.cos(a) * r, Math.sin(a) * r));
    }
    const shape = new THREE.Shape(pts);
    const g = new THREE.ExtrudeGeometry(shape, {
      depth: 0.05,
      bevelEnabled: true,
      bevelThickness: 0.012,
      bevelSize: 0.012,
      bevelSegments: 2,
      curveSegments: 8,
    });
    g.rotateX(-Math.PI / 2);
    const pos = g.attributes.position as THREE.BufferAttribute;
    const v = new THREE.Vector3();
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i);
      const rr = Math.hypot(v.x, v.z);
      if (rr > 0.45) {
        v.y += (rr - 0.45) * 0.22 * Math.sin(6 * Math.atan2(v.z, v.x));
        pos.setXYZ(i, v.x, v.y, v.z);
      }
    }
    g.computeVertexNormals();
    g.translate(0, 0.04, 0);
    return g;
  }, []);

  return (
    <mesh geometry={geo}>
      <meshPhysicalMaterial
        color="#6fb844"
        roughness={0.5}
        sheen={0.5}
        sheenColor="#a9e86f"
        {...glow(selected, hovered)}
      />
    </mesh>
  );
}

export function Tomato({ selected, hovered }: LayerVisualProps) {
  return (
    <group>
      <mesh position={[0, 0.05, 0]}>
        <cylinderGeometry args={[0.92, 0.92, 0.1, 56]} />
        <meshPhysicalMaterial
          color="#d9382a"
          roughness={0.32}
          clearcoat={0.5}
          clearcoatRoughness={0.35}
          {...glow(selected, hovered)}
        />
      </mesh>
      <mesh position={[0, 0.106, 0]}>
        <cylinderGeometry args={[0.72, 0.72, 0.014, 48]} />
        <meshStandardMaterial color="#ee6a52" roughness={0.45} />
      </mesh>
    </group>
  );
}

export function Avocado({ selected, hovered }: LayerVisualProps) {
  return (
    <group>
      <mesh position={[0, 0.045, 0]}>
        <cylinderGeometry args={[0.9, 0.9, 0.09, 56]} />
        <meshStandardMaterial color="#7fae4e" roughness={0.5} {...glow(selected, hovered)} />
      </mesh>
      <mesh position={[0, 0.096, 0]}>
        <cylinderGeometry args={[0.7, 0.7, 0.014, 48]} />
        <meshStandardMaterial color="#b4d18a" roughness={0.55} />
      </mesh>
      <mesh position={[0, 0.048, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.9, 0.024, 10, 64]} />
        <meshStandardMaterial color="#55703a" roughness={0.6} />
      </mesh>
    </group>
  );
}

/* ------------------------------------------------------------------ */
/*  Toppings                                                           */
/* ------------------------------------------------------------------ */

export function CrispyOnions({ selected, hovered }: LayerVisualProps) {
  const items = useMemo(() => {
    const rng = mulberry32(7);
    const colors = ["#c98a3b", "#b9762f", "#d89a45"];
    return Array.from({ length: 18 }, () => {
      const a = rng() * Math.PI * 2;
      const rr = Math.sqrt(rng()) * 0.72;
      return {
        x: Math.cos(a) * rr,
        z: Math.sin(a) * rr,
        y: 0.035 + (rng() - 0.5) * 0.04,
        r: 0.07 + rng() * 0.13,
        tube: 0.02 + rng() * 0.014,
        ry: rng() * Math.PI,
        rx: (rng() - 0.5) * 0.7,
        color: colors[Math.floor(rng() * colors.length)],
      };
    });
  }, []);

  return (
    <group>
      {items.map((it, i) => (
        <mesh key={i} position={[it.x, it.y, it.z]} rotation={[it.rx, it.ry, 0]}>
          <torusGeometry args={[it.r, it.tube, 8, 22]} />
          <meshStandardMaterial color={it.color} roughness={0.8} {...glow(selected, hovered)} />
        </mesh>
      ))}
    </group>
  );
}

export function Sauce({ selected, hovered }: LayerVisualProps) {
  const geo = useMemo(() => {
    const N = 72;
    const pts: THREE.Vector2[] = [];
    for (let i = 0; i < N; i++) {
      const a = (i / N) * Math.PI * 2;
      const r = 0.9 + 0.07 * Math.sin(6 * a + 0.5) + 0.04 * Math.sin(11 * a + 2);
      pts.push(new THREE.Vector2(Math.cos(a) * r, Math.sin(a) * r));
    }
    const shape = new THREE.Shape(pts);
    const g = new THREE.ExtrudeGeometry(shape, {
      depth: 0.05,
      bevelEnabled: true,
      bevelThickness: 0.016,
      bevelSize: 0.018,
      bevelSegments: 3,
      curveSegments: 8,
    });
    g.rotateX(-Math.PI / 2);
    // drips at a few angles
    const drips = [0.3, 1.8, 3.4, 4.9];
    const pos = g.attributes.position as THREE.BufferAttribute;
    const v = new THREE.Vector3();
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i);
      const rr = Math.hypot(v.x, v.z);
      if (rr > 0.68) {
        const a = Math.atan2(v.z, v.x);
        for (const d of drips) {
          let dist = Math.abs(a - d);
          dist = Math.min(dist, Math.PI * 2 - dist);
          if (dist < 0.32) {
            v.y -= (1 - dist / 0.32) * (rr - 0.68) * 0.55;
            break;
          }
        }
        pos.setXYZ(i, v.x, v.y, v.z);
      }
    }
    g.computeVertexNormals();
    g.translate(0, 0.03, 0);
    return g;
  }, []);

  return (
    <mesh geometry={geo}>
      <meshPhysicalMaterial
        color="#de6a24"
        roughness={0.3}
        clearcoat={0.7}
        clearcoatRoughness={0.3}
        {...glow(selected, hovered)}
      />
    </mesh>
  );
}

/* ------------------------------------------------------------------ */
/*  Presentation board                                                 */
/* ------------------------------------------------------------------ */

export function ServingBoard() {
  return (
    <group>
      <mesh position={[0, -0.05, 0]}>
        <cylinderGeometry args={[1.58, 1.58, 0.1, 64]} />
        <meshStandardMaterial color="#7a5230" roughness={0.75} />
      </mesh>
      <mesh position={[0, 0.006, 0]}>
        <cylinderGeometry args={[1.42, 1.42, 0.012, 64]} />
        <meshStandardMaterial color="#8a5f3a" roughness={0.7} />
      </mesh>
    </group>
  );
}
