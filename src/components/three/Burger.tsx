"use client";

import { useMemo, useRef, useState, type ComponentType } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { useCursor } from "@react-three/drei";
import { easing } from "maath";
import {
  INGREDIENTS,
  LAYER_GAP,
  LAYER_HEIGHT,
  STACK_ORDER,
} from "@/lib/menu-data";
import type { BurgerConfig, IngredientId } from "@/types";
import {
  Avocado,
  BunBottom,
  BunTop,
  CheeseAmerican,
  CheeseSwiss,
  CrispyOnions,
  Lettuce,
  Patty,
  Sauce,
  ServingBoard,
  Tomato,
  type LayerVisualProps,
} from "./layers";

/* ------------------------------------------------------------------ */
/*  Stack builder                                                      */
/* ------------------------------------------------------------------ */

export interface StackEntry {
  id: IngredientId;
  /** y position of the layer base */
  y: number;
  /** order in the stack (used for the entry-animation stagger) */
  order: number;
  /** occurrence index of this ingredient (stable key part) */
  index: number;
}

/**
 * Builds the vertical stack from a configuration.
 * `explode` (0..1) stretches the gaps so layers visibly float apart.
 */
export function buildStack(config: BurgerConfig, explode = 0): StackEntry[] {
  const entries: StackEntry[] = [];
  let y = 0;
  let order = 0;
  for (const id of STACK_ORDER) {
    const qty = Math.max(
      0,
      Math.min(INGREDIENTS[id].maxQty, config[id] ?? 0),
    );
    const h = LAYER_HEIGHT[id];
    for (let i = 0; i < qty; i++) {
      entries.push({ id, y, order: order++, index: i });
      y += (h + LAYER_GAP) * (1 + explode * (id === "bunTop" ? 1.9 : 1.2));
    }
  }
  return entries;
}

const LAYER_MAP: Record<IngredientId, ComponentType<LayerVisualProps>> = {
  bunBottom: BunBottom,
  bunTop: BunTop,
  patty: Patty,
  cheeseAmerican: CheeseAmerican,
  cheeseSwiss: CheeseSwiss,
  lettuce: Lettuce,
  tomato: Tomato,
  avocado: Avocado,
  crispyOnions: CrispyOnions,
  sauce: Sauce,
};

/* ------------------------------------------------------------------ */
/*  Single animated layer                                              */
/* ------------------------------------------------------------------ */

function LayerInstance({
  entry,
  selected,
  onSelect,
}: {
  entry: StackEntry;
  selected: boolean;
  onSelect?: (id: IngredientId) => void;
}) {
  const { id, y, order } = entry;
  const grp = useRef<THREE.Group>(null!);
  const startAt = useRef(-1);
  const initialized = useRef(false);
  const [hovered, setHovered] = useState(false);
  useCursor(hovered && onSelect != null);

  useFrame((state, dt) => {
    const g = grp.current;
    if (!g) return;
    if (startAt.current < 0) startAt.current = state.clock.elapsedTime + order * 0.085;
    const t = state.clock.elapsedTime - startAt.current;
    if (t < 0) {
      g.visible = false;
      return;
    }
    if (!initialized.current) {
      initialized.current = true;
      g.visible = true;
      g.position.set(0, y + 2.2 + order * 0.1, 0);
      g.scale.setScalar(0.01);
    }
    easing.damp3(g.position, [0, y, 0], 0.16, dt);
    easing.damp3(g.scale, selected ? [1.045, 1.045, 1.045] : [1, 1, 1], 0.22, dt);
  });

  const Comp = LAYER_MAP[id];
  return (
    <group
      ref={grp}
      onPointerOver={(e) => {
        if (!onSelect) return;
        e.stopPropagation();
        setHovered(true);
      }}
      onPointerOut={() => setHovered(false)}
      onClick={(e) => {
        if (!onSelect) return;
        e.stopPropagation();
        onSelect(id);
      }}
    >
      <Comp selected={selected} hovered={hovered} />
    </group>
  );
}

/* ------------------------------------------------------------------ */
/*  Full burger                                                        */
/* ------------------------------------------------------------------ */

export interface BurgerProps {
  config: BurgerConfig;
  /** 0..1 — spreads the layers apart */
  explode?: number;
  /** continuous rotation speed in rad/s */
  spin?: number;
  /** 0..1 scroll progress of the hero — rotates the burger as you scroll */
  scrollRef?: { current: number };
  selected?: IngredientId | null;
  onSelect?: (id: IngredientId) => void;
  showBoard?: boolean;
  floatBob?: boolean;
}

export default function Burger({
  config,
  explode = 0,
  spin = 0,
  scrollRef,
  selected,
  onSelect,
  showBoard = true,
  floatBob = true,
}: BurgerProps) {
  const entries = useMemo(() => buildStack(config, explode), [config, explode]);
  const spinGrp = useRef<THREE.Group>(null!);
  const bobGrp = useRef<THREE.Group>(null!);
  const spinAcc = useRef(0);

  useFrame((state, dt) => {
    spinAcc.current += spin * dt;
    const s = scrollRef?.current ?? 0;
    if (spinGrp.current) {
      spinGrp.current.rotation.y = spinAcc.current + s * Math.PI * 1.35;
    }
    if (bobGrp.current && floatBob) {
      bobGrp.current.position.y = Math.sin(state.clock.elapsedTime * 0.85) * 0.035;
    }
  });

  return (
    <group ref={spinGrp}>
      <group ref={bobGrp}>
        {showBoard && <ServingBoard />}
        {entries.map((entry) => (
          <LayerInstance
            key={`${entry.id}-${entry.index}`}
            entry={entry}
            selected={selected === entry.id}
            onSelect={onSelect}
          />
        ))}
      </group>
    </group>
  );
}
