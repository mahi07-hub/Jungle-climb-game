import type { HazardDef, MovingSpec, PlatformDef } from './types';

export interface ColliderRect {
  id: string;
  baseX: number;
  baseY: number;
  x: number;
  y: number;
  dx: number;
  dy: number;
  w: number;
  h: number;
  isWall?: boolean;
  move?: MovingSpec;
}

export interface HazardRect {
  id: string;
  baseX: number;
  baseY: number;
  x: number;
  y: number;
  w: number;
  h: number;
  move?: MovingSpec;
}

export interface InputState {
  moveX: number; // -1..1
  jumpPressed: boolean; // edge-triggered press
  jumpHeld: boolean; // held for full jump height
}

export interface PhysicsEvents {
  jumped: boolean;
  wallJumped: boolean;
  wallJumpX: number;
  wallJumpY: number;
  wallJumpDir: number;
  landedHeavy: boolean;
}

export interface MonkeyPhysicsState {
  x: number; // bottom-center x
  y: number; // bottom-center y (feet)
  vx: number;
  vy: number;
  facing: number; // 1 right, -1 left
  onGround: boolean;
  standingOnId: string | null;
  coyoteTimer: number;
  jumpBufferTimer: number;
  wallDir: number; // -1 touching wall on left, 1 on right, 0 none
  wallSliding: boolean;
  wallCoyoteTimer: number;
  lastWallDir: number;
  wallJumpLockTimer: number;
  squashX: number;
  squashY: number;
}

export const MONKEY_HALF_W = 18;
export const MONKEY_HEIGHT = 56;

const GRAVITY = 1380;
const FALL_GRAVITY_MULT = 1.24;
const JUMP_CUT_MULT = 0.52;
const MAX_FALL_SPEED = 940;
const WALL_SLIDE_SPEED = 145;
const MAX_RUN_SPEED = 345;
const GROUND_ACCEL = 2500;
const GROUND_FRICTION = 2150;
const AIR_ACCEL = 1850;
const AIR_DRAG = 320;
const JUMP_VEL = -715;
const WALL_JUMP_VX = 345;
const WALL_JUMP_VY = -690;
const COYOTE_TIME = 0.12;
const JUMP_BUFFER_TIME = 0.14;
const WALL_COYOTE_TIME = 0.13;
const WALL_JUMP_LOCK_TIME = 0.11;

export function createInitialMonkeyState(x: number, y: number): MonkeyPhysicsState {
  return {
    x,
    y,
    vx: 0,
    vy: 0,
    facing: 1,
    onGround: false,
    standingOnId: null,
    coyoteTimer: 0,
    jumpBufferTimer: 0,
    wallDir: 0,
    wallSliding: false,
    wallCoyoteTimer: 0,
    lastWallDir: 0,
    wallJumpLockTimer: 0,
    squashX: 1,
    squashY: 1,
  };
}

export function buildColliders(platforms: PlatformDef[]): ColliderRect[] {
  return platforms.map((p) => ({
    id: p.id,
    baseX: p.x,
    baseY: p.y,
    x: p.x,
    y: p.y,
    dx: 0,
    dy: 0,
    w: p.w,
    h: p.h,
    isWall: p.isWall,
    move: p.move,
  }));
}

export function buildHazards(hazards: HazardDef[]): HazardRect[] {
  return hazards.map((h) => ({
    id: h.id,
    baseX: h.x,
    baseY: h.y,
    x: h.x,
    y: h.y,
    w: h.w,
    h: h.h,
    move: h.move,
  }));
}

export function updateMovingEntities(
  colliders: ColliderRect[],
  hazards: HazardRect[],
  simTime: number,
): void {
  for (const r of colliders) {
    if (!r.move) {
      r.dx = 0;
      r.dy = 0;
      continue;
    }
    const offset = Math.sin(simTime * r.move.speed + (r.move.phase ?? 0)) * r.move.range;
    const nextX = r.move.axis === 'x' ? r.baseX + offset : r.baseX;
    const nextY = r.move.axis === 'y' ? r.baseY + offset : r.baseY;
    r.dx = nextX - r.x;
    r.dy = nextY - r.y;
    r.x = nextX;
    r.y = nextY;
  }

  for (const h of hazards) {
    if (!h.move) continue;
    const offset = Math.sin(simTime * h.move.speed + (h.move.phase ?? 0)) * h.move.range;
    h.x = h.move.axis === 'x' ? h.baseX + offset : h.baseX;
    h.y = h.move.axis === 'y' ? h.baseY + offset : h.baseY;
  }
}

export function checkHazardCollision(s: MonkeyPhysicsState, hazards: HazardRect[]): HazardRect | null {
  // Slightly forgiving inner hitbox so near-misses feel fair
  const mLeft = s.x - MONKEY_HALF_W + 5;
  const mRight = s.x + MONKEY_HALF_W - 5;
  const mTop = s.y - MONKEY_HEIGHT + 8;
  const mBottom = s.y - 5;

  for (const h of hazards) {
    const pad = 6;
    if (
      mRight > h.x + pad &&
      mLeft < h.x + h.w - pad &&
      mBottom > h.y + pad &&
      mTop < h.y + h.h - pad
    ) {
      return h;
    }
  }
  return null;
}

function detectWallContact(s: MonkeyPhysicsState, colliders: ColliderRect[]): number {
  const probe = 4;
  const mTop = s.y - MONKEY_HEIGHT + 8;
  const mBottom = s.y - 8;

  for (const r of colliders) {
    // Allow wall-sliding on walls and sturdy stone ledges (skip thin moving vines)
    if (r.h < 40) continue;
    if (mBottom <= r.y || mTop >= r.y + r.h) continue;

    // Wall on right side of monkey
    const rightEdge = s.x + MONKEY_HALF_W;
    if (rightEdge >= r.x - probe && rightEdge <= r.x + 6) {
      return 1;
    }
    // Wall on left side of monkey
    const leftEdge = s.x - MONKEY_HALF_W;
    if (leftEdge <= r.x + r.w + probe && leftEdge >= r.x + r.w - 6) {
      return -1;
    }
  }
  return 0;
}

export function stepPhysics(
  s: MonkeyPhysicsState,
  colliders: ColliderRect[],
  input: InputState,
  dt: number,
): PhysicsEvents {
  const events: PhysicsEvents = {
    jumped: false,
    wallJumped: false,
    wallJumpX: 0,
    wallJumpY: 0,
    wallJumpDir: 0,
    landedHeavy: false,
  };

  // Carry monkey with the moving platform it is standing on
  if (s.onGround && s.standingOnId) {
    const plat = colliders.find((c) => c.id === s.standingOnId);
    if (plat && (plat.dx !== 0 || plat.dy !== 0)) {
      s.x += plat.dx;
      s.y += plat.dy;
    }
  }

  // Timers
  s.wallJumpLockTimer = Math.max(0, s.wallJumpLockTimer - dt);
  if (input.jumpPressed) {
    s.jumpBufferTimer = JUMP_BUFFER_TIME;
  } else {
    s.jumpBufferTimer = Math.max(0, s.jumpBufferTimer - dt);
  }

  // Smooth squash & stretch recovery
  s.squashX += (1 - s.squashX) * Math.min(1, dt * 14);
  s.squashY += (1 - s.squashY) * Math.min(1, dt * 14);

  // Horizontal movement (briefly dampened right after wall-jump kick-off)
  const controlFactor = s.wallJumpLockTimer > 0 ? 0.25 : 1;
  if (Math.abs(input.moveX) > 0.05) {
    const accel = (s.onGround ? GROUND_ACCEL : AIR_ACCEL) * controlFactor;
    const targetVx = input.moveX * MAX_RUN_SPEED;
    if (s.vx < targetVx) {
      s.vx = Math.min(targetVx, s.vx + accel * dt);
    } else if (s.vx > targetVx) {
      s.vx = Math.max(targetVx, s.vx - accel * dt);
    }
    if (s.wallJumpLockTimer <= 0) {
      s.facing = input.moveX > 0 ? 1 : -1;
    }
  } else if (s.wallJumpLockTimer <= 0) {
    const drag = s.onGround ? GROUND_FRICTION : AIR_DRAG;
    if (Math.abs(s.vx) <= drag * dt) {
      s.vx = 0;
    } else {
      s.vx -= Math.sign(s.vx) * drag * dt;
    }
  }

  // Coyote time
  if (s.onGround) {
    s.coyoteTimer = COYOTE_TIME;
  } else {
    s.coyoteTimer = Math.max(0, s.coyoteTimer - dt);
  }

  // Wall coyote time
  if (!s.onGround && s.wallDir !== 0) {
    s.wallCoyoteTimer = WALL_COYOTE_TIME;
    s.lastWallDir = s.wallDir;
  } else {
    s.wallCoyoteTimer = Math.max(0, s.wallCoyoteTimer - dt);
  }

  // Ground Jump or Wall Jump (with jump buffering & coyote time)
  if (s.jumpBufferTimer > 0) {
    if (s.coyoteTimer > 0) {
      s.vy = JUMP_VEL;
      s.onGround = false;
      s.standingOnId = null;
      s.coyoteTimer = 0;
      s.jumpBufferTimer = 0;
      s.squashX = 0.8;
      s.squashY = 1.24;
      events.jumped = true;
    } else if (s.wallCoyoteTimer > 0 && s.lastWallDir !== 0) {
      const kickDir = -s.lastWallDir;
      s.vx = kickDir * WALL_JUMP_VX;
      s.vy = WALL_JUMP_VY;
      s.facing = kickDir;
      s.wallSliding = false;
      s.wallCoyoteTimer = 0;
      s.jumpBufferTimer = 0;
      s.wallJumpLockTimer = WALL_JUMP_LOCK_TIME;
      s.squashX = 0.78;
      s.squashY = 1.25;
      events.wallJumped = true;
      events.wallJumpX = s.x + s.lastWallDir * MONKEY_HALF_W;
      events.wallJumpY = s.y - MONKEY_HEIGHT * 0.5;
      events.wallJumpDir = kickDir;
    }
  }

  // Variable jump height: gently cut upward velocity if jump button is released early
  if (!input.jumpHeld && s.vy < -220) {
    s.vy *= Math.pow(JUMP_CUT_MULT, dt * 16);
  }

  // Gravity (slightly snappier when falling, slowed when wall-sliding)
  const gravMult = s.vy > 0 ? FALL_GRAVITY_MULT : 1;
  s.vy = Math.min(MAX_FALL_SPEED, s.vy + GRAVITY * gravMult * dt);

  if (s.wallSliding && s.vy > WALL_SLIDE_SPEED) {
    s.vy = WALL_SLIDE_SPEED;
  }

  // Integrate Monkey X & resolve collisions
  s.x += s.vx * dt;
  for (const r of colliders) {
    const mLeft = s.x - MONKEY_HALF_W;
    const mRight = s.x + MONKEY_HALF_W;
    const mTop = s.y - MONKEY_HEIGHT;
    const mBottom = s.y;
    if (mRight > r.x && mLeft < r.x + r.w && mBottom > r.y + 4 && mTop < r.y + r.h - 4) {
      if (s.vx > 0) {
        s.x = r.x - MONKEY_HALF_W;
        s.vx = 0;
      } else if (s.vx < 0) {
        s.x = r.x + r.w + MONKEY_HALF_W;
        s.vx = 0;
      }
    }
  }

  // Integrate Monkey Y & resolve collisions
  const prevVy = s.vy;
  const wasOnGround = s.onGround;
  s.onGround = false;
  s.standingOnId = null;
  s.y += s.vy * dt;

  for (const r of colliders) {
    const mLeft = s.x - MONKEY_HALF_W + 2;
    const mRight = s.x + MONKEY_HALF_W - 2;
    const mTop = s.y - MONKEY_HEIGHT;
    const mBottom = s.y;
    if (mRight > r.x && mLeft < r.x + r.w && mBottom > r.y && mTop < r.y + r.h) {
      if (s.vy >= 0) {
        s.y = r.y;
        s.vy = 0;
        s.onGround = true;
        s.standingOnId = r.id;
        if (!wasOnGround && prevVy > 440) {
          s.squashX = 1.26;
          s.squashY = 0.76;
          events.landedHeavy = true;
        }
      } else {
        s.y = r.y + r.h + MONKEY_HEIGHT;
        s.vy = 0;
      }
    }
  }

  // Update wall contact & wall-sliding state
  if (s.onGround) {
    s.wallDir = 0;
    s.wallSliding = false;
  } else {
    s.wallDir = detectWallContact(s, colliders);
    const pressingIntoWall = s.wallDir !== 0 && input.moveX * s.wallDir > 0.1;
    const gentleContactSlide = s.wallDir !== 0 && s.vy > 30 && Math.abs(input.moveX) < 0.1;
    s.wallSliding = (pressingIntoWall || gentleContactSlide) && s.vy > 0;
    if (s.wallSliding && s.vy > WALL_SLIDE_SPEED) {
      s.vy = WALL_SLIDE_SPEED;
    }
  }

  return events;
}
