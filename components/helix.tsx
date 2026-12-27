"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";

export function DnaHelix() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    el.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 2, 0.1, 100);
    camera.position.z = 7.2;
    const group = new THREE.Group();
    scene.add(group);
    const cols = [0x2f6bff, 0xffc145, 0x5fe3b5, 0xff7a5c];
    const N = 90;
    const sphere = new THREE.SphereGeometry(0.13, 20, 20);
    for (let i = 0; i < N; i++) {
      const t = i / (N - 1);
      const x = (t - 0.5) * 8.4;
      const a = t * Math.PI * 5;
      for (const s of [0, Math.PI]) {
        const m = new THREE.Mesh(sphere, new THREE.MeshBasicMaterial({ color: cols[(i + (s ? 2 : 0)) % 4] }));
        m.position.set(x, Math.cos(a + s) * 1.05, Math.sin(a + s) * 1.05);
        group.add(m);
      }
      if (i % 3 === 0) {
        const g = new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(x, Math.cos(a) * 1.05, Math.sin(a) * 1.05),
          new THREE.Vector3(x, -Math.cos(a) * 1.05, -Math.sin(a) * 1.05),
        ]);
        group.add(new THREE.Line(g, new THREE.LineBasicMaterial({ color: 0x7b8cff, transparent: true, opacity: 0.45 })));
      }
    }
    let tx = 0, ty = 0, raf = 0;
    const resize = () => {
      const w = el.clientWidth, h = el.clientHeight;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(el);
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * 1.2;
      ty = ((e.clientY - r.top) / r.height - 0.5) * 0.8;
    };
    el.addEventListener("pointermove", onMove);
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const tick = (now: number) => {
      if (!reduced) group.rotation.x += 0.008 + Math.abs(tx) * 0.02;
      group.rotation.y += (tx * 0.6 - group.rotation.y) * 0.05;
      group.rotation.z += (ty * 0.35 - group.rotation.z) * 0.05;
      group.children.forEach((c, i) => {
        if (c instanceof THREE.Mesh) c.position.x += Math.sin(now / 900 + i) * 0.0006;
      });
      renderer.render(scene, camera);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      el.removeEventListener("pointermove", onMove);
      renderer.dispose();
      el.removeChild(renderer.domElement);
    };
  }, []);
  return <div ref={ref} className="h-64 w-full cursor-grab touch-pan-y sm:h-80" role="img" aria-label="Interactive DNA double helix — move your pointer or finger over it" />;
}
