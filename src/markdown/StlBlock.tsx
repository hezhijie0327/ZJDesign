import { useEffect, useRef, useState } from "react";

import { Skeleton } from "../atoms/Skeleton/Skeleton.tsx";
import { useMotionAllowed } from "../hooks/motion.ts";
import type { ThemeTier } from "../hooks/theme.ts";
import { resolveThemeTier, watchThemeTier } from "../hooks/theme.ts";
import { tokenValue } from "../hooks/tokenValue.ts";
import { useInView } from "../hooks/useInView.ts";
import { CodeCard } from "./CodeCard.tsx";

export interface StlBlockProps {
  /** The raw ASCII STL source (the fence body) */
  code: string;
}

const MOUNT_MS = 300;
/** Idle turntable angular speed in rad/s (0.24 rad/s = the legacy 0.004 rad/frame at 60Hz). */
const IDLE_SPIN_RAD_S = 0.24;
/** Viscous relaxation rate (1/s) of angular velocity back toward idle/rest. */
const SPIN_RELAX_RATE = 3;
const MAX_FLING_RAD_S = 12;
const MAX_PITCH_RAD = 1.35;
const DRAG_SENSITIVITY = 0.01;
const MAX_DT_S = 0.05;

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

/** Token-derived studio & mesh colors for `THREE.Color`. Mesh gold tracks the
 *  active palette tier (`--accent-strong`); key/rim lights use the fixed warm
 *  studio illuminants (`--paper` / `--accent-soft` light values) so a dark
 *  room never turns the light source black. Hex strings parse cleanly in
 *  THREE.Color (CSS space-separated rgb() does not). */
function stlPalette(tier: ThemeTier): { mesh: string; ambient: string; key: string; rim: string } {
  return {
    mesh: tokenValue("--accent-strong", tier) || (tier === "light" ? "#e2b13c" : "#e6b94a"),
    ambient: tokenValue("--paper", "light") || "#fffefb",
    key: tokenValue("--paper", "light") || "#fffefb",
    rim: tokenValue("--accent-soft", "light") || "#f5eedb",
  };
}

/** The stl fence: three.js lazy-renders a turntable mesh via the shared
 *  `useInView` gate. three is an OPTIONAL peer — an app that does not ride
 *  it (or a fence that fails to parse) keeps the source visible in `CodeCard`.
 *  Offscreen viewers cancel rAF; reduced motion / `MotionProvider enabled=false`
 *  renders statically on demand (drag, resize, palette flip) with zero idle
 *  loop; fling angular velocity relaxes analytically toward the idle target. */
export function StlBlock({ code }: StlBlockProps) {
  const motionAllowed = useMotionAllowed();
  const motionAllowedRef = useRef(motionAllowed);
  motionAllowedRef.current = motionAllowed;
  const { ref: holderRef, inView } = useInView<HTMLDivElement>({
    rootMargin: "300px",
    once: false,
    initialInView: typeof window === "undefined" || !("IntersectionObserver" in window),
  });
  const visibleRef = useRef(inView);
  visibleRef.current = inView;
  const [mounted, setMounted] = useState(() => typeof window === "undefined" || !("IntersectionObserver" in window));
  useEffect(() => {
    if (inView) {
      setMounted(true);
    }
  }, [inView]);

  const canvasHostRef = useRef<HTMLDivElement | null>(null);
  const kickRef = useRef<(() => void) | null>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  // Resume (or halt) the loop on visibility or motion-master changes WITHOUT
  // tearing down the WebGL renderer.
  useEffect(() => {
    void inView;
    void motionAllowed;
    kickRef.current?.();
  }, [inView, motionAllowed]);

  useEffect(() => {
    if (!mounted || failed) {
      return;
    }
    const outer = holderRef.current;
    const host = canvasHostRef.current;
    if (!outer || !host) {
      return;
    }
    let disposed = false;
    let teardown: (() => void) | undefined;
    setReady(false);

    const timer = window.setTimeout(() => {
      void (async () => {
        let disposePartial: (() => void) | undefined;
        try {
          const THREE = await import("three");
          if (disposed) {
            return;
          }

          // ASCII STL → geometry BEFORE allocating WebGL (an invalid fence
          // degrades to source without creating a context).
          const geometry = new THREE.BufferGeometry();
          const positions: number[] = [];
          const normals: number[] = [];
          let current: number[] | null = null;
          for (const raw of code.split("\n")) {
            const line = raw.trim();
            const normal = line.match(/^facet\s+normal\s+(\S+)\s+(\S+)\s+(\S+)/);
            if (normal) {
              current = [Number(normal[1]), Number(normal[2]), Number(normal[3])];
              continue;
            }
            const vertex = line.match(/^vertex\s+(\S+)\s+(\S+)\s+(\S+)/);
            if (vertex) {
              positions.push(Number(vertex[1]), Number(vertex[2]), Number(vertex[3]));
              if (current) {
                normals.push(current[0] ?? 0, current[1] ?? 0, current[2] ?? 0);
              }
            }
          }
          if (positions.length < 9) {
            geometry.dispose();
            throw new Error("STL fence has no facets");
          }
          geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
          geometry.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
          geometry.computeBoundingSphere();
          const sphere = geometry.boundingSphere;
          const radius = sphere && sphere.radius > 0 ? sphere.radius : 1;
          // Rotate around the mesh's own centre on a turntable axis
          geometry.center();

          const width = outer.clientWidth || 480;
          const height = outer.clientHeight || Math.round((width * 9) / 16);
          const scene = new THREE.Scene();
          scene.background = null;
          const camera = new THREE.PerspectiveCamera(45, width / height, radius * 0.05, radius * 100);
          camera.position.set(0, radius * 1.4, radius * 3.1);
          camera.lookAt(0, 0, 0);

          const activeRenderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
          disposePartial = () => {
            activeRenderer.dispose();
            activeRenderer.domElement.remove();
          };
          activeRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
          activeRenderer.setSize(width, height);
          const canvas = activeRenderer.domElement;
          canvas.style.display = "block";
          canvas.style.width = "100%";
          canvas.style.height = "100%";
          canvas.style.cursor = "grab";
          canvas.style.touchAction = "pan-y";
          host.appendChild(canvas);

          const initialColors = stlPalette(resolveThemeTier());
          const material = new THREE.MeshStandardMaterial({
            color: initialColors.mesh,
            metalness: 0.15,
            roughness: 0.55,
            flatShading: true,
          });
          const mesh = new THREE.Mesh(geometry, material);
          mesh.rotation.x = 0.3;
          scene.add(mesh);

          const ambient = new THREE.AmbientLight(initialColors.ambient, 0.9);
          const key = new THREE.DirectionalLight(initialColors.key, 1.4);
          key.position.set(3, 5, 4);
          const rim = new THREE.DirectionalLight(initialColors.rim, 0.5);
          rim.position.set(-4, -2, -3);
          scene.add(ambient, key, rim);

          const applyPalette = (tier: ThemeTier) => {
            const c = stlPalette(tier);
            material.color.set(c.mesh);
            ambient.color.set(c.ambient);
            key.color.set(c.key);
            rim.color.set(c.rim);
          };

          // Turntable physics: angular velocities in rad/s, integrated by dt
          // (frame-rate independent) and relaxing exponentially toward idle
          // (or zero when motion is disallowed). Never `vel || fallback`
          // (which made zero velocity impossible and drag velocity permanent).
          let dragging: { x: number; y: number; t: number } | null = null;
          let velX = 0;
          let velY = IDLE_SPIN_RAD_S;
          let rafId = 0;
          let lastTime = 0;

          const schedule = () => {
            if (rafId === 0 && !disposed && visibleRef.current) {
              rafId = window.requestAnimationFrame(tick);
            }
          };
          const kick = () => {
            if (disposed || !visibleRef.current) return;
            lastTime = 0;
            schedule();
          };
          const tick = (now: number) => {
            rafId = 0;
            if (disposed || !visibleRef.current) {
              return; // offscreen: DO NOT schedule the next frame
            }
            const dt = lastTime ? Math.min((now - lastTime) / 1000, MAX_DT_S) : 1 / 60;
            lastTime = now;
            if (dragging) {
              activeRenderer.render(scene, camera);
              schedule();
              return;
            }
            if (!motionAllowedRef.current) {
              velX = 0;
              velY = 0;
              activeRenderer.render(scene, camera);
              return; // static rest: no continuous rAF
            }
            const k = 1 - Math.exp(-dt * SPIN_RELAX_RATE);
            velY += (IDLE_SPIN_RAD_S - velY) * k;
            velX += (0 - velX) * k;
            mesh.rotation.y += velY * dt;
            mesh.rotation.x = clamp(mesh.rotation.x + velX * dt, -MAX_PITCH_RAD, MAX_PITCH_RAD);
            activeRenderer.render(scene, camera);
            schedule();
          };

          const onDown = (event: PointerEvent) => {
            dragging = { x: event.clientX, y: event.clientY, t: performance.now() };
            velX = 0;
            velY = 0;
            canvas.style.cursor = "grabbing";
            try {
              canvas.setPointerCapture(event.pointerId);
            } catch {
              // jsdom / synthetic pointers may not support capture
            }
            kick();
          };
          const onMove = (event: PointerEvent) => {
            if (!dragging) return;
            const now = performance.now();
            const dx = event.clientX - dragging.x;
            const dy = event.clientY - dragging.y;
            const dtMove = Math.max((now - dragging.t) / 1000, 0.004);
            mesh.rotation.y += dx * DRAG_SENSITIVITY;
            mesh.rotation.x = clamp(mesh.rotation.x + dy * DRAG_SENSITIVITY, -MAX_PITCH_RAD, MAX_PITCH_RAD);
            const rawY = clamp((dx * DRAG_SENSITIVITY) / dtMove, -MAX_FLING_RAD_S, MAX_FLING_RAD_S);
            const rawX = clamp((dy * DRAG_SENSITIVITY) / dtMove, -MAX_FLING_RAD_S, MAX_FLING_RAD_S);
            velY = velY * 0.4 + rawY * 0.6;
            velX = velX * 0.4 + rawX * 0.6;
            dragging = { x: event.clientX, y: event.clientY, t: now };
            if (motionAllowedRef.current) {
              kick();
            } else {
              activeRenderer.render(scene, camera);
            }
          };
          const onUp = () => {
            if (!dragging) return;
            dragging = null;
            canvas.style.cursor = "grab";
            if (!motionAllowedRef.current) {
              velX = 0;
              velY = 0;
            }
            kick();
          };

          canvas.addEventListener("pointerdown", onDown);
          canvas.addEventListener("pointermove", onMove);
          canvas.addEventListener("pointerup", onUp);
          canvas.addEventListener("pointercancel", onUp);

          const onResize = () => {
            const w = outer.clientWidth || 480;
            const h = outer.clientHeight || Math.round((w * 9) / 16);
            camera.aspect = w / h;
            camera.updateProjectionMatrix();
            activeRenderer.setSize(w, h);
            activeRenderer.render(scene, camera);
          };
          const resizeObserver = typeof ResizeObserver !== "undefined" ? new ResizeObserver(onResize) : null;
          resizeObserver?.observe(outer);

          const stopTheme = watchThemeTier((tier) => {
            applyPalette(tier);
            activeRenderer.render(scene, camera);
            kick();
          });

          applyPalette(resolveThemeTier());
          activeRenderer.render(scene, camera);
          if (!disposed) {
            setReady(true);
          }
          kickRef.current = kick;
          kick();

          teardown = () => {
            if (rafId !== 0) window.cancelAnimationFrame(rafId);
            stopTheme();
            resizeObserver?.disconnect();
            canvas.removeEventListener("pointerdown", onDown);
            canvas.removeEventListener("pointermove", onMove);
            canvas.removeEventListener("pointerup", onUp);
            canvas.removeEventListener("pointercancel", onUp);
            geometry.dispose();
            material.dispose();
            ambient.dispose();
            key.dispose();
            rim.dispose();
            activeRenderer.dispose();
            canvas.remove();
          };
        } catch {
          disposePartial?.();
          if (!disposed) {
            setFailed(true);
          }
        }
      })();
    }, MOUNT_MS);

    return () => {
      disposed = true;
      window.clearTimeout(timer);
      kickRef.current = null;
      teardown?.();
    };
  }, [mounted, failed, code, holderRef]);

  if (failed) {
    return <CodeCard code={code} highlight={false} lang="stl" />;
  }
  return (
    <div
      className="relative mt-3 aspect-video w-full overflow-hidden rounded-xl border border-line bg-surface-2/40"
      data-zjs-stl=""
      ref={holderRef}
    >
      <div className="absolute inset-0" ref={canvasHostRef} />
      {!ready ? <Skeleton className="pointer-events-none absolute inset-0 h-full w-full rounded-none" /> : null}
    </div>
  );
}
