import { PYRO_ARSENAL, SCENERIES, type PyroId, type SceneryId } from '../config/newYearConfig';
import { soundEngine } from './soundEngine';

interface Star {
  x: number;
  y: number;
  size: number;
  phase: number;
  speed: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  drag: number;
  gravity: number;
  color: string;
  size: number;
  life: number;
  maxLife: number;
  twinkle: boolean;
  bounceGround: boolean;
}

interface Shockwave {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  color: string;
  life: number;
  maxLife: number;
}

interface SkyRocket {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetY: number;
  wobbleAmp: number;
  wobbleFreq: number;
  age: number;
  pyroId: PyroId;
  colors: string[];
}

interface GroundCracker {
  x: number;
  y: number;
  vx: number;
  vy: number;
  groundY: number;
  bounces: number;
  fuseElapsed: number;
  fuseDuration: number;
  spinPhase: number;
  chainRemaining: number;
  chainTimer: number;
  pyroId: PyroId;
  colors: string[];
  rotation: number;
}

interface Callout {
  x: number;
  y: number;
  vy: number;
  text: string;
  color: string;
  life: number;
  maxLife: number;
}

export interface EngineSnapshot {
  shotsFired: number;
  activeParticles: number;
  lastCallout: string | null;
}

const MAX_PARTICLES = 1500;
const MAX_CALLOUTS = 14;

export class FireworksEngine {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private width = 0;
  private height = 0;
  private dpr = 1;

  private scenery: SceneryId = 'kalye';
  private reducedMotion = false;
  private stars: Star[] = [];
  private particles: Particle[] = [];
  private shockwaves: Shockwave[] = [];
  private rockets: SkyRocket[] = [];
  private crackers: GroundCracker[] = [];
  private callouts: Callout[] = [];

  private flashAlpha = 0;
  private flashColor = '#ffffff';
  private shakeStrength = 0;
  private ambientTime = 0;
  private shotsFired = 0;

  private rafId: number | null = null;
  private lastFrameTime = 0;
  private onStats?: (stats: EngineSnapshot) => void;
  private lastStatsEmit = 0;

  constructor(canvas: HTMLCanvasElement, onStats?: (stats: EngineSnapshot) => void) {
    this.canvas = canvas;
    const context = canvas.getContext('2d');
    if (!context) {
      throw new Error('Could not initialize 2D canvas context');
    }
    this.ctx = context;
    this.onStats = onStats;

    if (typeof window !== 'undefined' && window.matchMedia) {
      this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }

    this.resize();
    this.initStars();
  }

  public setScenery(scenery: SceneryId): void {
    this.scenery = scenery;
  }

  public setReducedMotion(value: boolean): void {
    this.reducedMotion = value;
  }

  public getShotsFired(): number {
    return this.shotsFired;
  }

  public resize(): void {
    const rect = this.canvas.getBoundingClientRect();
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = Math.max(300, Math.floor(rect.width));
    this.height = Math.max(260, Math.floor(rect.height));
    this.canvas.width = Math.floor(this.width * this.dpr);
    this.canvas.height = Math.floor(this.height * this.dpr);
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    this.initStars();
  }

  private initStars(): void {
    const count = Math.min(130, Math.max(55, Math.floor((this.width * this.height) / 14000)));
    this.stars = Array.from({ length: count }, () => ({
      x: Math.random() * this.width,
      y: Math.random() * (this.height * 0.72),
      size: Math.random() > 0.8 ? 2 : 1,
      phase: Math.random() * Math.PI * 2,
      speed: 0.8 + Math.random() * 1.8,
    }));
  }

  private getGroundY(): number {
    const def = SCENERIES.find((s) => s.id === this.scenery) ?? SCENERIES[0];
    return Math.floor(this.height * def.groundRatio);
  }

  private pickRandom<T>(arr: T[]): T {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  public launchAt(
    clientX: number,
    clientY: number,
    pyroId: PyroId,
    colors: string[],
    calloutChance = 0.42
  ): void {
    const rect = this.canvas.getBoundingClientRect();
    const x = Math.max(20, Math.min(this.width - 20, clientX - rect.left));
    const y = Math.max(24, Math.min(this.height - 20, clientY - rect.top));
    this.spawnPyro(x, y, pyroId, colors, calloutChance);
  }

  public launchRandomBurst(pyroId: PyroId, colors: string[]): void {
    const x = this.width * (0.14 + Math.random() * 0.72);
    const groundY = this.getGroundY();
    const def = PYRO_ARSENAL.find((p) => p.id === pyroId);
    const y =
      def?.category === 'ground'
        ? groundY - 24 - Math.random() * 60
        : this.height * (0.16 + Math.random() * 0.36);

    this.spawnPyro(x, y, pyroId, colors, 0.35);
  }

  public triggerMidnightBarrage(colors: string[]): void {
    const skyIds: PyroId[] = ['emotional-damage', 'delulu-willow', 'roman-candle', 'kwitis'];
    const groundIds: PyroId[] = ['piccolo', 'five-star', 'volcano', 'judas-belt'];

    for (let i = 0; i < 6; i++) {
      window.setTimeout(() => {
        const pyro = skyIds[i % skyIds.length];
        this.launchRandomBurst(pyro, colors);
      }, i * 190);
    }
    for (let j = 0; j < 4; j++) {
      window.setTimeout(() => {
        const ground = groundIds[j % groundIds.length];
        this.launchRandomBurst(ground, colors);
      }, 280 + j * 240);
    }
  }

  private spawnPyro(
    x: number,
    y: number,
    pyroId: PyroId,
    colors: string[],
    calloutChance: number
  ): void {
    const def = PYRO_ARSENAL.find((p) => p.id === pyroId);
    if (!def) return;

    this.shotsFired += 1;
    const palette = colors.length > 0 ? colors : ['#ffff00', '#00e5ff', '#ff2a55'];
    const groundY = this.getGroundY();

    if (def.category === 'ground') {
      const targetGroundY = Math.min(
        this.height - 16,
        Math.max(groundY + 6, y > groundY ? y : groundY + 12 + Math.random() * (this.height - groundY - 34))
      );
      const startX = x + (Math.random() - 0.5) * (pyroId === 'volcano' ? 14 : 34);
      const startY =
        pyroId === 'volcano'
          ? Math.max(20, targetGroundY - 10)
          : Math.min(targetGroundY - 36, Math.max(20, y - 38));

      soundEngine.playFuse();
      this.crackers.push({
        x: startX,
        y: startY,
        vx: pyroId === 'volcano' ? 0 : (x - startX) * 2.2 + (Math.random() - 0.5) * 110,
        vy: pyroId === 'volcano' ? -35 : -140 - Math.random() * 110,
        groundY: targetGroundY,
        bounces: 0,
        fuseElapsed: 0,
        fuseDuration: def.fuseMs / 1000,
        spinPhase: 0,
        chainRemaining: pyroId === 'judas-belt' ? 14 : 0,
        chainTimer: 0,
        pyroId,
        colors: palette,
        rotation: Math.random() * Math.PI * 2,
      });

      if (Math.random() < calloutChance * 0.45 && pyroId === 'five-star') {
        this.pushCallout(x, startY - 12, 'SISINDI NA!', '#ffff00');
      }
      return;
    }

    if (pyroId === 'roman-candle') {
      const baseLaunchX = x + (Math.random() - 0.5) * 40;
      for (let shot = 0; shot < 5; shot++) {
        window.setTimeout(() => {
          const offsetX = baseLaunchX + (shot - 2) * 38 + (Math.random() - 0.5) * 20;
          const shotTargetY = Math.max(40, Math.min(groundY - 90, y + (Math.random() - 0.5) * 55));
          const dist = Math.max(90, groundY - shotTargetY);
          const speed = Math.sqrt(2 * 390 * dist) + 45;
          soundEngine.playWhistle();
          this.rockets.push({
            x: baseLaunchX,
            y: groundY,
            vx: ((offsetX - baseLaunchX) / (dist / speed)) * 0.9,
            vy: -speed,
            targetY: shotTargetY,
            wobbleAmp: 22,
            wobbleFreq: 9,
            age: 0,
            pyroId: 'roman-candle',
            colors: palette,
          });
        }, shot * 155);
      }
      return;
    }

    // Aerial sky fireworks: launch from ground horizon up toward clicked Y
    const launchX = x + (Math.random() - 0.5) * 55;
    const launchY = groundY;
    const targetY = Math.min(groundY - 70, y);
    const travelDist = Math.max(90, launchY - targetY);
    const speedY = Math.sqrt(2 * 390 * travelDist) + 45;

    if (pyroId === 'kwitis') {
      soundEngine.playWhistle();
    }

    this.rockets.push({
      x: launchX,
      y: launchY,
      vx: ((x - launchX) / (travelDist / speedY)) * 0.85,
      vy: -speedY,
      targetY,
      wobbleAmp: pyroId === 'kwitis' ? 120 : 12,
      wobbleFreq: pyroId === 'kwitis' ? 18 : 6,
      age: 0,
      pyroId,
      colors: palette,
    });
  }

  private detonateAerial(rocket: SkyRocket): void {
    const def = PYRO_ARSENAL.find((p) => p.id === rocket.pyroId);
    const callout = def ? this.pickRandom(def.callouts) : '2027!';
    const mainColor = this.pickRandom(rocket.colors);

    if (rocket.pyroId === 'emotional-damage') {
      soundEngine.playAerialBurst(true);
      this.spawnBurstRing(rocket.x, rocket.y, 92, 240, 320, rocket.colors, 0.96, 110, 1.35);
      this.spawnBurstRing(rocket.x, rocket.y, 44, 110, 170, ['#ffffff', mainColor], 0.94, 90, 0.95);
      this.pushShockwave(rocket.x, rocket.y, 125, mainColor);
      this.triggerFlash(mainColor, 0.14);
      this.pushCallout(rocket.x, rocket.y - 16, callout, mainColor);
      return;
    }

    if (rocket.pyroId === 'delulu-willow') {
      soundEngine.playAerialBurst(true);
      this.spawnBurstRing(rocket.x, rocket.y, 84, 90, 210, rocket.colors, 0.94, 58, 2.15, true);
      this.triggerFlash(mainColor, 0.08);
      if (Math.random() < 0.7) {
        this.pushCallout(rocket.x, rocket.y - 14, callout, '#00e5ff');
      }
      return;
    }

    if (rocket.pyroId === 'roman-candle') {
      soundEngine.playAerialBurst(false);
      this.spawnBurstRing(rocket.x, rocket.y, 40, 100, 210, rocket.colors, 0.94, 120, 0.95, true);
      this.pushShockwave(rocket.x, rocket.y, 56, mainColor);
      if (Math.random() < 0.3) {
        this.pushCallout(rocket.x, rocket.y - 12, callout, mainColor);
      }
      return;
    }

    // Kwitis crisp asymmetrical sparkle burst
    soundEngine.playAerialBurst(false);
    this.spawnBurstRing(rocket.x, rocket.y, 58, 120, 260, rocket.colors, 0.95, 140, 1.05);
    this.pushShockwave(rocket.x, rocket.y, 68, mainColor);
    if (Math.random() < 0.55) {
      this.pushCallout(rocket.x, rocket.y - 10, callout, '#ffff00');
    }
  }

  private detonateGround(cracker: GroundCracker): void {
    const def = PYRO_ARSENAL.find((p) => p.id === cracker.pyroId);
    const mainColor = this.pickRandom(cracker.colors);
    const callout = def ? this.pickRandom(def.callouts) : 'BOOM!';

    if (cracker.pyroId === 'piccolo') {
      soundEngine.playPiccolo();
      this.spawnGroundSparks(cracker.x, cracker.y, 26, 95, 220, cracker.colors, 0.45);
      this.pushShockwave(cracker.x, cracker.y, 34, mainColor);
      if (Math.random() < 0.25) {
        this.pushCallout(cracker.x, cracker.y - 18, callout, '#00e676');
      }
      return;
    }

    if (cracker.pyroId === 'five-star') {
      soundEngine.playFiveStar(false);
      this.spawnGroundSparks(cracker.x, cracker.y, 68, 140, 340, cracker.colors, 0.8);
      this.pushShockwave(cracker.x, cracker.y, 92, '#ff2a55');
      this.triggerFlash('#ff2a55', 0.2);
      this.addShake(5.5);
      this.pushCallout(cracker.x, cracker.y - 26, callout, '#ffff00');
      return;
    }

    if (cracker.pyroId === 'pla-pla') {
      soundEngine.playFiveStar(true);
      this.spawnGroundSparks(cracker.x, cracker.y, 115, 180, 440, cracker.colors, 1.05);
      this.pushShockwave(cracker.x, cracker.y, 155, '#ff4dff');
      this.pushShockwave(cracker.x, cracker.y, 95, '#ffff00');
      this.triggerFlash('#ffffff', 0.26);
      this.addShake(9.5);
      this.pushCallout(cracker.x, cracker.y - 32, callout, '#ff2a55');
    }
  }

  private spawnBurstRing(
    x: number,
    y: number,
    count: number,
    minSpeed: number,
    maxSpeed: number,
    colors: string[],
    drag: number,
    gravity: number,
    maxLife: number,
    twinkle = false
  ): void {
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.22;
      const speed = minSpeed + Math.random() * (maxSpeed - minSpeed);
      this.pushParticle({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        drag,
        gravity,
        color: this.pickRandom(colors),
        size: twinkle ? 2.4 : 2 + Math.random() * 1.4,
        life: 0,
        maxLife: maxLife * (0.75 + Math.random() * 0.45),
        twinkle,
        bounceGround: false,
      });
    }
  }

  private spawnGroundSparks(
    x: number,
    y: number,
    count: number,
    minSpeed: number,
    maxSpeed: number,
    colors: string[],
    maxLife: number
  ): void {
    for (let i = 0; i < count; i++) {
      // Mostly upward fan (-PI to 0)
      const angle = -Math.PI * Math.random();
      const speed = minSpeed + Math.random() * (maxSpeed - minSpeed);
      this.pushParticle({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 30,
        drag: 0.94,
        gravity: 340,
        color: this.pickRandom(colors),
        size: 2 + Math.random() * 1.8,
        life: 0,
        maxLife: maxLife * (0.65 + Math.random() * 0.5),
        twinkle: true,
        bounceGround: true,
      });
    }
  }

  private pushParticle(p: Particle): void {
    if (this.particles.length >= MAX_PARTICLES) {
      this.particles.splice(0, 24);
    }
    this.particles.push(p);
  }

  private pushShockwave(x: number, y: number, maxRadius: number, color: string): void {
    this.shockwaves.push({
      x,
      y,
      radius: 4,
      maxRadius,
      color,
      life: 0,
      maxLife: 0.36,
    });
  }

  private pushCallout(x: number, y: number, text: string, color: string): void {
    if (this.callouts.length >= MAX_CALLOUTS) {
      this.callouts.shift();
    }
    const clampedX = Math.max(76, Math.min(this.width - 76, x));
    const clampedY = Math.max(46, Math.min(this.height - 46, y));
    this.callouts.push({
      x: clampedX,
      y: clampedY,
      vy: -42,
      text,
      color,
      life: 0,
      maxLife: 1.05,
    });
  }

  private triggerFlash(color: string, alpha: number): void {
    if (this.reducedMotion) return;
    this.flashColor = color;
    this.flashAlpha = Math.max(this.flashAlpha, alpha);
  }

  private addShake(amount: number): void {
    if (this.reducedMotion) return;
    this.shakeStrength = Math.min(12, Math.max(this.shakeStrength, amount));
  }

  public start(): void {
    if (this.rafId !== null) return;
    this.lastFrameTime = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - this.lastFrameTime) / 1000));
      this.lastFrameTime = now;
      this.update(dt, now);
      this.render(now);
      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  public stop(): void {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  private update(dt: number, now: number): void {
    this.ambientTime += dt;
    this.flashAlpha = Math.max(0, this.flashAlpha - dt * 1.4);
    this.shakeStrength = Math.max(0, this.shakeStrength - dt * 26);

    // Update sky rockets
    for (let i = this.rockets.length - 1; i >= 0; i--) {
      const r = this.rockets[i];
      r.age += dt;
      const wobble = Math.sin(r.age * r.wobbleFreq) * r.wobbleAmp;
      r.x += (r.vx + wobble) * dt;
      r.y += r.vy * dt;
      r.vy += 390 * dt;

      // Trail sparks
      if (Math.random() < 0.85) {
        this.pushParticle({
          x: r.x,
          y: r.y,
          vx: (Math.random() - 0.5) * 28,
          vy: 30 + Math.random() * 40,
          drag: 0.92,
          gravity: 110,
          color: this.pickRandom(r.colors),
          size: 2,
          life: 0,
          maxLife: 0.28,
          twinkle: false,
          bounceGround: false,
        });
      }

      if (r.y <= r.targetY || r.vy >= -20) {
        this.detonateAerial(r);
        this.rockets.splice(i, 1);
      }
    }

    // Update ground crackers
    for (let i = this.crackers.length - 1; i >= 0; i--) {
      const c = this.crackers[i];
      c.vy += 680 * dt;
      c.x += c.vx * dt;
      c.y += c.vy * dt;
      c.rotation += c.vx * 0.015 * dt;

      if (c.y >= c.groundY) {
        c.y = c.groundY;
        if (Math.abs(c.vy) > 45 && c.bounces < 2) {
          c.vy = -Math.abs(c.vy) * 0.42;
          c.vx *= 0.68;
          c.bounces += 1;
        } else {
          c.vy = 0;
          c.vx *= 0.86;
        }
      }

      // Fuse spark tip
      if (Math.random() < 0.6) {
        this.pushParticle({
          x: c.x,
          y: c.y - 4,
          vx: (Math.random() - 0.5) * 55,
          vy: -35 - Math.random() * 45,
          drag: 0.9,
          gravity: 180,
          color: '#ffff00',
          size: 1.8,
          life: 0,
          maxLife: 0.16,
          twinkle: false,
          bounceGround: false,
        });
      }

      c.fuseElapsed += dt;

      if (c.pyroId === 'trompillo') {
        if (c.y >= c.groundY - 2) {
          c.spinPhase += dt;
          c.x += Math.cos(c.spinPhase * 11) * 90 * dt;
          c.x = Math.max(24, Math.min(this.width - 24, c.x));
          if (Math.random() < 0.92) {
            const angle = c.spinPhase * 19;
            this.pushParticle({
              x: c.x,
              y: c.y - 3,
              vx: Math.cos(angle) * 210,
              vy: Math.sin(angle) * 75 - 85,
              drag: 0.94,
              gravity: 250,
              color: this.pickRandom(c.colors),
              size: 2.2,
              life: 0,
              maxLife: 0.36,
              twinkle: true,
              bounceGround: true,
            });
          }
          soundEngine.playSpinBurst();
          if (c.spinPhase >= 1.55) {
            soundEngine.playPiccolo();
            this.pushCallout(c.x, c.y - 20, 'SPIN TO WIN!', '#00e5ff');
            this.crackers.splice(i, 1);
          }
        }
        continue;
      }

      if (c.pyroId === 'volcano') {
        if (c.y >= c.groundY - 3 && c.fuseElapsed >= c.fuseDuration) {
          if (c.spinPhase === 0) {
            this.pushCallout(c.x, c.y - 34, 'ERUPTION NA!', '#ff9f1c');
          }
          c.spinPhase += dt;
          c.vx = 0;
          for (let k = 0; k < 4; k++) {
            const spread = (Math.random() - 0.5) * 0.54;
            const speed = 270 + Math.random() * 215;
            this.pushParticle({
              x: c.x + (Math.random() - 0.5) * 6,
              y: c.y - 12,
              vx: Math.sin(spread) * speed,
              vy: -Math.cos(spread) * speed,
              drag: 0.96,
              gravity: 270,
              color: this.pickRandom(c.colors),
              size: 2.4,
              life: 0,
              maxLife: 0.72,
              twinkle: true,
              bounceGround: true,
            });
          }
          soundEngine.playFountainJet();
          if (c.spinPhase >= 2.4) {
            this.crackers.splice(i, 1);
          }
        }
        continue;
      }

      if (c.pyroId === 'judas-belt') {
        if (c.fuseElapsed >= c.fuseDuration) {
          c.chainTimer += dt;
          if (c.chainTimer >= 0.065 && c.chainRemaining > 0) {
            c.chainTimer = 0;
            c.chainRemaining -= 1;
            c.x = Math.max(24, Math.min(this.width - 24, c.x + (Math.random() > 0.3 ? 14 : -10)));
            soundEngine.playPiccolo();
            this.spawnGroundSparks(c.x, c.y, 18, 90, 230, c.colors, 0.38);
            this.pushShockwave(c.x, c.y, 28, '#ff9f1c');
            if (c.chainRemaining === 7) {
              this.pushCallout(c.x, c.y - 22, 'RATATATAT!', '#ff9f1c');
            }
          }
          if (c.chainRemaining <= 0) {
            this.crackers.splice(i, 1);
          }
        }
        continue;
      }

      if (c.fuseElapsed >= c.fuseDuration) {
        this.detonateGround(c);
        this.crackers.splice(i, 1);
      }
    }

    // Update particles
    const groundY = this.getGroundY();
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life += dt;
      if (p.life >= p.maxLife) {
        this.particles.splice(i, 1);
        continue;
      }
      const dragFactor = Math.pow(p.drag, dt * 60);
      p.vx *= dragFactor;
      p.vy = p.vy * dragFactor + p.gravity * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;

      if (p.bounceGround && p.y >= groundY) {
        p.y = groundY;
        p.vy = -Math.abs(p.vy) * 0.35;
        p.vx *= 0.72;
      }
    }

    // Update shockwaves
    for (let i = this.shockwaves.length - 1; i >= 0; i--) {
      const s = this.shockwaves[i];
      s.life += dt;
      if (s.life >= s.maxLife) {
        this.shockwaves.splice(i, 1);
        continue;
      }
      const t = s.life / s.maxLife;
      s.radius = s.maxRadius * (1 - Math.pow(1 - t, 3));
    }

    // Update callouts
    for (let i = this.callouts.length - 1; i >= 0; i--) {
      const c = this.callouts[i];
      c.life += dt;
      if (c.life >= c.maxLife) {
        this.callouts.splice(i, 1);
        continue;
      }
      c.y += c.vy * dt;
      c.vy *= 0.96;
    }

    if (this.onStats && now - this.lastStatsEmit > 140) {
      this.lastStatsEmit = now;
      this.onStats({
        shotsFired: this.shotsFired,
        activeParticles: this.particles.length,
        lastCallout: this.callouts[this.callouts.length - 1]?.text ?? null,
      });
    }
  }

  private render(now: number): void {
    const ctx = this.ctx;
    ctx.save();

    if (this.shakeStrength > 0.2 && !this.reducedMotion) {
      const dx = (Math.random() - 0.5) * this.shakeStrength * 2;
      const dy = (Math.random() - 0.5) * this.shakeStrength * 2;
      ctx.translate(dx, dy);
    }

    // Base pitch-black CRT broadcast backdrop
    ctx.fillStyle = '#03040a';
    ctx.fillRect(0, 0, this.width, this.height);

    this.drawScenery(ctx, now);

    // Subtle flash lighting when big bangers go off
    if (this.flashAlpha > 0.01) {
      ctx.save();
      ctx.globalAlpha = this.flashAlpha;
      ctx.fillStyle = this.flashColor;
      ctx.fillRect(0, 0, this.width, this.height);
      ctx.restore();
    }

    // Shockwaves
    for (const s of this.shockwaves) {
      const alpha = Math.max(0, 1 - s.life / s.maxLife);
      ctx.save();
      ctx.globalAlpha = alpha * 0.85;
      ctx.strokeStyle = s.color;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // Rockets
    for (const r of this.rockets) {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(Math.round(r.x) - 2, Math.round(r.y) - 4, 4, 8);
    }

    // Ground firecrackers (pixel-crisp Teletext props)
    for (const c of this.crackers) {
      ctx.save();
      ctx.translate(Math.round(c.x), Math.round(c.y));
      if (c.pyroId === 'five-star') {
        // Red triangle banger
        ctx.fillStyle = '#ff2a55';
        ctx.beginPath();
        ctx.moveTo(0, -10);
        ctx.lineTo(10, 6);
        ctx.lineTo(-10, 6);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#ffff00';
        ctx.lineWidth = 1.5;
        ctx.stroke();
      } else if (c.pyroId === 'volcano') {
        ctx.fillStyle = '#ff9f1c';
        ctx.beginPath();
        ctx.moveTo(0, -14);
        ctx.lineTo(10, 4);
        ctx.lineTo(-10, 4);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#ff2a55';
        ctx.fillRect(-5, -4, 10, 3);
      } else if (c.pyroId === 'pla-pla') {
        ctx.fillStyle = '#ff2a55';
        ctx.fillRect(-10, -5, 20, 10);
        ctx.fillStyle = '#ffff00';
        ctx.fillRect(-6, -3, 12, 6);
      } else {
        ctx.rotate(c.rotation);
        ctx.fillStyle = c.pyroId === 'piccolo' ? '#00e676' : '#ff9f1c';
        ctx.fillRect(-6, -2, 12, 4);
      }
      ctx.restore();
    }

    // Particles (pixel-sharp squares for Broadcast Teletext crispness + glow)
    const groundY = this.getGroundY();
    for (const p of this.particles) {
      const progress = p.life / p.maxLife;
      let alpha = 1 - progress;
      if (p.twinkle && Math.random() < 0.25) {
        alpha *= 0.45;
      }
      ctx.globalAlpha = Math.max(0, alpha);
      ctx.fillStyle = p.color;
      const sz = Math.max(1.5, p.size * (1 - progress * 0.35));
      ctx.fillRect(Math.round(p.x - sz / 2), Math.round(p.y - sz / 2), sz, sz);

      // Moonlit water reflections on Moon scenery
      if (this.scenery === 'moon' && p.y < groundY) {
        const reflectedY = groundY + (groundY - p.y) * 0.28;
        if (reflectedY < this.height - 6) {
          ctx.globalAlpha = Math.max(0, alpha * 0.24);
          ctx.fillRect(Math.round(p.x - sz / 2), Math.round(reflectedY), sz * 1.6, 1.5);
        }
      }
    }
    ctx.globalAlpha = 1;

    // Floating meme reaction callouts
    ctx.font = '700 14px "Silkscreen", monospace';
    ctx.textAlign = 'center';
    for (const c of this.callouts) {
      const alpha = Math.max(0, 1 - Math.pow(c.life / c.maxLife, 1.6));
      ctx.save();
      ctx.globalAlpha = alpha;
      const padX = 8;
      const metrics = ctx.measureText(c.text);
      const boxW = metrics.width + padX * 2;
      ctx.fillStyle = 'rgba(0, 0, 0, 0.88)';
      ctx.fillRect(Math.round(c.x - boxW / 2), Math.round(c.y - 16), boxW, 22);
      ctx.strokeStyle = c.color;
      ctx.lineWidth = 1;
      ctx.strokeRect(Math.round(c.x - boxW / 2), Math.round(c.y - 16), boxW, 22);
      ctx.fillStyle = c.color;
      ctx.fillText(c.text, Math.round(c.x), Math.round(c.y));
      ctx.restore();
    }

    ctx.restore();
  }

  private drawScenery(ctx: CanvasRenderingContext2D, now: number): void {
    const w = this.width;
    const h = this.height;
    const groundY = this.getGroundY();

    // Subtle deep sky tint per scenery
    const skyGrad = ctx.createLinearGradient(0, 0, 0, groundY);
    if (this.scenery === 'kalye') {
      skyGrad.addColorStop(0, '#04050d');
      skyGrad.addColorStop(1, '#121024');
    } else if (this.scenery === 'moon') {
      skyGrad.addColorStop(0, '#02040a');
      skyGrad.addColorStop(1, '#081326');
    } else {
      skyGrad.addColorStop(0, '#03040a');
      skyGrad.addColorStop(1, '#0c1020');
    }
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, w, groundY);

    // Twinkling pixel stars
    for (const s of this.stars) {
      const pulse = 0.45 + 0.55 * Math.sin(this.ambientTime * s.speed + s.phase);
      ctx.fillStyle = `rgba(224, 245, 255, ${pulse.toFixed(2)})`;
      ctx.fillRect(Math.round(s.x), Math.round(s.y), s.size, s.size);
    }

    if (this.scenery === 'moon') {
      // Luminous pixel-crisp Full Moon + gentle cloud bands + water reflection horizon
      const moonX = Math.floor(w * 0.78);
      const moonY = Math.floor(h * 0.22);
      const moonR = Math.min(46, Math.max(28, Math.floor(w * 0.04)));

      const halo = ctx.createRadialGradient(moonX, moonY, moonR * 0.5, moonX, moonY, moonR * 3.2);
      halo.addColorStop(0, 'rgba(255, 255, 190, 0.26)');
      halo.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = halo;
      ctx.fillRect(moonX - moonR * 3.2, moonY - moonR * 3.2, moonR * 6.4, moonR * 6.4);

      ctx.fillStyle = '#fff9c4';
      ctx.beginPath();
      ctx.arc(moonX, moonY, moonR, 0, Math.PI * 2);
      ctx.fill();

      // Subtle moon craters
      ctx.fillStyle = 'rgba(180, 190, 160, 0.35)';
      ctx.fillRect(moonX - moonR * 0.35, moonY - moonR * 0.2, 8, 8);
      ctx.fillRect(moonX + moonR * 0.15, moonY + moonR * 0.18, 12, 10);

      // Calm midnight sea / shoreline horizon
      ctx.fillStyle = '#040914';
      ctx.fillRect(0, groundY, w, h - groundY);
      ctx.strokeStyle = '#00e5ff';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, groundY);
      ctx.lineTo(w, groundY);
      ctx.stroke();

      // Moon shimmer column on water
      for (let row = 0; row < 6; row++) {
        const yOff = groundY + 10 + row * 12;
        if (yOff >= h - 4) break;
        const barW = Math.max(12, 54 - row * 6 + Math.sin(now * 0.003 + row) * 8);
        ctx.fillStyle = 'rgba(255, 249, 196, 0.22)';
        ctx.fillRect(Math.round(moonX - barW / 2), yOff, barW, 2);
      }
      return;
    }

    if (this.scenery === 'kalye') {
      // Neighborhood house silhouettes along the horizon
      const blockW = 84;
      const numBlocks = Math.ceil(w / blockW) + 1;
      for (let i = 0; i < numBlocks; i++) {
        const bx = i * blockW;
        const bh = 44 + ((i * 29) % 46);
        const by = groundY - bh;
        ctx.fillStyle = i % 2 === 0 ? '#0b0a18' : '#100e20';
        ctx.fillRect(bx, by, blockW - 4, bh);

        // Roof edge highlight
        ctx.fillStyle = 'rgba(0, 229, 255, 0.28)';
        ctx.fillRect(bx, by, blockW - 4, 2);

        // Lit neighborhood windows
        ctx.fillStyle = i % 3 === 0 ? '#ffff00' : '#ff9f1c';
        ctx.fillRect(bx + 14, by + 14, 10, 12);
        if (bh > 60) {
          ctx.fillStyle = '#00e5ff';
          ctx.fillRect(bx + 44, by + 18, 12, 10);
        }
      }

      // Streetlights & overhead fiesta wire + crisp triangles
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, groundY - 88);
      ctx.quadraticCurveTo(w * 0.5, groundY - 62, w, groundY - 88);
      ctx.stroke();

      const flagStep = 42;
      const flagColors = ['#ff2a55', '#ffff00', '#00e5ff', '#00e676'];
      for (let fx = 18; fx < w - 18; fx += flagStep) {
        const t = fx / w;
        const sag = 4 * t * (1 - t) * 26;
        const fy = groundY - 88 + sag;
        ctx.fillStyle = flagColors[Math.floor(fx / flagStep) % flagColors.length];
        ctx.beginPath();
        ctx.moveTo(fx - 7, fy);
        ctx.lineTo(fx + 7, fy);
        ctx.lineTo(fx, fy + 11);
        ctx.closePath();
        ctx.fill();
      }

      // Asphalt street ground surface
      ctx.fillStyle = '#0b0b12';
      ctx.fillRect(0, groundY, w, h - groundY);
      ctx.strokeStyle = '#ff9f1c';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, groundY);
      ctx.lineTo(w, groundY);
      ctx.stroke();

      // Street lane dashes
      const dashY = groundY + Math.floor((h - groundY) * 0.45);
      ctx.fillStyle = 'rgba(255, 255, 0, 0.35)';
      for (let dx = 24; dx < w; dx += 64) {
        ctx.fillRect(dx, dashY, 28, 3);
      }
      return;
    }

    // Skyline scenery
    const colW = 68;
    const cols = Math.ceil(w / colW) + 1;
    for (let i = 0; i < cols; i++) {
      const tx = i * colW;
      const th = 70 + ((i * 53) % 135);
      const ty = groundY - th;
      ctx.fillStyle = i % 2 === 0 ? '#090d1a' : '#0d1324';
      ctx.fillRect(tx, ty, colW - 6, th);
      ctx.strokeStyle = 'rgba(0, 229, 255, 0.25)';
      ctx.lineWidth = 1;
      ctx.strokeRect(tx, ty, colW - 6, th);

      // Lit pixel window matrix
      for (let wy = ty + 10; wy < groundY - 12; wy += 14) {
        for (let wx = tx + 10; wx < tx + colW - 18; wx += 12) {
          if (((wx * 7 + wy * 13) % 5) === 0) {
            ctx.fillStyle = (wx + wy) % 2 === 0 ? '#ffff00' : '#00e5ff';
            ctx.fillRect(wx, wy, 5, 6);
          }
        }
      }
    }

    // Rooftop launch deck
    ctx.fillStyle = '#070910';
    ctx.fillRect(0, groundY, w, h - groundY);
    ctx.strokeStyle = '#00e5ff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, groundY);
    ctx.lineTo(w, groundY);
    ctx.stroke();
  }
}
