"use client";
import { useEffect } from "react";
import type { Product } from "@/lib/products";
import { useModelViewer } from "./useModelViewer";

export function SneakerViewer({ product }: { product: Product }) {
  const { ref, failed } = useModelViewer();

  useEffect(() => {
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) ref.current!.setAttribute("auto-rotate", "");
  }, [ref]);

  return (
    <div className="stage">
      <model-viewer
        ref={ref}
        src={`/models/${product.slug}.glb`}
        poster={`/posters/${product.slug}.webp`}
        alt={`${product.brand} ${product.name}, 3D model`}
        camera-orbit={product.orbit}
        min-camera-orbit="auto 0deg auto"
        max-camera-orbit="auto 180deg auto"
        shadow-intensity="1"
        interaction-prompt="none"
        touch-action="pan-y"
        camera-controls
      />
      {failed && <p className="stage-error">The 3D view couldn’t load. Refresh to try again.</p>}
    </div>
  );
}
