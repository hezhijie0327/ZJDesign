import { Box, Maximize2, RotateCcw } from "lucide-react";
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import type { MeshStandardMaterial, Object3D } from "three";

import { Button } from "../atoms/Button/Button.tsx";
import { IconButton } from "../atoms/IconButton/IconButton.tsx";
import { Image } from "../atoms/Image/Image.tsx";
import { Skeleton } from "../atoms/Skeleton/Skeleton.tsx";
import { useMotionAllowed } from "../hooks/motion.ts";
import { resolveThemeTier, watchThemeTier } from "../hooks/theme.ts";
import { tokenValue } from "../hooks/tokenValue.ts";
import { useInView } from "../hooks/useInView.ts";
import { useZjT } from "../i18n/context.tsx";
import { cn } from "../styles/cn.ts";
import { GLASS } from "../styles/fragments.ts";

const LazyLightboxViewer = lazy(() => import("./LightboxViewer.tsx").then((mod) => ({ default: mod.LightboxViewer })));

export type ModelFormat = "glb" | "gltf" | "stl" | "obj";

export interface ModelViewerProps {
  /** Model URL (glb / gltf / stl / obj; format inferred from extension or `format`) */
  src: string;
  /** Explicit loader format for extensionless asset URLs (fallback inferred, then "glb") */
  format?: ModelFormat;
  /** Accessible model label (defaults to the filename or localized 3D model label) */
  alt?: string;
  /** Poster thumbnail shown with a load button before any WebGL context is allocated */
  poster?: string;
  /** Skip the poster gate and load 3D immediately (default true without poster, false with poster) */
  autoLoad?: boolean;
  /** Idle turntable rotation (default true — automatically off under reduced motion / MotionProvider off) */
  autoRotate?: boolean;
  /** Show the expand-to-Lightbox control in the floating stage toolbar (default true) */
  lightbox?: boolean;
  className?: string;
}

function inferFormat(src: string, format?: ModelFormat): ModelFormat {
  if (format) return format;
  const clean = src.split("?")[0] ?? "";
  const pathOnly = clean.split("#")[0] ?? "";
  const dot = pathOnly.lastIndexOf(".");
  const ext = dot >= 0 ? pathOnly.slice(dot + 1).toLowerCase() : "";
  if (ext === "glb" || ext === "gltf" || ext === "stl" || ext === "obj") return ext;
  return "glb";
}

/** Studio lights derived from family tokens (warm illuminants stay light in dark tiers). */
function modelLights(): { ambient: string; key: string; rim: string } {
  return {
    ambient: tokenValue("--paper", "light") || "#fffefb",
    key: tokenValue("--paper", "light") || "#fffefb",
    rim: tokenValue("--accent-soft", "light") || "#f5eedb",
  };
}

type DisposableMeshLike = {
  geometry?: { dispose: () => void };
  material?: { dispose: () => void } | Array<{ dispose: () => void }>;
};

function disposeObject(root: Object3D): void {
  root.traverse((node) => {
    const m = node as Object3D & DisposableMeshLike;
    m.geometry?.dispose();
    if (Array.isArray(m.material)) {
      for (const mat of m.material) mat.dispose();
    } else {
      m.material?.dispose();
    }
  });
}

const INITIAL_CAMERA_DIR = { x: 1.55, y: 1.25, z: 2.35 };

/** Interactive 3D model stage (`three` optional peer, lazy dynamic import — consumers that
 *  never mount it pay zero three bytes). Supports glTF/GLB, STL and OBJ URLs, optional poster
 *  thumbnail gate (zero WebGL context until clicked), OrbitControls rotate/zoom, reset view
 *  and one-click expansion into the family LightboxViewer `kind: "model"` stage. Respects
 *  reduced motion (renders on demand, no idle loop) and pauses offscreen rAF. */
export function ModelViewer({
  src,
  format,
  alt,
  poster,
  autoLoad,
  autoRotate = true,
  lightbox = true,
  className,
}: ModelViewerProps) {
  const t = useZjT();
  const modelFormat = inferFormat(src, format);
  const label = alt ?? t("model_viewer_label");
  const motionAllowed = useMotionAllowed();
  const motionAllowedRef = useRef(motionAllowed);
  motionAllowedRef.current = motionAllowed;
  const autoRotateRef = useRef(autoRotate);
  autoRotateRef.current = autoRotate;

  const { ref: inViewRef, inView } = useInView<HTMLDivElement>({
    rootMargin: "200px",
    once: false,
    initialInView: typeof window === "undefined" || !("IntersectionObserver" in window),
  });
  const inViewStateRef = useRef(inView);
  inViewStateRef.current = inView;

  const [activated, setActivated] = useState(autoLoad ?? !poster);
  const [explicitLoad, setExplicitLoad] = useState(false);
  const [prevSrc, setPrevSrc] = useState(src);
  if (prevSrc !== src) {
    setPrevSrc(src);
    setActivated(autoLoad ?? !poster);
    setExplicitLoad(false);
  }

  const [mounted, setMounted] = useState(() => typeof window === "undefined" || !("IntersectionObserver" in window));
  useEffect(() => {
    if ((inView || explicitLoad) && activated) setMounted(true);
  }, [inView, activated, explicitLoad]);

  const outerRef = useRef<HTMLDivElement | null>(null);
  const hostRef = useRef<HTMLDivElement | null>(null);
  const kickRef = useRef<(() => void) | null>(null);
  const resetRef = useRef<(() => void) | null>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [lbOpen, setLbOpen] = useState(false);

  const setRefs = (node: HTMLDivElement | null) => {
    outerRef.current = node;
    inViewRef.current = node;
  };

  useEffect(() => {
    void inView;
    void motionAllowed;
    void autoRotate;
    kickRef.current?.();
  }, [inView, motionAllowed, autoRotate]);

  useEffect(() => {
    if (!activated || !mounted || failed) return;
    void attempt;
    const outer = outerRef.current;
    const host = hostRef.current;
    if (!outer || !host) return;

    let disposed = false;
    let teardown: (() => void) | undefined;
    setReady(false);

    void (async () => {
      let disposePartial: (() => void) | undefined;
      try {
        const THREE = await import("three");
        const { OrbitControls } = await import("three/addons/controls/OrbitControls.js");
        if (disposed) return;

        let root: Object3D | null = null;
        let stlMaterial: MeshStandardMaterial | null = null;

        if (modelFormat === "stl") {
          const { STLLoader } = await import("three/addons/loaders/STLLoader.js");
          const geo = await new STLLoader().loadAsync(src);
          if (disposed) {
            geo.dispose();
            return;
          }
          geo.computeVertexNormals();
          stlMaterial = new THREE.MeshStandardMaterial({ metalness: 0.15, roughness: 0.55 });
          root = new THREE.Mesh(geo, stlMaterial);
        } else if (modelFormat === "obj") {
          const { OBJLoader } = await import("three/addons/loaders/OBJLoader.js");
          root = await new OBJLoader().loadAsync(src);
        } else {
          const { GLTFLoader } = await import("three/addons/loaders/GLTFLoader.js");
          const gltf = await new GLTFLoader().loadAsync(src);
          root = gltf.scene;
        }
        if (disposed) {
          if (root) disposeObject(root);
          return;
        }

        const box = new THREE.Box3().setFromObject(root);
        const center = box.getCenter(new THREE.Vector3());
        const size = box.getSize(new THREE.Vector3());
        const radius = Math.max(size.x, size.y, size.z) * 0.5 || 1;
        root.position.sub(center);
        root.position.y -= box.getCenter(new THREE.Vector3()).y - center.y;
        root.position.set(0, 0, 0);

        const w = outer.clientWidth || 480;
        const h = outer.clientHeight || Math.round((w * 9) / 16);
        const scene = new THREE.Scene();
        scene.background = null;
        const camera = new THREE.PerspectiveCamera(35, w / h, radius * 0.02, radius * 100);
        const homePos = {
          x: radius * INITIAL_CAMERA_DIR.x,
          y: radius * INITIAL_CAMERA_DIR.y,
          z: radius * INITIAL_CAMERA_DIR.z,
        };
        camera.position.set(homePos.x, homePos.y, homePos.z);
        camera.lookAt(0, 0, 0);

        const activeRenderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        disposePartial = () => {
          activeRenderer.dispose();
          activeRenderer.domElement.remove();
        };
        activeRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        activeRenderer.setSize(w, h);
        activeRenderer.outputColorSpace = THREE.SRGBColorSpace;
        const canvas = activeRenderer.domElement;
        canvas.style.display = "block";
        canvas.style.width = "100%";
        canvas.style.height = "100%";
        canvas.style.cursor = "grab";
        canvas.style.touchAction = lightbox ? "pan-y" : "none";
        host.appendChild(canvas);

        const colors = modelLights();
        const ambient = new THREE.AmbientLight(colors.ambient, 1.15);
        const key = new THREE.DirectionalLight(colors.key, 2.1);
        key.position.set(3, 6, 4);
        const rim = new THREE.DirectionalLight(colors.rim, 0.9);
        rim.position.set(-4, 3, -3);
        const fill = new THREE.DirectionalLight(colors.rim, 0.45);
        fill.position.set(0, -4, 2);
        scene.add(ambient, key, rim, fill);
        scene.add(root);

        if (stlMaterial) {
          // STL has no embedded material — ride the accent-strong gold token
          const meshColor = tokenValue("--accent-strong", resolveThemeTier()) || "#e2b13c";
          stlMaterial.color.set(meshColor);
        }

        const controls = new OrbitControls(camera, canvas);
        controls.enableDamping = true;
        controls.dampingFactor = 0.08;
        controls.autoRotate = motionAllowedRef.current && autoRotateRef.current;
        controls.autoRotateSpeed = 1.2;
        controls.minDistance = radius * 0.6;
        controls.maxDistance = radius * 15;
        controls.target.set(0, 0, 0);
        controls.update();

        let rafId = 0;
        const renderOnce = () => activeRenderer.render(scene, camera);
        const tick = () => {
          rafId = 0;
          if (disposed || !inViewStateRef.current) return;
          if (!motionAllowedRef.current) {
            controls.autoRotate = false;
            controls.update();
            renderOnce();
            return;
          }
          controls.autoRotate = autoRotateRef.current;
          controls.update();
          renderOnce();
          rafId = window.requestAnimationFrame(tick);
        };
        const schedule = () => {
          if (rafId === 0 && !disposed && inViewStateRef.current) {
            rafId = window.requestAnimationFrame(tick);
          }
        };
        const kick = () => {
          if (disposed || !inViewStateRef.current) return;
          controls.autoRotate = motionAllowedRef.current && autoRotateRef.current;
          schedule();
          renderOnce();
        };
        const onControlChange = () => {
          if (!motionAllowedRef.current) renderOnce();
        };
        controls.addEventListener("change", onControlChange);

        const onResize = () => {
          const rw = outer.clientWidth || 480;
          const rh = outer.clientHeight || Math.round((rw * 9) / 16);
          camera.aspect = rw / rh;
          camera.updateProjectionMatrix();
          activeRenderer.setSize(rw, rh);
          renderOnce();
        };
        const resizeObserver = typeof ResizeObserver !== "undefined" ? new ResizeObserver(onResize) : null;
        resizeObserver?.observe(outer);

        const stopTheme = watchThemeTier((tier) => {
          const c = modelLights();
          ambient.color.set(c.ambient);
          key.color.set(c.key);
          rim.color.set(c.rim);
          fill.color.set(c.rim);
          if (stlMaterial) {
            const meshColor = tokenValue("--accent-strong", tier) || "#e2b13c";
            stlMaterial.color.set(meshColor);
          }
          renderOnce();
        });

        renderOnce();
        if (!disposed) setReady(true);
        kickRef.current = kick;
        resetRef.current = () => {
          camera.position.set(homePos.x, homePos.y, homePos.z);
          controls.target.set(0, 0, 0);
          controls.update();
          renderOnce();
          kick();
        };
        kick();

        teardown = () => {
          if (rafId !== 0) window.cancelAnimationFrame(rafId);
          controls.removeEventListener("change", onControlChange);
          controls.dispose();
          stopTheme();
          resizeObserver?.disconnect();
          disposeObject(root as Object3D);
          activeRenderer.dispose();
          canvas.remove();
        };
      } catch {
        disposePartial?.();
        if (!disposed) setFailed(true);
      }
    })();

    return () => {
      disposed = true;
      kickRef.current = null;
      resetRef.current = null;
      teardown?.();
    };
  }, [activated, mounted, failed, src, modelFormat, attempt, lightbox]);

  return (
    <div
      className={cn(
        "relative aspect-video w-full overflow-hidden rounded-card border border-line bg-surface-2/40",
        className,
      )}
      data-model-viewer=""
      ref={setRefs}
    >
      {poster && !activated ? (
        <>
          <Image alt={label} className="absolute inset-0 size-full" fit="contain" src={poster} />
          <div className="absolute inset-0 grid place-items-center">
            <Button
              className="shadow-pop"
              onClick={() => {
                setExplicitLoad(true);
                setActivated(true);
              }}
              variant="primary"
            >
              <Box aria-hidden="true" className="size-4" />
              {t("model_viewer_load")}
            </Button>
          </div>
        </>
      ) : failed ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-4 text-center">
          <Box aria-hidden="true" className="size-7 text-ink-3" />
          <p className="text-xs text-ink-2">{t("model_viewer_failed")}</p>
          <Button
            onClick={() => {
              setFailed(false);
              setAttempt((n) => n + 1);
            }}
            size="sm"
            variant="outline"
          >
            {t("chat.retry")}
          </Button>
        </div>
      ) : (
        <>
          <div className="absolute inset-0" ref={hostRef} />
          {!ready ? <Skeleton className="pointer-events-none absolute inset-0 h-full w-full rounded-none" /> : null}
          {ready ? (
            <div className={cn(GLASS, "absolute bottom-2 end-2 z-10 flex items-center gap-1 rounded-full p-1")}>
              <IconButton
                label={t("model_viewer_reset")}
                onClick={() => resetRef.current?.()}
                size="sm"
                variant="glass"
              >
                <RotateCcw aria-hidden="true" className="size-3.5" />
              </IconButton>
              {lightbox ? (
                <IconButton label={t("model_viewer_expand")} onClick={() => setLbOpen(true)} size="sm" variant="glass">
                  <Maximize2 aria-hidden="true" className="size-3.5" />
                </IconButton>
              ) : null}
            </div>
          ) : null}
        </>
      )}
      {lbOpen ? (
        <Suspense fallback={null}>
          <LazyLightboxViewer
            initialIndex={0}
            items={[{ alt: label, format: modelFormat, kind: "model", src }]}
            onClose={() => setLbOpen(false)}
          />
        </Suspense>
      ) : null}
    </div>
  );
}
