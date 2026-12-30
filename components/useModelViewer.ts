"use client";
import type { ModelViewerElement } from "@google/model-viewer";
import { type DetailedHTMLProps, type HTMLAttributes, useEffect, useRef, useState } from "react";

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "model-viewer": DetailedHTMLProps<HTMLAttributes<ModelViewerElement>, ModelViewerElement> &
        Record<`${string}-${string}`, unknown> & { src: string; alt: string; poster?: string; loading?: string };
    }
  }
}

export function useModelViewer() {
  const ref = useRef<ModelViewerElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const el = ref.current!;
    const onError = () => setFailed(true);
    el.addEventListener("error", onError);
    // Imported here because the library needs browser globals.
    import("@google/model-viewer")
      .then(({ ModelViewerElement }) => {
        ModelViewerElement.minimumRenderScale = 1; // by default it blurs the model whenever frames run slow
      })
      .catch(onError);
    return () => el.removeEventListener("error", onError);
  }, []);

  return { ref, failed };
}
