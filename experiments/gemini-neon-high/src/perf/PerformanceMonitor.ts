import * as THREE from 'three';
import { QualityTier } from '../types';

export interface TimingDist {
  samples: number;
  avgMs: number;
  medianMs: number;
  p95Ms: number;
  p99Ms: number;
  maxMs: number;
}

export interface PerfSummary {
  samples: number;
  avgMs: number;
  medianMs: number;
  p95Ms: number;
  p99Ms: number;
  maxMs: number;
  avgFps: number;
  presentedMs: TimingDist;
  cpuMs: TimingDist;
  gpuMs: TimingDist | null;
  gpuTimerSupported: boolean;
  droppedSpikesOver2s: number;
  heapUsedMB: number | null;
  drawCalls: number;
  triangles: number;
  webglMemory: { geometries: number; textures: number; programs: number };
}

/**
 * High-precision Performance Monitor (Phase 9 / Gate 4 Remediated):
 *  - Separates Presented Frame Interval (`rAF`), CPU Frame Time, and GPU Execution Time
 *    (via non-stalling `EXT_disjoint_timer_query_webgl2` query ring when supported).
 *  - Never silently drops frame stalls during active benchmark recording.
 *  - Captures accurate multi-pass drawCalls/triangles and WebGL resource memory counters.
 */
export class PerformanceMonitor {
  private ring: number[] = [];
  private readonly ringSize = 120;
  private recording = false;
  private recordedPresented: number[] = [];
  private recordedCpu: number[] = [];
  private recordedGpu: number[] = [];
  private droppedSpikesOver2s = 0;
  private lastHudUpdate = 0;
  private hudEl: HTMLElement | null;

  // WebGL2 GPU timer query state
  private gl: WebGL2RenderingContext | null = null;
  private extTimer: { TIME_ELAPSED_EXT: number; GPU_DISJOINT_EXT: number } | null = null;
  private pendingQueries: WebGLQuery[] = [];
  private activeQuery: WebGLQuery | null = null;
  public gpuTimerSupported = false;

  constructor(renderer?: THREE.WebGLRenderer) {
    this.hudEl = document.getElementById('perf-pill');
    if (renderer) this.initGpuTimer(renderer);
  }

  public initGpuTimer(renderer: THREE.WebGLRenderer): void {
    const ctx = renderer.getContext();
    if (ctx instanceof WebGL2RenderingContext) {
      const ext = ctx.getExtension('EXT_disjoint_timer_query_webgl2');
      if (ext) {
        this.gl = ctx;
        this.extTimer = ext;
        this.gpuTimerSupported = true;
      }
    }
  }

  public beginGpuFrame(): void {
    if (!this.gl || !this.extTimer) return;
    this.pollGpuQueries();
    if (this.pendingQueries.length < 16) {
      const q = this.gl.createQuery();
      if (q) {
        this.gl.beginQuery(this.extTimer.TIME_ELAPSED_EXT, q);
        this.activeQuery = q;
      }
    }
  }

  public endGpuFrame(): void {
    if (!this.gl || !this.extTimer || !this.activeQuery) return;
    this.gl.endQuery(this.extTimer.TIME_ELAPSED_EXT);
    this.pendingQueries.push(this.activeQuery);
    this.activeQuery = null;
  }

  private pollGpuQueries(): void {
    if (!this.gl || !this.extTimer) return;
    const disjoint = this.gl.getParameter(this.extTimer.GPU_DISJOINT_EXT);
    while (this.pendingQueries.length > 0) {
      const q = this.pendingQueries[0];
      const available = this.gl.getQueryParameter(q, this.gl.QUERY_RESULT_AVAILABLE);
      if (!available) break;
      this.pendingQueries.shift();
      if (!disjoint) {
        const ns = this.gl.getQueryParameter(q, this.gl.QUERY_RESULT) as number;
        const ms = ns / 1e6;
        if (this.recording && ms >= 0 && ms < 1000) {
          this.recordedGpu.push(ms);
        }
      }
      this.gl.deleteQuery(q);
    }
  }

  public startRecording(): void {
    this.recordedPresented = [];
    this.recordedCpu = [];
    this.recordedGpu = [];
    this.droppedSpikesOver2s = 0;
    this.recording = true;
  }

  public stopRecording(renderer: THREE.WebGLRenderer): PerfSummary {
    this.pollGpuQueries();
    this.recording = false;
    const pres = this.computeDist(this.recordedPresented);
    const cpu = this.computeDist(this.recordedCpu);
    const gpu = this.recordedGpu.length > 0 ? this.computeDist(this.recordedGpu) : null;
    const mem = (performance as unknown as { memory?: { usedJSHeapSize: number } }).memory;
    return {
      samples: pres.samples,
      avgMs: pres.avgMs,
      medianMs: pres.medianMs,
      p95Ms: pres.p95Ms,
      p99Ms: pres.p99Ms,
      maxMs: pres.maxMs,
      avgFps: pres.avgMs > 0 ? Number((1000 / pres.avgMs).toFixed(2)) : 0,
      presentedMs: pres,
      cpuMs: cpu,
      gpuMs: gpu,
      gpuTimerSupported: this.gpuTimerSupported,
      droppedSpikesOver2s: this.droppedSpikesOver2s,
      heapUsedMB: mem ? Number((mem.usedJSHeapSize / (1024 * 1024)).toFixed(2)) : null,
      drawCalls: renderer.info.render.calls,
      triangles: renderer.info.render.triangles,
      webglMemory: {
        geometries: renderer.info.memory.geometries,
        textures: renderer.info.memory.textures,
        programs: renderer.info.programs?.length ?? 0,
      },
    };
  }

  public recordFrame(presentedMs: number, cpuMs: number, nowMs: number, renderer: THREE.WebGLRenderer): void {
    if (presentedMs <= 0) return;
    if (this.recording) {
      if (presentedMs > 2000) this.droppedSpikesOver2s++;
      this.recordedPresented.push(presentedMs);
      this.recordedCpu.push(cpuMs);
    }
    if (presentedMs <= 2000) {
      this.ring.push(presentedMs);
      if (this.ring.length > this.ringSize) this.ring.shift();
    }

    if (this.hudEl && nowMs - this.lastHudUpdate > 350 && this.ring.length > 0) {
      this.lastHudUpdate = nowMs;
      const avg = this.ring.reduce((a, b) => a + b, 0) / this.ring.length;
      const fps = Math.round(1000 / Math.max(1, avg));
      this.hudEl.textContent = `${fps} FPS · ${cpuMs.toFixed(1)} ms CPU · ${renderer.info.render.calls} draws`;
    }
  }

  private computeDist(data: number[]): TimingDist {
    if (data.length === 0) {
      return { samples: 0, avgMs: 0, medianMs: 0, p95Ms: 0, p99Ms: 0, maxMs: 0 };
    }
    const sorted = [...data].sort((a, b) => a - b);
    const pct = (p: number) => sorted[Math.min(sorted.length - 1, Math.floor(sorted.length * p))];
    const avg = sorted.reduce((a, b) => a + b, 0) / sorted.length;
    return {
      samples: sorted.length,
      avgMs: Number(avg.toFixed(3)),
      medianMs: Number(pct(0.5).toFixed(3)),
      p95Ms: Number(pct(0.95).toFixed(3)),
      p99Ms: Number(pct(0.99).toFixed(3)),
      maxMs: Number(sorted[sorted.length - 1].toFixed(3)),
    };
  }

  public applyQualityTier(
    tier: QualityTier,
    renderer: THREE.WebGLRenderer,
    sunLight: THREE.DirectionalLight
  ): void {
    const dpr = window.devicePixelRatio || 1;
    if (tier === 'balanced') {
      renderer.setPixelRatio(Math.min(dpr, 1.0));
      sunLight.shadow.mapSize.set(1024, 1024);
    } else if (tier === 'high') {
      renderer.setPixelRatio(Math.min(dpr, 1.5));
      sunLight.shadow.mapSize.set(2048, 2048);
    } else {
      renderer.setPixelRatio(Math.min(dpr, 2.0));
      sunLight.shadow.mapSize.set(4096, 4096);
    }
    if (sunLight.shadow.map) {
      sunLight.shadow.map.dispose();
      sunLight.shadow.map = null;
    }
  }
}
