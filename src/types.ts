export type ScreenMode = 'title' | 'level_select' | 'playing' | 'victory';

export type PlatformStyle = 'stone' | 'vine' | 'pillar' | 'temple';

export interface MovingSpec {
  axis: 'x' | 'y';
  range: number; // max offset in px (+/- range)
  speed: number; // angular frequency in rad/s
  phase?: number; // initial phase in rad
}

export interface PlatformDef {
  id: string;
  x: number; // base left edge in world px
  y: number; // base top edge in world px (0 = base floor, negative = up)
  w: number;
  h: number;
  isWall?: boolean;
  style?: PlatformStyle;
  move?: MovingSpec;
  vineAnchorY?: number; // optional ceiling Y for hanging vine visual
}

export interface HazardDef {
  id: string;
  x: number; // base left edge in world px
  y: number; // base top edge in world px
  w: number;
  h: number;
  move?: MovingSpec;
}

export interface CheckpointDef {
  id: string;
  x: number; // center x
  y: number; // bottom y (sits on platform top)
  label: string;
  heightMeters: number;
}

export interface BananaDef {
  id: string;
  x: number;
  y: number;
  value?: number; // 1 for single banana, 3 for bonus bunch
  isBunch?: boolean;
  isHidden?: boolean;
}

export interface LevelMeta {
  id: number;
  name: string;
  subtitle: string;
  maxHeightMeters: number;
  totalBananas: number;
}

export interface LevelData {
  id: number;
  name: string;
  subtitle: string;
  worldWidth: number;
  baseY: number;
  summitY: number;
  maxHeightMeters: number;
  bgTint?: number;
  hasTemple?: boolean;
  spawn: { x: number; y: number };
  shrine: { x: number; y: number };
  platforms: PlatformDef[];
  hazards: HazardDef[];
  checkpoints: CheckpointDef[];
  bananas: BananaDef[];
}

export interface LevelRecord {
  completed: boolean;
  bestBananas: number;
  bestScore: number;
  bestTimeSec: number | null;
}

export interface SaveData {
  bestTimeSec: number | null;
  bestHeightMeters: number;
  bestScore: number;
  unlockedLevel: number; // 1..5
  completedLevels: number[];
  lastPlayedLevel: number;
  levelRecords: Record<number, LevelRecord>;
}

export interface HudSnapshot {
  screen: ScreenMode;
  levelId: number;
  levelName: string;
  heightMeters: number;
  progressPct: number;
  bananas: number;
  totalBananas: number;
  elapsedSec: number;
  score: number;
  checkpointIndex: number;
  muted: boolean;
}

export interface GameHandle {
  state: {
    screen: ScreenMode | 'gameover';
    currentLevel: number;
    levelName: string;
    unlockedLevel: number;
    completedLevels: number[];
    score: number;
    lives: number;
    heightMeters: number;
    bananas: number;
    totalBananas: number;
    player: {
      x: number;
      y: number;
      vx: number;
      vy: number;
      onGround: boolean;
      wallSliding: boolean;
      wallDir: number;
    };
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  start(): void;
  restart(): void;
  respawnAtCheckpoint(): void;
  selectLevel(levelId: number): boolean;
  openLevelSelect(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
