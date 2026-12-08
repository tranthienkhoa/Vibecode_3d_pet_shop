"use client";

import Image from "next/image";
import { Suspense, useEffect, useMemo } from "react";
import * as THREE from "three";
import { Canvas } from "@react-three/fiber";
import { Center, OrbitControls, useGLTF } from "@react-three/drei";

const COLOR_HEX: Record<string, string> = {
  White: "#FFFFFF",
  Black: "#1A1A1A",
  Brown: "#8B4513",
  Pink: "#FFC0CB",
};

interface Viewer3DProps {
  modelUrl?: string | null;
  color?: string;
  image?: string;
  productName?: string;
}

function Model({ url, color }: { url: string; color: string }) {
  const { scene } = useGLTF(url);

  const clonedScene = useMemo(() => {
    const clone = scene.clone(true);
    clone.traverse((child) => {
      if (child instanceof THREE.Mesh && child.material) {
        if (Array.isArray(child.material)) {
          child.material = child.material.map((m) => m.clone());
        } else {
          child.material = child.material.clone();
        }
      }
    });
    return clone;
  }, [scene]);

  useEffect(() => {
    const hex = COLOR_HEX[color] ?? "#FFFFFF";
    clonedScene.traverse((child) => {
      if (child instanceof THREE.Mesh && child.material) {
        const materials = Array.isArray(child.material)
          ? child.material
          : [child.material];
        materials.forEach((mat) => {
          if ("color" in mat && mat.color instanceof THREE.Color) {
            mat.color.set(hex);
            mat.needsUpdate = true;
          }
        });
      }
    });
  }, [clonedScene, color]);

  return (
    <Center>
      <primitive object={clonedScene} scale={1.6} />
    </Center>
  );
}

export function Viewer3D({
  modelUrl,
  color = "White",
  image,
  productName = "Pet figurine",
}: Viewer3DProps) {
  const trimmedUrl = modelUrl?.trim();

  if (!trimmedUrl) {
    return (
      <div className="relative aspect-square w-full overflow-hidden rounded-xl border border-border bg-secondary">
        {image ? (
          <Image
            src={image}
            alt={productName}
            fill
            loading="lazy"
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-sm text-muted-foreground">
            No preview image
          </div>
        )}
        <div className="pointer-events-none absolute bottom-3 left-3 rounded-lg bg-card/90 px-3 py-1.5 text-xs font-semibold text-foreground shadow-xs backdrop-blur">
          3D preview coming soon
        </div>
      </div>
    );
  }

  return (
    <div className="relative aspect-square w-full overflow-hidden rounded-xl border border-border bg-muted/40">
      <Canvas camera={{ position: [0, 1.5, 3.5], fov: 45 }}>
        <ambientLight intensity={0.9} />
        <directionalLight position={[5, 5, 5]} intensity={1.2} />
        <directionalLight position={[-5, 3, -5]} intensity={0.6} />
        <Suspense fallback={null}>
          <Model url={trimmedUrl} color={color} />
        </Suspense>
        <OrbitControls enablePan={false} enableZoom={true} />
      </Canvas>
      <div className="pointer-events-none absolute bottom-3 left-3 rounded-md bg-background/80 px-2.5 py-1 text-xs text-muted-foreground backdrop-blur">
        Drag to rotate · Scroll to zoom
      </div>
    </div>
  );
}
