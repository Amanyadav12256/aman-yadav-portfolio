"use client";

import NextImage from "next/image";
import { useEffect, useRef } from "react";
import { profile, results } from "@/data/site";

/** One pixel per particle; made from portrait-cutout.webp by scripts/portrait-particles.py. */
const SOURCE = "/portrait-particles.png";
/** Canvas margin around the stage (px), so scattered particles are not cut off at its edge. */
const BLEED = 120;
const FLOATS = 14;

/*
 * All movement is worked out on the GPU from the scroll position (u_p) and the opening
 * animation (u_intro), so ~28,000 particles cost next to nothing on the main thread.
 */
const VERTEX = `
attribute vec2 a_home;    // place in the portrait, 0..1
attribute vec4 a_color;
attribute vec2 a_dir;     // which way it scatters
attribute float a_depth;  // near particles fly further and get bigger
attribute float a_lag;    // starts later: right side of the portrait first
attribute vec4 a_bar;     // its table cell in px: x, y, w, h
uniform vec2 u_view;      // canvas size in px
uniform vec4 u_box;       // portrait in canvas px: x, y, w, h
uniform float u_rows;
uniform float u_ratio;
uniform float u_p;
uniform float u_intro;
uniform float u_fade;
varying vec4 v_color;
void main() {
  float leave = smoothstep(0.08 + a_lag * 0.14, 0.40 + a_lag * 0.10, u_p);
  float arrive = smoothstep(a_lag * 0.35, 0.65 + a_lag * 0.35, u_intro);
  float away = max(leave, 1.0 - arrive);
  float land = smoothstep(0.40 + a_depth * 0.1, 0.62 + a_depth * 0.06, u_p);
  float cell = u_box.w / u_rows;
  vec2 pos = u_box.xy + (a_home + a_dir * (1.0 + a_depth * 1.4) * away) * u_box.zw;
  vec2 spot = a_bar.xy + fract(a_dir * 97.0 + 0.5) * (a_bar.zw - 2.0) + 1.0;
  pos = mix(pos, spot, land);
  float size = mix(cell * (1.08 + away * (a_depth * 2.6 - 0.2)), 2.0, land);
  gl_Position = vec4(pos.x / u_view.x * 2.0 - 1.0, 1.0 - pos.y / u_view.y * 2.0, 0.0, 1.0);
  gl_PointSize = max(1.0, size * u_ratio);
  // Dark cloth would vanish once scattered, so particles pick up blue on the way.
  vec3 rgb = mix(a_color.rgb, max(a_color.rgb, vec3(0.16, 0.30, 0.62) * (0.5 + a_depth)), away);
  rgb = mix(rgb, vec3(0.376, 0.647, 0.98), land);
  float alpha = mix(a_color.a, 0.85, land) * u_fade * min(1.0, u_intro * 3.0);
  v_color = vec4(rgb * alpha, alpha);
}`;

const FRAGMENT = `
precision mediump float;
varying vec4 v_color;
void main() { gl_FragColor = v_color; }`;

type Rect = { x: number; y: number; w: number; h: number };

const clamp = (n: number) => Math.min(1, Math.max(0, n));
/** 0 before a, 1 after b, eased between. */
const range = (p: number, a: number, b: number) => {
  const t = clamp((p - a) / (b - a));
  return t * t * (3 - 2 * t);
};

function createProgram(gl: WebGLRenderingContext) {
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

/** Interleaved vertex data, without the table cells (added in measure). */
function readParticles(img: HTMLImageElement) {
  const w = img.naturalWidth;
  const h = img.naturalHeight;
  const buffer = document.createElement("canvas");
  buffer.width = w;
  buffer.height = h;
  const ctx = buffer.getContext("2d", { willReadFrequently: true });
  if (!ctx) return new Float32Array();
  ctx.drawImage(img, 0, 0);
  const { data } = ctx.getImageData(0, 0, w, h);
  const out: number[] = [];
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      if (data[i + 3] < 8) continue;
      const angle = Math.random() * Math.PI * 2;
      const reach = 0.1 + Math.random() * 0.55;
      out.push((x + 0.5) / w, (y + 0.5) / h);
      out.push(data[i] / 255, data[i + 1] / 255, data[i + 2] / 255, data[i + 3] / 255);
      out.push(Math.cos(angle) * reach, Math.sin(angle) * reach);
      out.push(Math.random() ** 3, (1 - x / w) * 0.6 + Math.random() * 0.4);
      out.push(0, 0, 0, 0);
    }
  }
  return new Float32Array(out);
}

/**
 * The hero visual. A sharp portrait that breaks into particles as the hero scrolls;
 * they land as the rows of the results panel, which then fades in on top. Raw data
 * becoming structured data. It is driven by scroll position, so nothing runs while the
 * page is still. With reduced motion or no JavaScript the panel is simply shown; the
 * CSS for that is in globals.css (.hero-*). Without WebGL the panel is shown too.
 */
export default function HeroStage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    const portrait = portraitRef.current;
    const panel = panelRef.current;
    const track = stage?.closest<HTMLElement>("[data-hero-track]");
    if (!stage || !canvas || !portrait || !panel || !track) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const showPanel = () => {
      portrait.style.opacity = "0";
      panel.style.opacity = "1";
      panel.style.visibility = "visible";
    };
    const gl = canvas.getContext("webgl", { alpha: true, antialias: false });
    const program = gl && createProgram(gl);
    if (!gl || !program) {
      showPanel();
      return;
    }

    gl.useProgram(program);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    let offset = 0;
    for (const [name, size] of [["a_home", 2], ["a_color", 4], ["a_dir", 2], ["a_depth", 1], ["a_lag", 1], ["a_bar", 4]] as const) {
      const at = gl.getAttribLocation(program, name);
      gl.enableVertexAttribArray(at);
      gl.vertexAttribPointer(at, size, gl.FLOAT, false, FLOATS * 4, offset * 4);
      offset += size;
    }
    const uniform = (name: string) => gl.getUniformLocation(program, name);
    const u = {
      view: uniform("u_view"),
      box: uniform("u_box"),
      rows: uniform("u_rows"),
      ratio: uniform("u_ratio"),
      p: uniform("u_p"),
      intro: uniform("u_intro"),
      fade: uniform("u_fade"),
    };

    let points = new Float32Array();
    let raf = 0;
    let introStart = 0;
    let cancelled = false;

    const measure = () => {
      const ratio = Math.min(2, window.devicePixelRatio || 1);
      const width = stage.offsetWidth + BLEED * 2;
      const height = stage.offsetHeight + BLEED * 2;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      gl.viewport(0, 0, canvas.width, canvas.height);
      const origin = stage.getBoundingClientRect();
      const place = (el: Element): Rect => {
        const r = el.getBoundingClientRect();
        return { x: r.left - origin.left + BLEED, y: r.top - origin.top + BLEED, w: r.width, h: r.height };
      };
      const box = place(portrait);
      gl.uniform2f(u.view, width, height);
      gl.uniform4f(u.box, box.x, box.y, box.w, box.h);
      gl.uniform1f(u.ratio, ratio);

      // Share the particles out over the table cells by area.
      const bars = [...panel.querySelectorAll("[data-bar]")].map(place);
      const area = bars.reduce((sum, b) => sum + b.w * b.h, 0);
      for (let i = 0; i < points.length; i += FLOATS) {
        // Golden-ratio steps spread neighbours over different cells.
        let rest = (((i / FLOATS) * 0.618034) % 1) * area;
        let bar = bars[bars.length - 1];
        for (const b of bars) {
          if (rest < b.w * b.h) {
            bar = b;
            break;
          }
          rest -= b.w * b.h;
        }
        points.set([bar.x, bar.y, bar.w, bar.h], i + 10);
      }
      gl.bufferData(gl.ARRAY_BUFFER, points, gl.STATIC_DRAW);
    };

    /** 0 at the top of the hero, 1 when its sticky part is about to let go. */
    const readScroll = () => {
      const pin = track.firstElementChild as HTMLElement;
      const top = parseFloat(getComputedStyle(pin).top) || 0;
      const travel = track.offsetHeight - pin.offsetHeight;
      return travel > 0 ? clamp((top - track.getBoundingClientRect().top) / travel) : 0;
    };

    const draw = (now: number) => {
      raf = 0;
      const p = readScroll();
      const intro = introStart ? clamp((now - introStart) / 1500) : 0;
      const shown = range(p, 0.66, 0.82);
      panel.style.opacity = String(shown);
      panel.style.visibility = shown > 0 ? "visible" : "hidden";
      // The sharp picture sits over the assembled particles and hands over to them.
      const sharp = range(intro, 0.8, 1) * (1 - range(p, 0.02, 0.09));
      portrait.style.opacity = String(sharp);

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      // At rest only the sharp picture shows.
      if (points.length && shown < 1 && sharp < 1) {
        gl.uniform1f(u.p, p);
        gl.uniform1f(u.intro, intro);
        gl.uniform1f(u.fade, 1 - shown);
        gl.drawArrays(gl.POINTS, 0, points.length / FLOATS);
      }
      if (introStart && intro < 1) request();
    };

    const request = () => {
      if (!raf && !cancelled) raf = requestAnimationFrame(draw);
    };

    const observer = new ResizeObserver(() => {
      measure();
      request();
    });
    const cleanup = () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("scroll", request);
      canvas.removeEventListener("webglcontextlost", fail);
    };
    const fail = () => {
      if (cancelled) return;
      cleanup();
      showPanel();
    };

    const img = new Image();
    img.onload = () => {
      if (cancelled) return;
      points = readParticles(img);
      gl.uniform1f(u.rows, img.naturalHeight);
      measure();
      introStart = performance.now();
      request();
    };
    img.onerror = fail;
    observer.observe(stage);
    window.addEventListener("scroll", request, { passive: true });
    canvas.addEventListener("webglcontextlost", fail);
    img.src = SOURCE;
    return cleanup;
  }, []);

  return (
    <div ref={stageRef} className="hero-stage relative w-full">
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="hero-canvas pointer-events-none absolute"
        style={{ inset: -BLEED, width: `calc(100% + ${BLEED * 2}px)`, height: `calc(100% + ${BLEED * 2}px)` }}
      />
      <div ref={portraitRef} className="hero-portrait absolute inset-y-0 left-1/2 aspect-3/4 h-full -translate-x-1/2">
        <NextImage
          src="/portrait-cutout.webp"
          alt={`Illustrated portrait of ${profile.name}`}
          fill
          loading="eager"
          sizes="(min-width: 1024px) 480px, 360px"
          quality={90}
        />
      </div>
      <div ref={panelRef} className="hero-panel absolute inset-0 flex items-center">
        <div className="w-full overflow-hidden rounded-2xl border border-line bg-bg-2 shadow-[0_24px_60px_rgb(0_0_0/0.5)]">
          <p className="border-b border-line px-5 py-3.5 font-mono text-xs text-muted">Results from my work so far</p>
          <dl>
            {results.map((r) => (
              <div key={r.label} className="flex items-center justify-between gap-4 border-b border-line px-5 py-4 last:border-b-0">
                <dt className="min-w-0" data-bar>
                  <span className="block text-sm font-medium text-ink sm:text-base">{r.label}</span>
                  <span className="block text-xs text-muted sm:text-sm">{r.detail}</span>
                </dt>
                <dd className="shrink-0 font-display text-xl font-bold tracking-tight text-accent-2 sm:text-2xl" data-bar>
                  {r.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}
