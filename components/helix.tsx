"use client";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

const PARTS = [
  { id: "pairs", label: "Base pairs", text: "A pairs with T, G pairs with C — the rungs carry the code." },
  { id: "backbone", label: "Sugar-phosphate backbone", text: "The two twisting rails protect the code inside." },
  { id: "bonds", label: "Hydrogen bonds", text: "Weak bonds — strong to hold, weak enough to unzip." },
] as const;
type PartId = (typeof PARTS)[number]["id"];

function letterSprite(ch: string, color: string) {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const x = c.getContext("2d")!;
  x.font = "bold 84px system-ui, sans-serif";
  x.textAlign = "center";
  x.textBaseline = "middle";
  x.fillStyle = color;
  x.fillText(ch, 64, 68);
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false }));
  sp.scale.set(0.42, 0.42, 1);
  return sp;
}

export function DnaHelix() {
  const ref = useRef<HTMLDivElement>(null);
  const [part, setPart] = useState<(typeof PARTS)[number]>(PARTS[0]);
  const partRef = useRef<PartId>("pairs");
  partRef.current = part.id;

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

    const baseCols: Record<string, string> = { A: "#2f6bff", T: "#ffc145", G: "#5fe3b5", C: "#ff7a5c" };
    const pairOf: Record<string, string> = { A: "T", T: "A", G: "C", C: "G" };
    const seq = "ATGCGTACGTAGCTAGGCAT";
    const N = 60;
    const sphere = new THREE.SphereGeometry(0.1, 18, 18);
    const strandMats: THREE.MeshBasicMaterial[] = [];
    const rungMats: THREE.LineBasicMaterial[] = [];
    const bondMats: THREE.LineDashedMaterial[] = [];
    const letters: THREE.Sprite[] = [];

    for (let i = 0; i < N; i++) {
      const t = i / (N - 1);
      const x = (t - 0.5) * 8.4;
      const a = t * Math.PI * 5;
      for (const s of [0, Math.PI]) {
        const mat = new THREE.MeshBasicMaterial({ color: s ? 0xffc145 : 0x2f6bff, transparent: true });
        strandMats.push(mat);
        const m = new THREE.Mesh(sphere, mat);
        m.position.set(x, Math.cos(a + s) * 1.05, Math.sin(a + s) * 1.05);
        group.add(m);
      }
      if (i % 3 === 0) {
        const p1 = new THREE.Vector3(x, Math.cos(a) * 1.05, Math.sin(a) * 1.05);
        const p2 = new THREE.Vector3(x, -Math.cos(a) * 1.05, -Math.sin(a) * 1.05);
        const rm = new THREE.LineBasicMaterial({ color: 0x7b8cff, transparent: true, opacity: 0.5 });
        rungMats.push(rm);
        group.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([p1, p2]), rm));
        const bm = new THREE.LineDashedMaterial({ color: 0xffffff, transparent: true, opacity: 0, dashSize: 0.09, gapSize: 0.07 });
        bondMats.push(bm);
        const bl = new THREE.Line(new THREE.BufferGeometry().setFromPoints([p1, p2]), bm);
        bl.computeLineDistances();
        group.add(bl);
        const b = seq[(i / 3) % seq.length];
        for (const [ch, p] of [[b, p1], [pairOf[b], p2]] as const) {
          const sp = letterSprite(ch, baseCols[ch]);
          sp.position.copy(p).multiplyScalar(1.28).setX(x);
          letters.push(sp);
          group.add(sp);
        }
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
    const tick = () => {
      const mode = partRef.current;
      if (!reduced) group.rotation.x += 0.0035 + Math.abs(tx) * 0.008;
      group.rotation.y += (tx * 0.5 - group.rotation.y) * 0.04;
      group.rotation.z += (ty * 0.3 - group.rotation.z) * 0.04;
      strandMats.forEach((m) => { m.opacity += ((mode === "backbone" ? 1 : 0.35) - m.opacity) * 0.08; });
      rungMats.forEach((m) => { m.opacity += ((mode === "pairs" ? 0.95 : 0.12) - m.opacity) * 0.08; });
      bondMats.forEach((m) => { m.opacity += ((mode === "bonds" ? 0.95 : 0) - m.opacity) * 0.08; });
      letters.forEach((sp) => {
        const target = mode === "pairs" ? 0.5 : 0.3;
        sp.scale.setScalar(sp.scale.x + (target - sp.scale.x) * 0.08);
        (sp.material as THREE.SpriteMaterial).opacity = mode === "backbone" ? 0.35 : 1;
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

  return (
    <div>
      <div ref={ref} className="h-64 w-full cursor-grab touch-pan-y sm:h-80" role="img" aria-label="Interactive DNA double helix with A, T, G and C base pairs" />
      <div className="flex flex-wrap justify-center gap-2">
        {PARTS.map((p) => (
          <button key={p.id} type="button" onClick={() => setPart(p)} aria-pressed={part.id === p.id}
            className={`min-h-11 rounded-full border px-4 text-sm font-medium transition-colors ${part.id === p.id ? "border-transparent bg-accent text-white" : "hairline text-muted hover:text-ink"}`}>
            {p.label}
          </button>
        ))}
      </div>
      <p className="mx-auto mt-4 max-w-2xl truncate text-center font-serif text-lg italic text-muted">{part.text}</p>
    </div>
  );
}
