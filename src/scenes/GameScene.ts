import Phaser from 'phaser';
import EventEmitter from 'eventemitter3';
import { getLevelData } from '../level';
import {
  buildColliders,
  buildHazards,
  checkHazardCollision,
  createInitialMonkeyState,
  MONKEY_HALF_W,
  stepPhysics,
  updateMovingEntities,
  type ColliderRect,
  type HazardRect,
  type InputState,
  type MonkeyPhysicsState,
} from '../physics';
import type { GameAudio } from '../audio';
import type { HudSnapshot, LevelData, PlatformDef, ScreenMode } from '../types';

export interface SceneEvents {
  ready: () => void;
  hud: (snapshot: HudSnapshot) => void;
  toast: (text: string) => void;
  victory: (stats: {
    levelId: number;
    levelName: string;
    elapsedSec: number;
    bananas: number;
    totalBananas: number;
    score: number;
  }) => void;
}

const FIXED_DT = 1 / 60;

export class GameScene extends Phaser.Scene {
  public bus = new EventEmitter<SceneEvents>();
  private audio!: GameAudio;
  private currentLevelId = 1;
  private level!: LevelData;

  // Simulation state
  private screenMode: ScreenMode = 'title';
  private paused = false;
  private simAccum = 0;
  private simTime = 0;
  private elapsedSec = 0;
  private score = 0;
  private activeCheckpointIdx = -1;
  private collectedBananaIds = new Set<string>();
  private collectedBananaCount = 0;
  private totalBananaCount = 0;
  private litCheckpoints = new Set<string>();
  private monkey!: MonkeyPhysicsState;
  private colliders: ColliderRect[] = [];
  private hazards: HazardRect[] = [];
  private wallSlideDustTimer = 0;
  private invulnTimer = 0;

  // Visual objects
  private bgImage!: Phaser.GameObjects.Image;
  private worldObjects: Phaser.GameObjects.GameObject[] = [];
  private vineGraphics!: Phaser.GameObjects.Graphics;
  private movingPlatformVisuals = new Map<string, Phaser.GameObjects.Container>();
  private movingPlatformDefs = new Map<string, PlatformDef>();
  private hazardVisuals = new Map<string, Phaser.GameObjects.Container>();
  private monkeySprite!: Phaser.GameObjects.Sprite;
  private checkpointSprites = new Map<string, Phaser.GameObjects.Sprite>();
  private bananaVisuals = new Map<string, Phaser.GameObjects.Image | Phaser.GameObjects.Container>();
  private shrineSprite!: Phaser.GameObjects.Image;
  private shrineGlow!: Phaser.GameObjects.Arc;
  private templeRewardBanana: Phaser.GameObjects.Container | null = null;
  private dustEmitter!: Phaser.GameObjects.Particles.ParticleEmitter;
  private goldEmitter!: Phaser.GameObjects.Particles.ParticleEmitter;

  // Input state
  private keys!: {
    a: Phaser.Input.Keyboard.Key;
    d: Phaser.Input.Keyboard.Key;
    w: Phaser.Input.Keyboard.Key;
    r: Phaser.Input.Keyboard.Key;
    space: Phaser.Input.Keyboard.Key;
    left: Phaser.Input.Keyboard.Key;
    right: Phaser.Input.Keyboard.Key;
    up: Phaser.Input.Keyboard.Key;
  };
  private prevGamepadJump = false;

  // External touch controls (from HTML touch buttons)
  public touchMoveX = 0;
  private touchJumpQueued = false;
  private touchJumpHeld = false;

  // Camera tracking
  private camTargetX = 600;
  private camTargetY = -120;
  private lastHudEmit = 0;
  private boundResize!: (gameSize: Phaser.Structs.Size) => void;

  constructor() {
    super({ key: 'GameScene' });
  }

  public setAudio(audio: GameAudio): void {
    this.audio = audio;
  }

  public getCurrentLevelId(): number {
    return this.currentLevelId;
  }

  public preload(): void {
    this.load.image('bg_jungle', 'assets/backgrounds/jungle_canopy.png');
    this.load.spritesheet('monkey', 'assets/sprites/monkey_sheet_4x1.png', {
      frameWidth: 512,
      frameHeight: 512,
    });
    this.load.image('stone_mossy', 'assets/sprites/stone_mossy.png');
    this.load.spritesheet('stone_cracked', 'assets/sprites/stone_cracked_sheet_2x1.png', {
      frameWidth: 512,
      frameHeight: 512,
    });
    this.load.spritesheet('checkpoint', 'assets/sprites/checkpoint_sheet_2x1.png', {
      frameWidth: 512,
      frameHeight: 512,
    });
    this.load.image('golden_shrine', 'assets/sprites/golden_shrine.png');
    this.load.image('banana', 'assets/sprites/banana.png');
  }

  public create(): void {
    this.level = getLevelData(this.currentLevelId);
    this.totalBananaCount = this.level.bananas.reduce((sum, b) => sum + (b.value ?? 1), 0);
    this.resetRunData();
    this.ensureParticleTextures();

    // Fixed background layer
    this.bgImage = this.add.image(0, 0, 'bg_jungle').setOrigin(0.5, 0.5).setScrollFactor(0).setDepth(-20);
    if (this.level.bgTint && this.level.bgTint !== 0xffffff) {
      this.bgImage.setTint(this.level.bgTint);
    }

    // Dynamic graphics layer for hanging vine ropes and hazard tracks
    this.vineGraphics = this.add.graphics().setDepth(4);

    // Platforms, walls, checkpoints, shrine, hazards, and bananas
    this.buildWorldVisuals();

    // Monkey sprite (512x512 cell, feet near bottom y=508 -> origin 0.5, 0.99)
    this.monkeySprite = this.add
      .sprite(this.monkey.x, this.monkey.y, 'monkey', 0)
      .setOrigin(0.5, 0.99)
      .setScale(0.255)
      .setDepth(20);

    // Particle emitters
    this.dustEmitter = this.add
      .particles(0, 0, 'px_dust', {
        speed: { min: 40, max: 170 },
        angle: { min: 0, max: 360 },
        scale: { start: 0.85, end: 0.1 },
        alpha: { start: 0.82, end: 0 },
        lifespan: { min: 240, max: 460 },
        gravityY: 160,
        emitting: false,
      })
      .setDepth(25);

    this.goldEmitter = this.add
      .particles(0, 0, 'px_gold', {
        speed: { min: 65, max: 260 },
        angle: { min: 0, max: 360 },
        scale: { start: 1.05, end: 0 },
        alpha: { start: 1, end: 0 },
        lifespan: { min: 380, max: 760 },
        gravityY: 120,
        emitting: false,
      })
      .setDepth(27);

    // Input setup
    this.setupInputs();

    // Camera setup
    this.camTargetX = this.monkey.x;
    this.camTargetY = this.monkey.y - 110;
    this.cameras.main.centerOn(this.camTargetX, this.camTargetY);

    // Responsive resize handler
    this.boundResize = (size: Phaser.Structs.Size) => this.handleResize(size.width, size.height);
    this.handleResize(this.scale.width, this.scale.height);
    this.scale.on('resize', this.boundResize);

    this.events.once('shutdown', () => {
      this.scale.off('resize', this.boundResize);
    });

    this.syncVisuals(0);
    this.emitHud(true);
    this.bus.emit('ready');
  }

  private ensureParticleTextures(): void {
    if (!this.textures.exists('px_dust')) {
      const g = this.make.graphics({ x: 0, y: 0 });
      g.fillStyle(0xf5e5c4, 1);
      g.fillCircle(8, 8, 8);
      g.generateTexture('px_dust', 16, 16);
      g.destroy();
    }
    if (!this.textures.exists('px_gold')) {
      const g = this.make.graphics({ x: 0, y: 0 });
      g.fillStyle(0xffe04a, 1);
      g.fillCircle(7, 7, 7);
      g.fillStyle(0xffffff, 0.85);
      g.fillCircle(5, 5, 2.5);
      g.generateTexture('px_gold', 14, 14);
      g.destroy();
    }
  }

  private clearWorldVisuals(): void {
    for (const obj of this.worldObjects) {
      if (obj && obj.scene) {
        obj.destroy();
      }
    }
    this.worldObjects = [];
    this.checkpointSprites.clear();
    this.bananaVisuals.clear();
    this.movingPlatformVisuals.clear();
    this.movingPlatformDefs.clear();
    this.hazardVisuals.clear();
    this.templeRewardBanana = null;
    this.vineGraphics?.clear();
  }

  private trackWorldObj<T extends Phaser.GameObjects.GameObject>(obj: T): T {
    this.worldObjects.push(obj);
    return obj;
  }

  private buildWorldVisuals(): void {
    this.clearWorldVisuals();

    // Update background tint subtly per level theme
    if (this.bgImage) {
      if (this.level.bgTint && this.level.bgTint !== 0xffffff) {
        this.bgImage.setTint(this.level.bgTint);
      } else {
        this.bgImage.clearTint();
      }
    }

    // Solid mossy stone platforms, narrow pillars, temple terraces & moving vines
    for (const p of this.level.platforms) {
      if (p.move) {
        // Moving vine or moving platform container
        const container = this.trackWorldObj(this.add.container(p.x, p.y).setDepth(7));
        const segCount = Math.max(1, Math.round(p.w / 95));
        const segW = p.w / segCount;
        for (let i = 0; i < segCount; i++) {
          const img = this.add
            .image(segW * i + segW / 2, p.h / 2 - 2, 'stone_mossy')
            .setDisplaySize(segW * 1.15, p.h * 1.35);
          if (p.style === 'vine') {
            img.setTint(0x7be06b);
          }
          container.add(img);
        }
        // Add lush leaf accents along vine platform
        if (p.style === 'vine') {
          const leafStrip = this.add.rectangle(p.w / 2, p.h - 2, p.w * 0.92, 6, 0x2f8a36, 0.9);
          container.add(leafStrip);
        }
        this.movingPlatformVisuals.set(p.id, container);
        this.movingPlatformDefs.set(p.id, p);
      } else if (p.isWall) {
        const tileH = Math.min(96, p.w * 1.15);
        const count = Math.max(1, Math.ceil(p.h / tileH));
        const segH = p.h / count;
        for (let i = 0; i < count; i++) {
          const img = this.trackWorldObj(
            this.add
              .image(p.x + p.w / 2, p.y + segH * i + segH / 2, 'stone_mossy')
              .setDisplaySize(p.w * 1.14, segH * 1.18)
              .setDepth(5),
          );
          if (i > 0) {
            img.setTint(0xd8c3a5);
          }
        }
      } else if (p.style === 'pillar') {
        // Tall or narrow ancient ruin pillar
        const tileH = Math.min(84, p.h);
        const rows = Math.max(1, Math.ceil(p.h / tileH));
        const segH = p.h / rows;
        for (let r = 0; r < rows; r++) {
          const img = this.trackWorldObj(
            this.add
              .image(p.x + p.w / 2, p.y + segH * r + segH / 2 - 2, 'stone_mossy')
              .setDisplaySize(p.w * 1.12, segH * 1.2)
              .setDepth(6),
          );
          if (r > 0) {
            img.setTint(0xcab596);
          } else {
            img.setTint(0xf2e2c4);
          }
        }
      } else {
        const segTarget = 160;
        const count = Math.max(1, Math.round(p.w / segTarget));
        const segW = p.w / count;
        for (let i = 0; i < count; i++) {
          const img = this.trackWorldObj(
            this.add
              .image(p.x + segW * i + segW / 2, p.y + p.h / 2 - 2, 'stone_mossy')
              .setDisplaySize(segW * 1.13, p.h * 1.2)
              .setDepth(6),
          );
          if (p.style === 'temple') {
            img.setTint(0xffe4a3);
          }
        }
      }
    }

    // Moving stone guardian hazards
    for (const h of this.level.hazards) {
      const container = this.trackWorldObj(this.add.container(h.x + h.w / 2, h.y + h.h / 2).setDepth(14));
      const aura = this.add.circle(0, 0, Math.max(h.w, h.h) * 0.68, 0xff4c29, 0.28);
      const sp = this.add
        .sprite(0, 0, 'stone_cracked', 1)
        .setDisplaySize(h.w * 1.25, h.h * 1.25)
        .setTint(0xff9e7d);
      const core = this.add.circle(0, 0, 7, 0xffdf59, 0.9);
      container.add([aura, sp, core]);
      this.hazardVisuals.set(h.id, container);
    }

    // Checkpoint braziers (512x512 cell, bottom-center anchored)
    for (const cp of this.level.checkpoints) {
      const sp = this.trackWorldObj(
        this.add
          .sprite(cp.x, cp.y + 4, 'checkpoint', 0)
          .setOrigin(0.5, 0.99)
          .setScale(0.36)
          .setDepth(9),
      );
      this.checkpointSprites.set(cp.id, sp);
    }

    // Ancient Jungle Temple architecture on Level 5 Summit!
    if (this.level.hasTemple) {
      const sx = this.level.shrine.x;
      const sy = this.level.shrine.y;
      // Back temple glow arch
      this.trackWorldObj(this.add.rectangle(sx, sy - 140, 390, 280, 0x3b2410, 0.55).setDepth(4));
      this.trackWorldObj(this.add.rectangle(sx, sy - 145, 340, 250, 0xffd447, 0.12).setDepth(4));
      // Left & Right carved temple pillars
      for (const offsetX of [-185, 185]) {
        for (let row = 0; row < 4; row++) {
          this.trackWorldObj(
            this.add
              .image(sx + offsetX, sy - 35 - row * 64, 'stone_mossy')
              .setDisplaySize(66, 74)
              .setTint(0xf5d491)
              .setDepth(7),
          );
        }
      }
      // Temple stone roof lintel
      for (let i = -2; i <= 2; i++) {
        this.trackWorldObj(
          this.add
            .image(sx + i * 86, sy - 285, 'stone_mossy')
            .setDisplaySize(102, 56)
            .setTint(0xffdf8e)
            .setDepth(8),
        );
      }
      // Radiant Golden Banana Reward floating above the temple shrine!
      const rewardAura = this.add.circle(0, 0, 44, 0xffe45e, 0.36);
      const rewardHalo = this.add.circle(0, 0, 28, 0xffffff, 0.35);
      const rewardBanana = this.add.image(0, 0, 'banana').setScale(0.28).setTint(0xfff5a8);
      this.templeRewardBanana = this.trackWorldObj(
        this.add.container(sx, sy - 205, [rewardAura, rewardHalo, rewardBanana]).setDepth(15),
      );
    }

    // Golden Banana Shrine at the summit
    this.shrineGlow = this.trackWorldObj(
      this.add.circle(this.level.shrine.x, this.level.shrine.y - 100, 96, 0xffdf59, 0.24).setDepth(8),
    );
    this.shrineSprite = this.trackWorldObj(
      this.add
        .image(this.level.shrine.x, this.level.shrine.y + 6, 'golden_shrine')
        .setOrigin(0.5, 0.985)
        .setScale(0.46)
        .setDepth(11),
    );

    // Collectible Bananas & Bonus Banana Bunches
    for (const b of this.level.bananas) {
      if (b.isBunch) {
        const glowColor = b.isHidden ? 0x80ffea : 0xffe259;
        const glow = this.add.circle(0, 0, b.isHidden ? 38 : 32, glowColor, 0.3);
        const leftB = this.add.image(-12, 3, 'banana').setScale(0.165).setAngle(-22);
        const rightB = this.add.image(12, 3, 'banana').setScale(0.165).setAngle(22);
        const centerB = this.add.image(0, -3, 'banana').setScale(0.185);
        const container = this.trackWorldObj(
          this.add.container(b.x, b.y, [glow, leftB, rightB, centerB]).setDepth(13),
        );
        this.bananaVisuals.set(b.id, container);
      } else {
        const sp = this.trackWorldObj(
          this.add.image(b.x, b.y, 'banana').setOrigin(0.5, 0.5).setScale(0.175).setDepth(12),
        );
        this.bananaVisuals.set(b.id, sp);
      }
    }
  }

  private setupInputs(): void {
    const kb = this.input.keyboard;
    if (kb) {
      this.keys = {
        a: kb.addKey(Phaser.Input.Keyboard.KeyCodes.A),
        d: kb.addKey(Phaser.Input.Keyboard.KeyCodes.D),
        w: kb.addKey(Phaser.Input.Keyboard.KeyCodes.W),
        r: kb.addKey(Phaser.Input.Keyboard.KeyCodes.R),
        space: kb.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE),
        left: kb.addKey(Phaser.Input.Keyboard.KeyCodes.LEFT),
        right: kb.addKey(Phaser.Input.Keyboard.KeyCodes.RIGHT),
        up: kb.addKey(Phaser.Input.Keyboard.KeyCodes.UP),
      };
    }

    // Unlock audio on any pointer tap on the canvas
    this.input.on('pointerdown', () => {
      if (this.screenMode === 'playing') {
        this.audio?.unlockAndStartBgm();
      }
    });
  }

  private handleResize(width: number, height: number): void {
    const cam = this.cameras?.main;
    if (!cam) return;

    const isPortrait = height > width;
    const desiredSpan = isPortrait ? 680 : 1060;
    const zoom = Phaser.Math.Clamp(width / desiredSpan, 0.52, 1.18);
    cam.setZoom(zoom);

    if (this.bgImage) {
      this.bgImage.setPosition(width / 2, height / 2);
      const scaleX = width / this.bgImage.width;
      const scaleY = height / this.bgImage.height;
      this.bgImage.setScale((Math.max(scaleX, scaleY) * 1.06) / zoom);
    }
  }

  private resetRunData(): void {
    this.elapsedSec = 0;
    this.simTime = 0;
    this.score = 0;
    this.activeCheckpointIdx = -1;
    this.collectedBananaIds.clear();
    this.collectedBananaCount = 0;
    this.litCheckpoints.clear();
    this.simAccum = 0;
    this.wallSlideDustTimer = 0;
    this.invulnTimer = 0;
    this.touchMoveX = 0;
    this.touchJumpQueued = false;
    this.touchJumpHeld = false;
    this.monkey = createInitialMonkeyState(this.level.spawn.x, this.level.spawn.y);
    this.colliders = buildColliders(this.level.platforms);
    this.hazards = buildHazards(this.level.hazards);
  }

  public loadLevel(levelId: number, autoPlay: boolean): void {
    this.currentLevelId = levelId;
    this.level = getLevelData(levelId);
    this.totalBananaCount = this.level.bananas.reduce((sum, b) => sum + (b.value ?? 1), 0);
    this.resetRunData();
    this.buildWorldVisuals();

    this.screenMode = autoPlay ? 'playing' : 'title';
    this.paused = false;
    this.camTargetX = this.monkey.x;
    this.camTargetY = this.monkey.y - 110;
    this.cameras.main.centerOn(this.camTargetX, this.camTargetY);
    this.syncVisuals(0);
    this.emitHud(true);
  }

  public setScreenMode(mode: ScreenMode): void {
    this.screenMode = mode;
    if (mode === 'playing') {
      this.paused = false;
    }
    this.emitHud(true);
  }

  public startGame(levelId?: number): void {
    this.audio?.unlockAndStartBgm();
    this.audio?.playClick();
    if (typeof levelId === 'number' && levelId !== this.currentLevelId) {
      this.loadLevel(levelId, true);
      return;
    }
    if (this.screenMode === 'victory') {
      this.restartGame();
      return;
    }
    this.screenMode = 'playing';
    this.paused = false;
    this.emitHud(true);
  }

  public restartGame(): void {
    this.audio?.unlockAndStartBgm();
    this.audio?.playClick();
    this.resetRunData();

    for (const cp of this.level.checkpoints) {
      const sp = this.checkpointSprites.get(cp.id);
      if (sp) sp.setFrame(0);
    }
    for (const b of this.level.bananas) {
      const vis = this.bananaVisuals.get(b.id);
      if (vis) vis.setVisible(true);
    }

    this.screenMode = 'playing';
    this.paused = false;
    this.camTargetX = this.monkey.x;
    this.camTargetY = this.monkey.y - 110;
    this.cameras.main.centerOn(this.camTargetX, this.camTargetY);
    this.syncVisuals(0);
    this.emitHud(true);
  }

  public respawnAtCheckpoint(silent = false): void {
    if (this.screenMode !== 'playing') return;
    if (!silent) {
      this.audio?.playClick();
    }
    if (this.activeCheckpointIdx >= 0) {
      const cp = this.level.checkpoints[this.activeCheckpointIdx];
      this.monkey.x = cp.x;
      this.monkey.y = cp.y;
    } else {
      this.monkey.x = this.level.spawn.x;
      this.monkey.y = this.level.spawn.y;
    }
    this.monkey.vx = 0;
    this.monkey.vy = 0;
    this.monkey.wallSliding = false;
    this.monkey.wallDir = 0;
    this.monkey.standingOnId = null;
    this.dustEmitter.explode(12, this.monkey.x, this.monkey.y - 16);
    if (!silent) {
      this.bus.emit('toast', this.activeCheckpointIdx >= 0 ? 'Returned to Checkpoint' : 'Returned to Start');
    }
  }

  public triggerTouchJumpDown(): void {
    if (this.screenMode !== 'playing') return;
    this.audio?.unlockAndStartBgm();
    this.touchJumpQueued = true;
    this.touchJumpHeld = true;
  }

  public triggerTouchJumpUp(): void {
    this.touchJumpHeld = false;
  }

  public setPaused(p: boolean): void {
    this.paused = p;
  }

  public getSnapshot(): HudSnapshot {
    const heightPx = Math.max(0, this.level.baseY - this.monkey.y);
    const totalPx = Math.max(1, this.level.baseY - this.level.summitY);
    const pct = Phaser.Math.Clamp((heightPx / totalPx) * 100, 0, 100);
    const meters = Math.round((pct / 100) * this.level.maxHeightMeters);
    return {
      screen: this.screenMode,
      levelId: this.level.id,
      levelName: this.level.name,
      heightMeters: meters,
      progressPct: pct,
      bananas: this.collectedBananaCount,
      totalBananas: this.totalBananaCount,
      elapsedSec: this.elapsedSec,
      score: this.score,
      checkpointIndex: this.activeCheckpointIdx,
      muted: this.audio ? this.audio.isMuted() : false,
    };
  }

  public getPlayerDebug(): {
    x: number;
    y: number;
    vx: number;
    vy: number;
    onGround: boolean;
    wallSliding: boolean;
    wallDir: number;
  } {
    return {
      x: Math.round(this.monkey.x),
      y: Math.round(this.monkey.y),
      vx: Math.round(this.monkey.vx),
      vy: Math.round(this.monkey.vy),
      onGround: this.monkey.onGround,
      wallSliding: this.monkey.wallSliding,
      wallDir: this.monkey.wallDir,
    };
  }

  public simStep(seconds: number): void {
    const steps = Math.max(1, Math.round(seconds / FIXED_DT));
    for (let i = 0; i < steps; i++) {
      this.stepSimulation(FIXED_DT);
    }
    this.syncVisuals(this.time.now);
    this.emitHud(true);
  }

  public update(time: number, delta: number): void {
    if (this.paused) return;

    const dt = Math.min(delta / 1000, 0.05);

    if (this.screenMode === 'playing') {
      if (this.keys && Phaser.Input.Keyboard.JustDown(this.keys.r)) {
        this.respawnAtCheckpoint();
      }
      this.simAccum += dt;
      while (this.simAccum >= FIXED_DT) {
        this.stepSimulation(FIXED_DT);
        this.simAccum -= FIXED_DT;
      }
    } else {
      // Gently animate moving vines/obstacles on title/level select backdrop too
      this.simTime += dt;
      updateMovingEntities(this.colliders, this.hazards, this.simTime);
    }

    this.syncVisuals(time);

    if (time - this.lastHudEmit > 90) {
      this.emitHud(false);
      this.lastHudEmit = time;
    }
  }

  private gatherInput(): InputState {
    let moveX = this.touchMoveX;
    let jumpPressed = this.touchJumpQueued;
    let jumpHeld = this.touchJumpHeld;

    this.touchJumpQueued = false;

    if (this.keys) {
      if (this.keys.a.isDown || this.keys.left.isDown) moveX -= 1;
      if (this.keys.d.isDown || this.keys.right.isDown) moveX += 1;

      if (
        Phaser.Input.Keyboard.JustDown(this.keys.w) ||
        Phaser.Input.Keyboard.JustDown(this.keys.up) ||
        Phaser.Input.Keyboard.JustDown(this.keys.space)
      ) {
        jumpPressed = true;
      }
      if (this.keys.w.isDown || this.keys.up.isDown || this.keys.space.isDown) {
        jumpHeld = true;
      }
    }

    // Hardware gamepad support
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    const pad = pads?.[0];
    if (pad) {
      if (Math.abs(pad.axes[0] ?? 0) > 0.2) moveX += pad.axes[0];
      if (pad.buttons[14]?.pressed) moveX -= 1;
      if (pad.buttons[15]?.pressed) moveX += 1;
      const gpJump = Boolean(pad.buttons[0]?.pressed || pad.buttons[1]?.pressed);
      if (gpJump && !this.prevGamepadJump) {
        jumpPressed = true;
      }
      if (gpJump) {
        jumpHeld = true;
      }
      this.prevGamepadJump = gpJump;
    }

    moveX = Phaser.Math.Clamp(moveX, -1, 1);

    return {
      moveX,
      jumpPressed,
      jumpHeld,
    };
  }

  private spawnPickupText(x: number, y: number, label: string, isBunch: boolean): void {
    const txt = this.add
      .text(x, y - 10, label, {
        fontFamily: 'Lilita One, system-ui, sans-serif',
        fontSize: isBunch ? '26px' : '20px',
        color: isBunch ? '#fff078' : '#ffd447',
        stroke: '#3d2108',
        strokeThickness: 5,
      })
      .setOrigin(0.5, 0.5)
      .setDepth(30);

    this.tweens.add({
      targets: txt,
      y: y - (isBunch ? 68 : 48),
      alpha: 0,
      scale: isBunch ? 1.25 : 1.05,
      duration: isBunch ? 720 : 540,
      ease: 'Cubic.easeOut',
      onComplete: () => txt.destroy(),
    });
  }

  private stepSimulation(dt: number): void {
    this.elapsedSec += dt;
    this.simTime += dt;
    if (this.invulnTimer > 0) {
      this.invulnTimer = Math.max(0, this.invulnTimer - dt);
    }

    updateMovingEntities(this.colliders, this.hazards, this.simTime);

    const input = this.gatherInput();
    const ev = stepPhysics(this.monkey, this.colliders, input, dt);

    // Jump & wall-jump juice
    if (ev.jumped) {
      this.audio?.playJump();
      this.dustEmitter.explode(7, this.monkey.x, this.monkey.y);
    }
    if (ev.wallJumped) {
      this.audio?.playWallJump();
      this.dustEmitter.explode(11, ev.wallJumpX, ev.wallJumpY);
      navigator.vibrate?.(12);
    }
    if (ev.landedHeavy) {
      this.audio?.playLand();
      this.dustEmitter.explode(9, this.monkey.x, this.monkey.y);
    }

    // Subtle wall-slide dust trail
    if (this.monkey.wallSliding) {
      this.wallSlideDustTimer -= dt;
      if (this.wallSlideDustTimer <= 0) {
        this.wallSlideDustTimer = 0.085;
        this.dustEmitter.explode(
          2,
          this.monkey.x + this.monkey.wallDir * MONKEY_HALF_W,
          this.monkey.y - 26,
        );
      }
    } else {
      this.wallSlideDustTimer = 0;
    }

    // Moving stone hazard collision check
    if (this.invulnTimer <= 0 && this.hazards.length > 0) {
      const hit = checkHazardCollision(this.monkey, this.hazards);
      if (hit) {
        this.invulnTimer = 1.1;
        this.audio?.playHazardHit();
        this.dustEmitter.explode(16, this.monkey.x, this.monkey.y - 24);
        navigator.vibrate?.(25);
        this.cameras.main.shake(160, 0.008);
        this.respawnAtCheckpoint(true);
        this.bus.emit('toast', 'Hit a stone trap! Respawned at checkpoint');
      }
    }

    // Checkpoints
    for (let i = 0; i < this.level.checkpoints.length; i++) {
      const cp = this.level.checkpoints[i];
      if (this.litCheckpoints.has(cp.id)) continue;
      const dx = this.monkey.x - cp.x;
      const dy = this.monkey.y - cp.y;
      if (Math.abs(dx) < 62 && Math.abs(dy) < 75) {
        this.litCheckpoints.add(cp.id);
        this.activeCheckpointIdx = Math.max(this.activeCheckpointIdx, i);
        this.score += 150;
        const sp = this.checkpointSprites.get(cp.id);
        if (sp) sp.setFrame(1);
        this.goldEmitter.explode(18, cp.x, cp.y - 60);
        this.audio?.playCheckpoint();
        this.bus.emit('toast', `Checkpoint: ${cp.label} (${cp.heightMeters}m)`);
        this.emitHud(true);
      }
    }

    // Collectible Bananas & Bonus Banana Bunches
    for (const b of this.level.bananas) {
      if (this.collectedBananaIds.has(b.id)) continue;
      const dx = this.monkey.x - b.x;
      const dy = this.monkey.y - 28 - b.y;
      const radius = b.isBunch ? 52 : 44;
      if (dx * dx + dy * dy < radius * radius) {
        const val = b.value ?? 1;
        this.collectedBananaIds.add(b.id);
        this.collectedBananaCount += val;
        this.score += b.isBunch ? (b.isHidden ? 500 : 350) : 100;
        const vis = this.bananaVisuals.get(b.id);
        if (vis) vis.setVisible(false);
        this.goldEmitter.explode(b.isBunch ? 24 : 14, b.x, b.y);
        const label = b.isHidden ? `SECRET +${val}!` : b.isBunch ? `+${val} BUNCH!` : `+${val}`;
        this.spawnPickupText(b.x, b.y, label, Boolean(b.isBunch));
        this.audio?.playBanana(Boolean(b.isBunch));
        navigator.vibrate?.(b.isBunch ? 18 : 10);
        this.emitHud(true);
      }
    }

    // Golden Banana Shrine Victory Check!
    const sdx = this.monkey.x - this.level.shrine.x;
    const sdy = this.monkey.y - this.level.shrine.y;
    if (Math.abs(sdx) < 95 && Math.abs(sdy) < 95) {
      this.screenMode = 'victory';
      this.score += 1000 + this.level.id * 250;
      this.monkey.vx = 0;
      this.monkey.vy = 0;
      this.goldEmitter.explode(55, this.level.shrine.x, this.level.shrine.y - 90);
      this.audio?.playVictory();
      this.emitHud(true);
      this.bus.emit('victory', {
        levelId: this.level.id,
        levelName: this.level.name,
        elapsedSec: this.elapsedSec,
        bananas: this.collectedBananaCount,
        totalBananas: this.totalBananaCount,
        score: this.score,
      });
    }
  }

  private syncVisuals(time: number): void {
    // Sync moving platforms/vines and draw hanging vine ropes + hazard rails
    this.vineGraphics.clear();

    for (const c of this.colliders) {
      if (!c.move) continue;
      const vis = this.movingPlatformVisuals.get(c.id);
      if (vis) {
        vis.setPosition(c.x, c.y);
      }
      const def = this.movingPlatformDefs.get(c.id);
      if (def?.style === 'vine') {
        const anchorY = def.vineAnchorY ?? c.baseY - 260;
        const leftRopeX = c.x + 22;
        const rightRopeX = c.x + c.w - 22;
        const anchorLeftX = c.baseX + 22;
        const anchorRightX = c.baseX + c.w - 22;

        // Draw braided jungle vines hanging from canopy above
        this.vineGraphics.lineStyle(5, 0x26632a, 0.92);
        this.vineGraphics.beginPath();
        this.vineGraphics.moveTo(anchorLeftX, anchorY);
        this.vineGraphics.lineTo(leftRopeX, c.y + 8);
        this.vineGraphics.moveTo(anchorRightX, anchorY);
        this.vineGraphics.lineTo(rightRopeX, c.y + 8);
        this.vineGraphics.strokePath();

        this.vineGraphics.lineStyle(2, 0x62d458, 0.85);
        this.vineGraphics.beginPath();
        this.vineGraphics.moveTo(anchorLeftX + 1, anchorY);
        this.vineGraphics.lineTo(leftRopeX + 1, c.y + 8);
        this.vineGraphics.moveTo(anchorRightX + 1, anchorY);
        this.vineGraphics.lineTo(rightRopeX + 1, c.y + 8);
        this.vineGraphics.strokePath();
      }
    }

    // Sync moving hazards and draw their stone patrol rails
    for (const h of this.hazards) {
      if (h.move) {
        this.vineGraphics.lineStyle(4, 0x5c2b1e, 0.55);
        this.vineGraphics.beginPath();
        if (h.move.axis === 'x') {
          const cy = h.baseY + h.h / 2;
          this.vineGraphics.moveTo(h.baseX - h.move.range + h.w / 2, cy);
          this.vineGraphics.lineTo(h.baseX + h.move.range + h.w / 2, cy);
        } else {
          const cx = h.baseX + h.w / 2;
          this.vineGraphics.moveTo(cx, h.baseY - h.move.range + h.h / 2);
          this.vineGraphics.lineTo(cx, h.baseY + h.move.range + h.h / 2);
        }
        this.vineGraphics.strokePath();
      }
      const vis = this.hazardVisuals.get(h.id);
      if (vis) {
        vis.setPosition(h.x + h.w / 2, h.y + h.h / 2);
        vis.setRotation(Math.sin(time * 0.006) * 0.14);
      }
    }

    // Monkey sprite position, squash/stretch, facing, and expressive pose frame
    const idleBob = this.screenMode === 'title' || this.screenMode === 'level_select' ? Math.sin(time * 0.004) * 3 : 0;
    this.monkeySprite.setPosition(this.monkey.x, this.monkey.y + idleBob);

    if (this.monkey.wallSliding && this.monkey.wallDir !== 0) {
      this.monkeySprite.setFlipX(this.monkey.wallDir < 0);
    } else {
      this.monkeySprite.setFlipX(this.monkey.facing < 0);
    }
    this.monkeySprite.setScale(0.255 * this.monkey.squashX, 0.255 * this.monkey.squashY);

    // Invulnerability blink after hazard hit
    if (this.invulnTimer > 0) {
      this.monkeySprite.setAlpha(Math.floor(this.invulnTimer * 16) % 2 === 0 ? 0.45 : 1);
    } else {
      this.monkeySprite.setAlpha(1);
    }

    let frame = 0;
    if (this.screenMode === 'victory') {
      frame = 3; // Joyful victory cheer
    } else if (this.monkey.wallSliding) {
      frame = 1; // Gripping / sliding on stone wall
    } else if (!this.monkey.onGround) {
      frame = 2; // Mid-air airborne leap
    } else if (Math.abs(this.monkey.vx) > 45) {
      frame = 1; // Running effort
    }
    this.monkeySprite.setFrame(frame);

    // Gentle floating bob on uncollected bananas & bunches
    for (const b of this.level.bananas) {
      const vis = this.bananaVisuals.get(b.id);
      if (vis && vis.visible) {
        vis.y = b.y + Math.sin(time * 0.0042 + b.x * 0.02) * (b.isBunch ? 6.5 : 5);
      }
    }
    if (this.shrineGlow) {
      this.shrineGlow.setScale(1 + Math.sin(time * 0.0035) * 0.08);
    }
    if (this.templeRewardBanana) {
      this.templeRewardBanana.y = this.level.shrine.y - 205 + Math.sin(time * 0.004) * 9;
      this.templeRewardBanana.setScale(1 + Math.sin(time * 0.005) * 0.06);
    }

    // Smooth camera follow (clamped inside world horizontal bounds)
    const isMenu = this.screenMode === 'title' || this.screenMode === 'level_select';
    const desiredX = isMenu
      ? 540
      : Phaser.Math.Clamp(this.monkey.x, 340, this.level.worldWidth - 340);
    const desiredY = isMenu ? -135 : this.monkey.y - 120;
    this.camTargetX += (desiredX - this.camTargetX) * 0.12;
    this.camTargetY += (desiredY - this.camTargetY) * 0.12;
    this.cameras.main.centerOn(this.camTargetX, this.camTargetY);
  }

  private emitHud(force: boolean): void {
    const snap = this.getSnapshot();
    this.bus.emit('hud', snap);
    if (force) {
      this.lastHudEmit = this.time.now;
    }
  }
}
