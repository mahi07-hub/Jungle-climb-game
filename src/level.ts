import type { LevelData, LevelMeta } from './types';

/**
 * 5-Level Progression for Jungle Climb.
 *
 * Physics reference:
 * - Monkey max jump height: ~185 px (JUMP_VEL = -715, GRAVITY = 1380)
 * - Monkey horizontal reach at dy=130 px: ~265 px (MAX_RUN_SPEED = 345)
 * - Monkey horizontal reach at dy=145 px: ~245 px
 * - Monkey hitbox: width 36 px, height 56 px
 * - Playable world interior: x = 36 .. 1164
 *
 * Every consecutive jump across all 5 levels stays strictly within
 * comfortable reachability (dy <= 148 px, static gap <= 165 px, or
 * bridged by moving vines/platforms).
 */

function createLevel1(): LevelData {
  // LEVEL 1: Jungle Beginning – Easy platforms and simple jumps (50m, y = 0 -> -1600)
  return {
    id: 1,
    name: 'Jungle Beginning',
    subtitle: 'Easy mossy platforms and gentle jumps to learn the climb.',
    worldWidth: 1200,
    baseY: 0,
    summitY: -1600,
    maxHeightMeters: 50,
    bgTint: 0xffffff,
    spawn: { x: 180, y: 0 },
    shrine: { x: 600, y: -1600 },
    platforms: [
      { id: 'l1_wl', x: -60, y: -2000, w: 96, h: 2150, isWall: true },
      { id: 'l1_wr', x: 1164, y: -2000, w: 96, h: 2150, isWall: true },
      { id: 'l1_floor', x: 36, y: 0, w: 1128, h: 120 },

      // Sweep 1 (Left -> Right, easy 120px rise, 60px gaps)
      { id: 'l1_p1', x: 340, y: -120, w: 255, h: 52 },
      { id: 'l1_p2', x: 655, y: -240, w: 250, h: 52 },
      { id: 'l1_p3', x: 925, y: -365, w: 230, h: 54 },

      // Sweep 2 (Right -> Left)
      { id: 'l1_p4', x: 635, y: -490, w: 245, h: 52 },
      { id: 'l1_p5', x: 345, y: -615, w: 245, h: 52 },

      // Checkpoint 1 terrace (25m)
      { id: 'l1_cp1', x: 50, y: -740, w: 265, h: 60 },

      // Sweep 3 (Left -> Right)
      { id: 'l1_p6', x: 365, y: -865, w: 240, h: 52 },
      { id: 'l1_p7', x: 660, y: -990, w: 240, h: 52 },
      { id: 'l1_p8', x: 925, y: -1115, w: 230, h: 54 },

      // Sweep 4 (Right -> Left)
      { id: 'l1_p9', x: 635, y: -1240, w: 240, h: 52 },
      { id: 'l1_p10', x: 345, y: -1365, w: 240, h: 52 },
      { id: 'l1_p11', x: 60, y: -1485, w: 245, h: 54 },

      // Level 1 Summit Shrine Terrace
      { id: 'l1_summit', x: 350, y: -1600, w: 500, h: 64 },
    ],
    hazards: [],
    checkpoints: [
      { id: 'l1_chk1', x: 155, y: -740, label: 'Mossy Clearing', heightMeters: 23 },
    ],
    // 14 singles + 2 bunches = 20 bananas
    bananas: [
      { id: 'l1_b1', x: 300, y: -75, value: 1 },
      { id: 'l1_b2', x: 465, y: -180, value: 1 },
      { id: 'l1_b3', x: 625, y: -275, value: 1 },
      { id: 'l1_b4', x: 780, y: -300, value: 1 },
      { id: 'l1_b5', x: 1045, y: -430, value: 3, isBunch: true },
      { id: 'l1_b6', x: 755, y: -550, value: 1 },
      { id: 'l1_b7', x: 465, y: -675, value: 1 },
      { id: 'l1_b8', x: 250, y: -800, value: 1 },
      { id: 'l1_b9', x: 485, y: -925, value: 1 },
      { id: 'l1_b10', x: 780, y: -1050, value: 1 },
      { id: 'l1_b11', x: 1045, y: -1180, value: 3, isBunch: true },
      { id: 'l1_b12', x: 755, y: -1300, value: 1 },
      { id: 'l1_b13', x: 465, y: -1425, value: 1 },
      { id: 'l1_b14', x: 180, y: -1545, value: 1 },
      { id: 'l1_b15', x: 455, y: -1660, value: 1 },
      { id: 'l1_b16', x: 745, y: -1660, value: 1 },
    ],
  };
}

function createLevel2(): LevelData {
  // LEVEL 2: Vine Adventure – Higher platforms, moving vines, slightly harder jumps (70m, y = 0 -> -2240)
  return {
    id: 2,
    name: 'Vine Adventure',
    subtitle: 'Ride swaying jungle vines across higher canopy terraces.',
    worldWidth: 1200,
    baseY: 0,
    summitY: -2240,
    maxHeightMeters: 70,
    bgTint: 0xe6ffe8,
    spawn: { x: 165, y: 0 },
    shrine: { x: 600, y: -2240 },
    platforms: [
      { id: 'l2_wl', x: -60, y: -2650, w: 96, h: 2800, isWall: true },
      { id: 'l2_wr', x: 1164, y: -2650, w: 96, h: 2800, isWall: true },
      { id: 'l2_floor', x: 36, y: 0, w: 1128, h: 120 },

      // Zone 1: Canopy Start + First Moving Vine (Left -> Right)
      { id: 'l2_p1', x: 320, y: -130, w: 200, h: 50 },
      {
        id: 'l2_v1',
        x: 640,
        y: -260,
        w: 170,
        h: 34,
        style: 'vine',
        move: { axis: 'x', range: 95, speed: 1.55, phase: 0 },
        vineAnchorY: -540,
      },
      { id: 'l2_p2', x: 940, y: -390, w: 215, h: 54 },

      // Zone 1 Sweep Back (Right -> Left) with vertical lifting vine
      {
        id: 'l2_v2',
        x: 640,
        y: -535,
        w: 165,
        h: 34,
        style: 'vine',
        move: { axis: 'y', range: 60, speed: 1.65, phase: 0.5 },
        vineAnchorY: -830,
      },
      { id: 'l2_p3', x: 350, y: -640, w: 200, h: 50 },

      // Checkpoint 1 (24m)
      { id: 'l2_cp1', x: 50, y: -770, w: 235, h: 58 },

      // Zone 2: Twin Swaying Vines (Left -> Right)
      {
        id: 'l2_v3',
        x: 390,
        y: -900,
        w: 165,
        h: 34,
        style: 'vine',
        move: { axis: 'x', range: 85, speed: 1.75, phase: 0.2 },
        vineAnchorY: -1190,
      },
      {
        id: 'l2_v4',
        x: 685,
        y: -1035,
        w: 165,
        h: 34,
        style: 'vine',
        move: { axis: 'x', range: 85, speed: 1.75, phase: 3.14 },
        vineAnchorY: -1330,
      },
      { id: 'l2_p4', x: 945, y: -1165, w: 210, h: 54 },

      // Zone 2 Return (Right -> Left)
      { id: 'l2_p5', x: 655, y: -1295, w: 190, h: 50 },
      {
        id: 'l2_v5',
        x: 375,
        y: -1430,
        w: 160,
        h: 34,
        style: 'vine',
        move: { axis: 'y', range: 65, speed: 1.8, phase: 1.2 },
        vineAnchorY: -1720,
      },

      // Checkpoint 2 (48m)
      { id: 'l2_cp2', x: 50, y: -1540, w: 235, h: 58 },

      // Zone 3: High Vine Gauntlet -> Summit
      { id: 'l2_p6', x: 350, y: -1670, w: 190, h: 50 },
      {
        id: 'l2_v6',
        x: 655,
        y: -1800,
        w: 160,
        h: 34,
        style: 'vine',
        move: { axis: 'x', range: 105, speed: 1.9, phase: 0 },
        vineAnchorY: -2080,
      },
      { id: 'l2_p7', x: 945, y: -1930, w: 210, h: 54 },
      {
        id: 'l2_v7',
        x: 675,
        y: -2065,
        w: 160,
        h: 34,
        style: 'vine',
        move: { axis: 'x', range: 95, speed: 1.85, phase: 1.6 },
        vineAnchorY: -2320,
      },
      { id: 'l2_p8', x: 345, y: -2125, w: 185, h: 50 },

      // Level 2 Summit Terrace
      { id: 'l2_summit', x: 460, y: -2240, w: 430, h: 64 },
    ],
    hazards: [],
    checkpoints: [
      { id: 'l2_chk1', x: 145, y: -770, label: 'Vine Canopy', heightMeters: 24 },
      { id: 'l2_chk2', x: 145, y: -1540, label: 'Hanging Gardens', heightMeters: 48 },
    ],
    // 16 singles + 4 bunches = 28 bananas
    bananas: [
      { id: 'l2_b1', x: 420, y: -190, value: 1 },
      { id: 'l2_b2', x: 640, y: -320, value: 1 },
      { id: 'l2_b3', x: 785, y: -320, value: 1 },
      { id: 'l2_b4', x: 1050, y: -455, value: 3, isBunch: true },
      { id: 'l2_b5', x: 720, y: -610, value: 1 },
      { id: 'l2_b6', x: 450, y: -700, value: 1 },
      { id: 'l2_b7', x: 240, y: -830, value: 1 },

      { id: 'l2_b8', x: 470, y: -960, value: 1 },
      { id: 'l2_b9', x: 765, y: -1095, value: 1 },
      { id: 'l2_b10', x: 1050, y: -1230, value: 3, isBunch: true },
      { id: 'l2_b11', x: 750, y: -1355, value: 1 },
      { id: 'l2_b12', x: 455, y: -1510, value: 1 },
      { id: 'l2_b13', x: 235, y: -1600, value: 1 },

      { id: 'l2_b14', x: 445, y: -1730, value: 1 },
      { id: 'l2_b15', x: 735, y: -1865, value: 3, isBunch: true },
      { id: 'l2_b16', x: 1050, y: -1990, value: 1 },
      { id: 'l2_b17', x: 755, y: -2125, value: 1 },
      { id: 'l2_b18', x: 435, y: -2185, value: 1 },
      { id: 'l2_b19', x: 525, y: -2300, value: 1 },
      { id: 'l2_b20', x: 765, y: -2305, value: 3, isBunch: true },
    ],
  };
}

function createLevel3(): LevelData {
  // LEVEL 3: Ancient Ruins – Narrow pillars, bigger gaps, and hidden bananas (85m, y = 0 -> -2720)
  return {
    id: 3,
    name: 'Ancient Ruins',
    subtitle: 'Leap across narrow stone pillars and uncover hidden banana alcoves.',
    worldWidth: 1200,
    baseY: 0,
    summitY: -2720,
    maxHeightMeters: 85,
    bgTint: 0xffeccf,
    spawn: { x: 145, y: 0 },
    shrine: { x: 600, y: -2720 },
    platforms: [
      { id: 'l3_wl', x: -60, y: -3150, w: 96, h: 3300, isWall: true },
      { id: 'l3_wr', x: 1164, y: -3150, w: 96, h: 3300, isWall: true },
      { id: 'l3_floor', x: 36, y: 0, w: 1128, h: 120 },

      // Zone 1: Narrow Ruin Pillars (bigger gaps 115..145px, narrow 125..145px tops)
      { id: 'l3_p1', x: 280, y: -135, w: 145, h: 135, style: 'pillar' },
      { id: 'l3_p2', x: 550, y: -270, w: 135, h: 270, style: 'pillar' },
      { id: 'l3_p3', x: 810, y: -405, w: 135, h: 150, style: 'pillar' },
      { id: 'l3_p4', x: 1020, y: -540, w: 140, h: 56 },

      // Hidden Alcove 1 (tucked high right against wall_right, wall-jumpable!)
      { id: 'l3_sec1', x: 1040, y: -790, w: 120, h: 42 },

      // Sweep Back (Right -> Left)
      { id: 'l3_p5', x: 760, y: -675, w: 135, h: 52, style: 'pillar' },
      { id: 'l3_p6', x: 485, y: -810, w: 130, h: 52, style: 'pillar' },

      // Checkpoint 1 (29m)
      { id: 'l3_cp1', x: 50, y: -935, w: 220, h: 58 },
      // Stepping stone to CP1
      { id: 'l3_p6b', x: 315, y: -935, w: 105, h: 48, style: 'pillar' },

      // Zone 2: Broken Aqueduct Pillars (Left -> Right)
      { id: 'l3_p7', x: 390, y: -1075, w: 130, h: 52, style: 'pillar' },
      { id: 'l3_p8', x: 645, y: -1215, w: 125, h: 52, style: 'pillar' },
      { id: 'l3_p9', x: 905, y: -1350, w: 130, h: 52, style: 'pillar' },
      // Wall-jump column on right side
      { id: 'l3_p10', x: 1015, y: -1490, w: 145, h: 56 },

      // Sweep Back (Right -> Left)
      { id: 'l3_p11', x: 745, y: -1625, w: 125, h: 52, style: 'pillar' },
      { id: 'l3_p12', x: 475, y: -1760, w: 125, h: 52, style: 'pillar' },
      // Hidden Alcove 2 (tucked far left above CP2)
      { id: 'l3_sec2', x: 42, y: -2115, w: 125, h: 42 },

      // Checkpoint 2 (59m)
      { id: 'l3_cp2', x: 50, y: -1890, w: 225, h: 58 },
      { id: 'l3_p12b', x: 310, y: -1890, w: 105, h: 48, style: 'pillar' },

      // Zone 3: Ruined Spire Steps -> Summit
      { id: 'l3_p13', x: 395, y: -2030, w: 125, h: 52, style: 'pillar' },
      { id: 'l3_p14', x: 650, y: -2170, w: 125, h: 52, style: 'pillar' },
      { id: 'l3_p15', x: 910, y: -2305, w: 135, h: 52, style: 'pillar' },
      { id: 'l3_p16', x: 655, y: -2445, w: 130, h: 52, style: 'pillar' },
      { id: 'l3_p17', x: 380, y: -2585, w: 135, h: 52, style: 'pillar' },
      // Hidden Alcove 3 (far right near top)
      { id: 'l3_sec3', x: 1030, y: -2565, w: 128, h: 42 },

      // Level 3 Summit Terrace
      { id: 'l3_summit', x: 430, y: -2720, w: 410, h: 64 },
    ],
    hazards: [],
    checkpoints: [
      { id: 'l3_chk1', x: 145, y: -935, label: 'Pillar Courtyard', heightMeters: 29 },
      { id: 'l3_chk2', x: 145, y: -1890, label: 'Sunken Vaults', heightMeters: 59 },
    ],
    // 18 singles + 6 bunches (3 hidden!) = 36 bananas
    bananas: [
      { id: 'l3_b1', x: 352, y: -195, value: 1 },
      { id: 'l3_b2', x: 618, y: -330, value: 1 },
      { id: 'l3_b3', x: 878, y: -465, value: 1 },
      { id: 'l3_b4', x: 1090, y: -600, value: 1 },
      // Hidden Banana Bunch 1!
      { id: 'l3_h1', x: 1100, y: -855, value: 3, isBunch: true, isHidden: true },

      { id: 'l3_b5', x: 828, y: -735, value: 1 },
      { id: 'l3_b6', x: 550, y: -870, value: 1 },
      { id: 'l3_b7', x: 368, y: -995, value: 1 },
      { id: 'l3_b8', x: 455, y: -1135, value: 1 },
      { id: 'l3_b9', x: 708, y: -1275, value: 1 },
      { id: 'l3_b10', x: 970, y: -1410, value: 3, isBunch: true },
      { id: 'l3_b11', x: 1085, y: -1550, value: 1 },
      { id: 'l3_b12', x: 808, y: -1685, value: 1 },
      { id: 'l3_b13', x: 538, y: -1820, value: 1 },
      { id: 'l3_b14', x: 362, y: -1950, value: 1 },

      // Hidden Banana Bunch 2!
      { id: 'l3_h2', x: 102, y: -2180, value: 3, isBunch: true, isHidden: true },

      { id: 'l3_b15', x: 458, y: -2090, value: 1 },
      { id: 'l3_b16', x: 712, y: -2230, value: 3, isBunch: true },
      { id: 'l3_b17', x: 975, y: -2365, value: 1 },
      { id: 'l3_b18', x: 720, y: -2505, value: 1 },
      // Hidden Banana Bunch 3!
      { id: 'l3_h3', x: 1094, y: -2630, value: 3, isBunch: true, isHidden: true },

      { id: 'l3_b19', x: 448, y: -2645, value: 1 },
      { id: 'l3_b20', x: 515, y: -2780, value: 1 },
      { id: 'l3_b21', x: 725, y: -2785, value: 3, isBunch: true },
    ],
  };
}

function createLevel4(): LevelData {
  // LEVEL 4: Sky Climber – Very high platforms, moving obstacles, challenging jumps (100m, y = 0 -> -3200)
  return {
    id: 4,
    name: 'Sky Climber',
    subtitle: 'Scale dizzying sky ledges while dodging patrolling stone traps.',
    worldWidth: 1200,
    baseY: 0,
    summitY: -3200,
    maxHeightMeters: 100,
    bgTint: 0xdcf4ff,
    spawn: { x: 150, y: 0 },
    shrine: { x: 600, y: -3200 },
    platforms: [
      { id: 'l4_wl', x: -60, y: -3650, w: 96, h: 3800, isWall: true },
      { id: 'l4_wr', x: 1164, y: -3650, w: 96, h: 3800, isWall: true },
      { id: 'l4_floor', x: 36, y: 0, w: 1128, h: 120 },

      // Zone 1: Cloud Steps (0m - 25m)
      { id: 'l4_p1', x: 315, y: -140, w: 160, h: 48 },
      { id: 'l4_p2', x: 605, y: -280, w: 155, h: 48 },
      { id: 'l4_p3', x: 910, y: -420, w: 175, h: 52 },
      {
        id: 'l4_m1',
        x: 615,
        y: -560,
        w: 150,
        h: 36,
        style: 'vine',
        move: { axis: 'x', range: 100, speed: 2.0, phase: 0 },
        vineAnchorY: -860,
      },
      { id: 'l4_p4', x: 330, y: -695, w: 155, h: 48 },

      // Checkpoint 1 (26m)
      { id: 'l4_cp1', x: 50, y: -825, w: 215, h: 56 },

      // Zone 2: Guardian Corridor (26m - 51m)
      { id: 'l4_p5', x: 350, y: -965, w: 155, h: 48 },
      { id: 'l4_p6', x: 625, y: -1105, w: 165, h: 48 },
      { id: 'l4_p7', x: 925, y: -1245, w: 195, h: 52 },
      {
        id: 'l4_m2',
        x: 635,
        y: -1385,
        w: 145,
        h: 36,
        style: 'vine',
        move: { axis: 'y', range: 65, speed: 1.9, phase: 0.4 },
        vineAnchorY: -1700,
      },
      { id: 'l4_p8', x: 345, y: -1505, w: 150, h: 48 },

      // Checkpoint 2 (51m)
      { id: 'l4_cp2', x: 50, y: -1635, w: 215, h: 56 },

      // Zone 3: Sky Bridges & Moving Obstacles (51m - 76m)
      { id: 'l4_p9', x: 345, y: -1775, w: 145, h: 48 },
      {
        id: 'l4_m3',
        x: 615,
        y: -1915,
        w: 150,
        h: 36,
        style: 'vine',
        move: { axis: 'x', range: 105, speed: 2.15, phase: 1.0 },
        vineAnchorY: -2220,
      },
      { id: 'l4_p10', x: 930, y: -2055, w: 190, h: 52 },
      { id: 'l4_p11', x: 645, y: -2195, w: 150, h: 48 },
      { id: 'l4_p12', x: 350, y: -2330, w: 150, h: 48 },

      // Checkpoint 3 (77m)
      { id: 'l4_cp3', x: 50, y: -2460, w: 215, h: 56 },

      // Zone 4: Upper Sky Spire (77m - 100m)
      { id: 'l4_p13', x: 355, y: -2600, w: 145, h: 48 },
      { id: 'l4_p14', x: 635, y: -2740, w: 150, h: 48 },
      {
        id: 'l4_m4',
        x: 925,
        y: -2880,
        w: 145,
        h: 36,
        style: 'vine',
        move: { axis: 'y', range: 55, speed: 2.05, phase: 0 },
        vineAnchorY: -3160,
      },
      { id: 'l4_p15', x: 650, y: -3010, w: 145, h: 48 },
      { id: 'l4_p16', x: 360, y: -3100, w: 145, h: 48 },

      // Level 4 Summit Terrace
      { id: 'l4_summit', x: 465, y: -3200, w: 420, h: 64 },
    ],
    // Patrolling Stone Guardian Obstacles (clearly telegraphed with rail tracks)
    hazards: [
      {
        id: 'l4_hz1',
        x: 685,
        y: -365,
        w: 44,
        h: 44,
        move: { axis: 'x', range: 115, speed: 1.9, phase: 0 },
      },
      {
        id: 'l4_hz2',
        x: 680,
        y: -1185,
        w: 46,
        h: 46,
        move: { axis: 'x', range: 135, speed: 2.1, phase: 1.2 },
      },
      {
        id: 'l4_hz3',
        x: 525,
        y: -2275,
        w: 46,
        h: 46,
        move: { axis: 'x', range: 140, speed: 2.2, phase: 0.5 },
      },
      {
        id: 'l4_hz4',
        x: 685,
        y: -2825,
        w: 46,
        h: 46,
        move: { axis: 'x', range: 125, speed: 2.35, phase: 2.0 },
      },
    ],
    checkpoints: [
      { id: 'l4_chk1', x: 140, y: -825, label: 'Windy Ledge', heightMeters: 26 },
      { id: 'l4_chk2', x: 140, y: -1635, label: 'Cloud Watch', heightMeters: 51 },
      { id: 'l4_chk3', x: 140, y: -2460, label: 'Sky Spire', heightMeters: 77 },
    ],
    // 22 singles + 6 bunches = 40 bananas
    bananas: [
      { id: 'l4_b1', x: 395, y: -200, value: 1 },
      { id: 'l4_b2', x: 680, y: -340, value: 1 },
      { id: 'l4_b3', x: 995, y: -485, value: 3, isBunch: true },
      { id: 'l4_b4', x: 690, y: -620, value: 1 },
      { id: 'l4_b5', x: 405, y: -755, value: 1 },
      { id: 'l4_b6', x: 225, y: -885, value: 1 },

      { id: 'l4_b7', x: 425, y: -1025, value: 1 },
      { id: 'l4_b8', x: 705, y: -1165, value: 1 },
      { id: 'l4_b9', x: 1020, y: -1310, value: 3, isBunch: true },
      { id: 'l4_b10', x: 705, y: -1460, value: 1 },
      { id: 'l4_b11', x: 420, y: -1565, value: 1 },
      { id: 'l4_b12', x: 225, y: -1695, value: 1 },

      { id: 'l4_b13', x: 415, y: -1835, value: 1 },
      { id: 'l4_b14', x: 690, y: -1980, value: 3, isBunch: true },
      { id: 'l4_b15', x: 1025, y: -2115, value: 1 },
      { id: 'l4_b16', x: 720, y: -2255, value: 1 },
      { id: 'l4_b17', x: 425, y: -2390, value: 1 },
      { id: 'l4_b18', x: 225, y: -2520, value: 1 },

      { id: 'l4_b19', x: 425, y: -2660, value: 1 },
      { id: 'l4_b20', x: 710, y: -2805, value: 3, isBunch: true },
      { id: 'l4_b21', x: 995, y: -2955, value: 1 },
      { id: 'l4_b22', x: 720, y: -3070, value: 1 },
      { id: 'l4_b23', x: 430, y: -3160, value: 1 },
      { id: 'l4_b24', x: 525, y: -3260, value: 1 },
      { id: 'l4_b25', x: 725, y: -3265, value: 3, isBunch: true },
      { id: 'l4_b26', x: 600, y: -3320, value: 3, isBunch: true },
      { id: 'l4_b27', x: 350, y: -65, value: 1 },
      { id: 'l4_b28', x: 850, y: -65, value: 1 },
    ],
  };
}

function createLevel5(): LevelData {
  // LEVEL 5: Summit Challenge – The hardest level, ending at the Ancient Jungle Temple with the Golden Banana Reward (120m, y = 0 -> -3840)
  return {
    id: 5,
    name: 'Summit Challenge',
    subtitle: 'Conquer the ultimate ascent to the Ancient Temple and claim the Golden Banana!',
    worldWidth: 1200,
    baseY: 0,
    summitY: -3840,
    maxHeightMeters: 120,
    bgTint: 0xffe0b8,
    hasTemple: true,
    spawn: { x: 145, y: 0 },
    shrine: { x: 600, y: -3840 },
    platforms: [
      { id: 'l5_wl', x: -60, y: -4350, w: 96, h: 4500, isWall: true },
      { id: 'l5_wr', x: 1164, y: -4350, w: 96, h: 4500, isWall: true },
      { id: 'l5_floor', x: 36, y: 0, w: 1128, h: 120 },

      // Zone 1: Temple Foothills (0m - 30m, y = 0 -> -960)
      { id: 'l5_p1', x: 300, y: -140, w: 135, h: 52, style: 'pillar' },
      {
        id: 'l5_v1',
        x: 565,
        y: -280,
        w: 140,
        h: 34,
        style: 'vine',
        move: { axis: 'x', range: 95, speed: 2.1, phase: 0 },
        vineAnchorY: -590,
      },
      { id: 'l5_p2', x: 865, y: -420, w: 130, h: 52, style: 'pillar' },
      { id: 'l5_p3', x: 1020, y: -560, w: 135, h: 54 },
      { id: 'l5_p4', x: 745, y: -700, w: 130, h: 52, style: 'pillar' },
      { id: 'l5_p5', x: 455, y: -835, w: 130, h: 52, style: 'pillar' },

      // Checkpoint 1 (30m)
      { id: 'l5_cp1', x: 50, y: -960, w: 215, h: 58 },
      { id: 'l5_p5b', x: 300, y: -960, w: 100, h: 46, style: 'pillar' },

      // Zone 2: Vine & Trap Canyon (30m - 60m, y = -960 -> -1920)
      { id: 'l5_p6', x: 355, y: -1100, w: 135, h: 50, style: 'pillar' },
      {
        id: 'l5_v2',
        x: 630,
        y: -1240,
        w: 140,
        h: 34,
        style: 'vine',
        move: { axis: 'x', range: 105, speed: 2.25, phase: 0.7 },
        vineAnchorY: -1550,
      },
      { id: 'l5_p7', x: 940, y: -1380, w: 165, h: 52 },
      {
        id: 'l5_v3',
        x: 675,
        y: -1525,
        w: 140,
        h: 34,
        style: 'vine',
        move: { axis: 'y', range: 65, speed: 2.1, phase: 0 },
        vineAnchorY: -1830,
      },
      { id: 'l5_p8', x: 380, y: -1655, w: 135, h: 50, style: 'pillar' },
      { id: 'l5_p9', x: 185, y: -1790, w: 130, h: 50, style: 'pillar' },

      // Checkpoint 2 (60m)
      { id: 'l5_cp2', x: 50, y: -1920, w: 215, h: 58 },

      // Zone 3: Ancient Sky Pillars (60m - 90m, y = -1920 -> -2880)
      { id: 'l5_p10', x: 340, y: -2060, w: 125, h: 50, style: 'pillar' },
      { id: 'l5_p11', x: 605, y: -2200, w: 125, h: 50, style: 'pillar' },
      { id: 'l5_p12', x: 875, y: -2340, w: 130, h: 50, style: 'pillar' },
      { id: 'l5_p13', x: 1020, y: -2480, w: 135, h: 54 },
      {
        id: 'l5_v4',
        x: 720,
        y: -2620,
        w: 135,
        h: 34,
        style: 'vine',
        move: { axis: 'x', range: 110, speed: 2.35, phase: 1.4 },
        vineAnchorY: -2920,
      },
      { id: 'l5_p14', x: 375, y: -2755, w: 130, h: 50, style: 'pillar' },

      // Checkpoint 3 (90m)
      { id: 'l5_cp3', x: 50, y: -2880, w: 215, h: 58 },

      // Zone 4: Final Temple Ascent (90m - 120m, y = -2880 -> -3840)
      { id: 'l5_p15', x: 345, y: -3020, w: 130, h: 50, style: 'pillar' },
      {
        id: 'l5_v5',
        x: 625,
        y: -3160,
        w: 135,
        h: 34,
        style: 'vine',
        move: { axis: 'x', range: 100, speed: 2.4, phase: 0 },
        vineAnchorY: -3460,
      },
      { id: 'l5_p16', x: 925, y: -3300, w: 155, h: 52 },
      {
        id: 'l5_v6',
        x: 675,
        y: -3445,
        w: 135,
        h: 34,
        style: 'vine',
        move: { axis: 'y', range: 60, speed: 2.2, phase: 0.9 },
        vineAnchorY: -3750,
      },
      { id: 'l5_p17', x: 390, y: -3580, w: 135, h: 50, style: 'pillar' },
      { id: 'l5_p18', x: 155, y: -3715, w: 145, h: 52, style: 'temple' },

      // === Ancient Jungle Temple Summit (120m, y = -3840) ===
      { id: 'l5_summit', x: 310, y: -3840, w: 580, h: 72, style: 'temple' },
    ],
    hazards: [
      {
        id: 'l5_hz1',
        x: 620,
        y: -775,
        w: 44,
        h: 44,
        move: { axis: 'x', range: 130, speed: 2.15, phase: 0 },
      },
      {
        id: 'l5_hz2',
        x: 520,
        y: -1730,
        w: 46,
        h: 46,
        move: { axis: 'x', range: 145, speed: 2.3, phase: 1.1 },
      },
      {
        id: 'l5_hz3',
        x: 745,
        y: -2280,
        w: 46,
        h: 46,
        move: { axis: 'x', range: 135, speed: 2.35, phase: 0.4 },
      },
      {
        id: 'l5_hz4',
        x: 515,
        y: -3100,
        w: 46,
        h: 46,
        move: { axis: 'x', range: 140, speed: 2.45, phase: 2.2 },
      },
      {
        id: 'l5_hz5',
        x: 530,
        y: -3660,
        w: 44,
        h: 44,
        move: { axis: 'x', range: 120, speed: 2.5, phase: 0.8 },
      },
    ],
    checkpoints: [
      { id: 'l5_chk1', x: 140, y: -960, label: 'Temple Gate', heightMeters: 30 },
      { id: 'l5_chk2', x: 140, y: -1920, label: 'Guardian Bridge', heightMeters: 60 },
      { id: 'l5_chk3', x: 140, y: -2880, label: 'Golden Steps', heightMeters: 90 },
    ],
    // 26 singles + 8 bunches = 50 bananas!
    bananas: [
      // Zone 1 (6 singles + 2 bunches = 12)
      { id: 'l5_b1', x: 368, y: -200, value: 1 },
      { id: 'l5_b2', x: 635, y: -340, value: 1 },
      { id: 'l5_b3', x: 930, y: -480, value: 1 },
      { id: 'l5_b4', x: 1085, y: -625, value: 3, isBunch: true },
      { id: 'l5_b5', x: 810, y: -760, value: 1 },
      { id: 'l5_b6', x: 520, y: -895, value: 1 },
      { id: 'l5_b7', x: 350, y: -1020, value: 1 },
      { id: 'l5_b8', x: 225, y: -1025, value: 3, isBunch: true },

      // Zone 2 (6 singles + 2 bunches = 12)
      { id: 'l5_b9', x: 422, y: -1160, value: 1 },
      { id: 'l5_b10', x: 700, y: -1300, value: 1 },
      { id: 'l5_b11', x: 1020, y: -1445, value: 3, isBunch: true },
      { id: 'l5_b12', x: 745, y: -1600, value: 1 },
      { id: 'l5_b13', x: 448, y: -1715, value: 1 },
      { id: 'l5_b14', x: 250, y: -1850, value: 1 },
      { id: 'l5_b15', x: 225, y: -1980, value: 1 },
      { id: 'l5_b16', x: 1065, y: -1660, value: 3, isBunch: true, isHidden: true },

      // Zone 3 (7 singles + 2 bunches = 13)
      { id: 'l5_b17', x: 402, y: -2120, value: 1 },
      { id: 'l5_b18', x: 668, y: -2260, value: 1 },
      { id: 'l5_b19', x: 940, y: -2400, value: 1 },
      { id: 'l5_b20', x: 1085, y: -2545, value: 3, isBunch: true },
      { id: 'l5_b21', x: 785, y: -2680, value: 1 },
      { id: 'l5_b22', x: 440, y: -2815, value: 1 },
      { id: 'l5_b23', x: 225, y: -2940, value: 1 },
      { id: 'l5_b24', x: 410, y: -3080, value: 1 },
      { id: 'l5_b25', x: 690, y: -3225, value: 3, isBunch: true },

      // Zone 4 + Temple Summit (7 singles + 2 bunches = 13)
      { id: 'l5_b26', x: 1000, y: -3360, value: 1 },
      { id: 'l5_b27', x: 742, y: -3520, value: 1 },
      { id: 'l5_b28', x: 458, y: -3640, value: 1 },
      { id: 'l5_b29', x: 228, y: -3775, value: 1 },
      { id: 'l5_b30', x: 390, y: -3905, value: 1 },
      { id: 'l5_b31', x: 810, y: -3905, value: 1 },
      { id: 'l5_b32', x: 465, y: -3935, value: 3, isBunch: true },
      { id: 'l5_b33', x: 735, y: -3935, value: 3, isBunch: true },
      { id: 'l5_b34', x: 600, y: -3990, value: 1 },
    ],
  };
}

const LEVEL_BUILDERS: Record<number, () => LevelData> = {
  1: createLevel1,
  2: createLevel2,
  3: createLevel3,
  4: createLevel4,
  5: createLevel5,
};

export const TOTAL_LEVELS = 5;

export function getLevelData(levelId: number): LevelData {
  const clamped = Math.max(1, Math.min(TOTAL_LEVELS, Math.floor(levelId)));
  return LEVEL_BUILDERS[clamped]();
}

export const LEVEL_META_LIST: LevelMeta[] = [1, 2, 3, 4, 5].map((id) => {
  const data = getLevelData(id);
  const totalBananas = data.bananas.reduce((sum, b) => sum + (b.value ?? 1), 0);
  return {
    id: data.id,
    name: data.name,
    subtitle: data.subtitle,
    maxHeightMeters: data.maxHeightMeters,
    totalBananas,
  };
});

/** Backward-compatible export */
export function createJungleRuinsLevel(): LevelData {
  return createLevel1();
}
