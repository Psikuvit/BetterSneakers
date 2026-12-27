"use client";
import type { ModelViewerElement } from "@google/model-viewer";
import { type DetailedHTMLProps, type HTMLAttributes, useEffect, useRef, useState } from "react";
import type { Product } from "@/lib/products";

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "model-viewer": DetailedHTMLProps<HTMLAttributes<ModelViewerElement>, ModelViewerElement> &
        Record<`${string}-${string}`, unknown> & { src: string; alt: string };
    }
  }
}

export function SneakerViewer({ product, interactive = false }: { product: Product; interactive?: boolean }) {
  const ref = useRef<ModelViewerElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const el = ref.current!;
    const onError = () => setFailed(true);
    el.addEventListener("error", onError);
    // Imported here because the library needs browser globals.
    import("@google/model-viewer").catch(onError);
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) el.setAttribute("auto-rotate", "");
    return () => el.removeEventListener("error", onError);
  }, []);

  return (
    <div className="stage" style={{ background: product.stage }}>
      <model-viewer
        ref={ref}
        src={product.model}
        alt={`${product.name} sneaker, 3D model`}
        variant-name={product.variant}
        camera-orbit="-40deg 75deg 105%"
        shadow-intensity="1"
        interaction-prompt="none"
        touch-action="pan-y"
        camera-controls={interactive || undefined}
      />
      {failed && <p className="stage-error">The 3D view couldn’t load. Refresh to try again.</p>}
    </div>
  );
}
