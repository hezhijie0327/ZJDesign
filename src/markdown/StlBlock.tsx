import { useEffect, useRef, useState } from "react";

import { MD } from "./md.ts";

export interface StlBlockProps {
  /** The raw ASCII STL source (the fence body) */
  code: string;
}

const MOUNT_MS = 300;

/** The stl fence: three.js lazy-renders a rotatable mesh (the ZJBlog
 *  route). three is an OPTIONAL peer — an app that does not ride it (or a
 *  pane below the fold that never mounts) keeps the fence source visible.
 *  Offscreen viewers pause their spin; pointer drag rotates the mesh. */
export function StlBlock({ code }: StlBlockProps) {
  const holderRef = useRef<HTMLDivElement | null>(null);
  const [nearViewport, setNearViewport] = useState(
    () => typeof window === "undefined" || !("IntersectionObserver" in window),
  );
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const el = holderRef.current;
    if (!el || nearViewport) {
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setNearViewport(true);
        }
      },
      { rootMargin: "300px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
    };
  }, [nearViewport]);

  useEffect(() => {
    if (!nearViewport) {
      return;
    }
    const holder = holderRef.current;
    if (!holder) {
      return;
    }
    let disposed = false;
    let stopSpin: (() => void) | undefined;
    const timer = window.setTimeout(() => {
      void (async () => {
        try {
          const THREE = await import("three");
          if (disposed) {
            return;
          }
          const width = holder.clientWidth || 480;
          const height = Math.min(Math.max(Math.round(width * 0.56), 240), 420);

          const scene = new THREE.Scene();
          scene.background = null;
          const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 10000);
          const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
          renderer.setPixelRatio(window.devicePixelRatio);
          renderer.setSize(width, height);
          holder.appendChild(renderer.domElement);
          renderer.domElement.style.cursor = "grab";

          // ASCII STL → geometry (a BufferGeometry from the facet soup,
          // merged normals for a clean shading)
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
              const vx = Number(vertex[1]);
              const vy = Number(vertex[2]);
              const vz = Number(vertex[3]);
              positions.push(vx, vy, vz);
              if (current) {
                normals.push(current[0] ?? 0, current[1] ?? 0, current[2] ?? 0);
              }
            }
          }
          geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
          geometry.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
          geometry.computeBoundingSphere();

          const material = new THREE.MeshStandardMaterial({
            color: new THREE.Color("#c8a44d"),
            metalness: 0.15,
            roughness: 0.55,
            flatShading: true,
          });
          const mesh = new THREE.Mesh(geometry, material);
          scene.add(mesh);

          scene.add(new THREE.AmbientLight(0xffffff, 0.9));
          const key = new THREE.DirectionalLight(0xffffff, 1.4);
          key.position.set(3, 5, 4);
          scene.add(key);
          const rim = new THREE.DirectionalLight(0xffe9b8, 0.5);
          rim.position.set(-4, -2, -3);
          scene.add(rim);

          const sphere = geometry.boundingSphere;
          const radius = sphere && sphere.radius > 0 ? sphere.radius : 1;
          const center = sphere?.center ?? new THREE.Vector3();
          camera.position.set(center.x + radius * 2.1, center.y + radius * 1.7, center.z + radius * 2.4);
          camera.lookAt(center);

          // pointer drag spins; a slow idle spin keeps the object alive
          let dragging: { x: number; y: number } | null = null;
          let velX = 0.004;
          let velY = 0;
          const onDown = (event: PointerEvent) => {
            dragging = { x: event.clientX, y: event.clientY };
            renderer.domElement.style.cursor = "grabbing";
            renderer.domElement.setPointerCapture(event.pointerId);
          };
          const onMove = (event: PointerEvent) => {
            if (!dragging) {
              return;
            }
            velY = (event.clientX - dragging.x) * 0.01;
            velX = (event.clientY - dragging.y) * 0.01;
            dragging = { x: event.clientX, y: event.clientY };
          };
          const onUp = () => {
            dragging = null;
            renderer.domElement.style.cursor = "grab";
          };
          renderer.domElement.addEventListener("pointerdown", onDown);
          renderer.domElement.addEventListener("pointermove", onMove);
          renderer.domElement.addEventListener("pointerup", onUp);

          let raf = 0;
          let visible = true;
          const io = new IntersectionObserver((entries) => {
            visible = entries.some((entry) => entry.isIntersecting);
          });
          io.observe(holder);
          const tick = () => {
            raf = window.requestAnimationFrame(tick);
            if (!visible) {
              return; // offscreen viewers stop their spin (the doctrine)
            }
            if (!dragging) {
              mesh.rotation.y += velY || 0.004;
              mesh.rotation.x += velX || 0.001;
            } else {
              mesh.rotation.y += velY;
              mesh.rotation.x += velX;
            }
            renderer.render(scene, camera);
          };
          tick();
          stopSpin = () => {
            window.cancelAnimationFrame(raf);
            io.disconnect();
            renderer.dispose();
            geometry.dispose();
            material.dispose();
            renderer.domElement.remove();
          };
        } catch {
          // three not installed (optional peer) or WebGL unavailable — the
          // fence source stays visible, honest degradation
          if (!disposed) {
            setFailed(true);
          }
        }
      })();
    }, MOUNT_MS);
    return () => {
      disposed = true;
      window.clearTimeout(timer);
      stopSpin?.();
    };
  }, [nearViewport, code]);

  if (failed) {
    return (
      <div className="mt-2">
        <pre className={MD.pre}>
          <code>{code}</code>
        </pre>
      </div>
    );
  }
  return (
    <div
      className="mt-3 overflow-hidden rounded-xl border border-line bg-surface-2/40"
      data-zjs-stl=""
      ref={holderRef}
    />
  );
}
