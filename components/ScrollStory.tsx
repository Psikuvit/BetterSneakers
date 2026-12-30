"use client";
import Link from "next/link";
import { useLayoutEffect, useRef } from "react";
import { type Product, usd } from "@/lib/products";
import { poseAt } from "@/lib/story";
import { useModelViewer } from "./useModelViewer";

export function ScrollStory({ product }: { product: Product }) {
  const story = useRef<HTMLElement>(null);
  const { ref, failed } = useModelViewer();

  // Layout effect: its cleanup runs as the page is removed, so no scroll event can reach a missing section.
  useLayoutEffect(() => {
    const el = ref.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    function onScroll() {
      const box = story.current!.getBoundingClientRect();
      const chapterHeight = box.height / story.current!.querySelectorAll(".chapter").length;
      const progress = -box.top / chapterHeight;
      // Reduced motion: cut straight to each chapter's angle instead of spinning.
      const [turn, tilt, distance, shift] = poseAt(reduced.matches ? Math.round(progress) : progress);
      const zoomOut = innerWidth <= 760 ? 1.3 : 1; // the desktop framing crops on a phone
      el.setAttribute("camera-orbit", `${turn}deg ${tilt}deg ${distance * zoomOut}%`);
      if (reduced.matches && el.loaded) el.updateComplete.then(() => el.jumpCameraToGoal());
      story.current!.style.setProperty("--shift", `${shift}%`);
      story.current!.style.setProperty("--progress", String(Math.max(progress, 0)));
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [ref]);

  const href = `/product/${product.slug}`;
  return (
    <section ref={story} className="story" style={{ background: product.stage }}>
      <div className="story-stage">
        <h1><span>{product.brand}</span> {product.name}</h1>
        <model-viewer
          ref={ref}
          src={`/models/${product.slug}.glb`}
          alt={`${product.brand} ${product.name}, turning as you scroll`}
          loading="eager"
          min-camera-orbit="auto 0deg 10%"
          max-camera-orbit="auto 180deg auto"
          interpolation-decay="90"
          interaction-prompt="none"
        />
        {failed && <p className="stage-error">The 3D view couldn’t load. Refresh to try again.</p>}
      </div>
      <div className="chapters">
        <div className="chapter opening">
          <p>A trail racing shoe that ended up on city streets. Scroll to turn it around.</p>
          <Link href={href} className="button">Shop the XT-6, {usd(product.price)}</Link>
        </div>
        <div className="chapter">
          <div>
            <h2>Built for long mountain races</h2>
            <p>Salomon released the XT-6 in 2013 for runners covering ultra distances on rough ground. The welded cage holds your foot without adding seams.</p>
          </div>
        </div>
        <div className="chapter right">
          <div>
            <h2>One pull and it’s laced</h2>
            <p>The Quicklace cord tightens the whole shoe at once. Slide the toggle down, then tuck the slack into the tongue.</p>
          </div>
        </div>
        <div className="chapter">
          <div>
            <h2>Grip for wet ground</h2>
            <p>Spaced lugs bite into mud and let it fall out again.</p>
          </div>
        </div>
        <div className="chapter right">
          <div>
            <h2>Now turn it yourself</h2>
            <p>Look at the XT-6 from any angle, then choose your size.</p>
            <Link href={href} className="button">See the XT-6</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
