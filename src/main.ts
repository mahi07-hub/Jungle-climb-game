import Phaser from 'phaser';
import { loadState, registerAutoSave, saveState } from '@pillowfort/web-kit/platform';
import { GameAudio } from './audio';
import { LEVEL_META_LIST, TOTAL_LEVELS } from './level';
import { GameScene } from './scenes/GameScene';
import type { HudSnapshot, LevelRecord, SaveData, ScreenMode } from './types';

const SAVE_KEY = 'jungle_climb_save';

const DEFAULT_SAVE: SaveData = {
  bestTimeSec: null,
  bestHeightMeters: 0,
  bestScore: 0,
  unlockedLevel: 1,
  completedLevels: [],
  lastPlayedLevel: 1,
  levelRecords: {},
};

function formatTime(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const mins = Math.floor(s / 60);
  const rem = s % 60;
  return `${mins}:${rem.toString().padStart(2, '0')}`;
}

function hydrateSave(raw: Partial<SaveData> | null | undefined): SaveData {
  if (!raw || typeof raw !== 'object') {
    return {
      ...DEFAULT_SAVE,
      completedLevels: [],
      levelRecords: {},
    };
  }

  const completedSet = new Set<number>();
  if (Array.isArray(raw.completedLevels)) {
    for (const id of raw.completedLevels) {
      if (Number.isFinite(id) && id >= 1 && id <= TOTAL_LEVELS) {
        completedSet.add(Math.floor(id));
      }
    }
  }

  const levelRecords: Record<number, LevelRecord> = {};
  if (raw.levelRecords && typeof raw.levelRecords === 'object') {
    for (let id = 1; id <= TOTAL_LEVELS; id++) {
      const rec = (raw.levelRecords as Record<string, Partial<LevelRecord>>)[String(id)];
      if (rec && typeof rec === 'object') {
        const completed = Boolean(rec.completed) || completedSet.has(id);
        if (completed) completedSet.add(id);
        levelRecords[id] = {
          completed,
          bestBananas: Number.isFinite(rec.bestBananas) ? Math.max(0, Number(rec.bestBananas)) : 0,
          bestScore: Number.isFinite(rec.bestScore) ? Math.max(0, Number(rec.bestScore)) : 0,
          bestTimeSec: Number.isFinite(rec.bestTimeSec) ? Number(rec.bestTimeSec) : null,
        };
      }
    }
  }

  const maxCompleted = completedSet.size > 0 ? Math.max(...completedSet) : 0;
  const rawUnlocked = Number.isFinite(raw.unlockedLevel) ? Math.floor(raw.unlockedLevel as number) : 1;
  const unlockedLevel = Math.max(1, Math.min(TOTAL_LEVELS, Math.max(rawUnlocked, Math.min(TOTAL_LEVELS, maxCompleted + 1))));

  const rawLast = Number.isFinite(raw.lastPlayedLevel) ? Math.floor(raw.lastPlayedLevel as number) : 1;
  const lastPlayedLevel = Math.max(1, Math.min(unlockedLevel, rawLast));

  return {
    bestTimeSec: Number.isFinite(raw.bestTimeSec) ? (raw.bestTimeSec as number) : null,
    bestHeightMeters: Number.isFinite(raw.bestHeightMeters) ? (raw.bestHeightMeters as number) : 0,
    bestScore: Number.isFinite(raw.bestScore) ? (raw.bestScore as number) : 0,
    unlockedLevel,
    completedLevels: Array.from(completedSet).sort((a, b) => a - b),
    lastPlayedLevel,
    levelRecords,
  };
}

async function boot(): Promise<void> {
  // Wait for curated offline OFL fonts
  try {
    await document.fonts.ready;
  } catch {
    // Continue if font API unavailable
  }

  const audio = new GameAudio();
  const scene = new GameScene();
  scene.setAudio(audio);

  let saveData: SaveData = hydrateSave(null);
  try {
    const loaded = await loadState<Partial<SaveData>>(SAVE_KEY, DEFAULT_SAVE);
    saveData = hydrateSave(loaded);
  } catch {
    // Fallback to defaults
  }

  const persistSave = (): void => {
    saveState(SAVE_KEY, saveData).catch(() => {});
  };

  registerAutoSave(() => saveData, { key: SAVE_KEY, intervalMs: 15000 });

  // DOM Elements
  const hudEl = document.getElementById('hud')!;
  const hudLevelBadgeEl = document.getElementById('hud-level-badge')!;
  const hudLevelNameEl = document.getElementById('hud-level-name')!;
  const progressFillEl = document.getElementById('hud-progress-fill')!;
  const heightEl = document.getElementById('hud-height')!;
  const bananaPillEl = document.getElementById('hud-banana-pill')!;
  const bananasEl = document.getElementById('hud-bananas')!;
  const btnHudLevels = document.getElementById('btn-hud-levels') as HTMLButtonElement;
  const btnCheckpoint = document.getElementById('btn-checkpoint') as HTMLButtonElement;
  const btnRestart = document.getElementById('btn-restart') as HTMLButtonElement;
  const btnMute = document.getElementById('btn-mute') as HTMLButtonElement;
  const toastEl = document.getElementById('toast')!;
  const hintBannerEl = document.getElementById('hint-banner')!;
  const touchControlsEl = document.getElementById('touch-controls')!;
  const touchLeftBtn = document.getElementById('touch-left') as HTMLButtonElement;
  const touchRightBtn = document.getElementById('touch-right') as HTMLButtonElement;
  const touchJumpBtn = document.getElementById('touch-jump') as HTMLButtonElement;

  const titleOverlay = document.getElementById('title-overlay')!;
  const titleControlsCopy = document.getElementById('title-controls-copy')!;
  const titleBestEl = document.getElementById('title-best')!;
  const btnPlay = document.getElementById('btn-play') as HTMLButtonElement;
  const btnOpenLevels = document.getElementById('btn-open-levels') as HTMLButtonElement;

  const levelSelectOverlay = document.getElementById('level-select-overlay')!;
  const levelListEl = document.getElementById('level-list')!;
  const btnLevelsBack = document.getElementById('btn-levels-back') as HTMLButtonElement;

  const victoryOverlay = document.getElementById('victory-overlay')!;
  const vicTitleEl = document.getElementById('vic-title')!;
  const vicSubtitleEl = document.getElementById('vic-subtitle')!;
  const vicTimeEl = document.getElementById('vic-time')!;
  const vicBananasEl = document.getElementById('vic-bananas')!;
  const vicScoreEl = document.getElementById('vic-score')!;
  const vicBestEl = document.getElementById('vic-best')!;
  const btnNextLevel = document.getElementById('btn-next-level') as HTMLButtonElement;
  const btnPlayAgain = document.getElementById('btn-play-again') as HTMLButtonElement;
  const btnVicLevels = document.getElementById('btn-vic-levels') as HTMLButtonElement;

  // Track where Level Select was opened from so BACK behaves naturally
  let levelSelectReturnMode: ScreenMode = 'title';

  // Device-aware control copy
  const isTouchDevice =
    window.matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;

  if (isTouchDevice) {
    titleControlsCopy.innerHTML = `
      <div><strong>◀ / ▶ Buttons:</strong> Run &amp; steer in mid-air</div>
      <div><strong>JUMP Button:</strong> Jump &amp; wall-jump off stone walls</div>
      <div><strong>Ride moving vines</strong>, dodge traps, and reach all <strong>5 summits</strong>!</div>
    `;
    hintBannerEl.textContent = 'Use ◀ / ▶ to move • Tap JUMP on walls to wall-jump • Reach the Shrine!';
  } else {
    hintBannerEl.textContent = 'A/D or Arrows Move • W / Up / Space Jump & Wall-Jump • R for Checkpoint';
  }

  const refreshBestLabels = (): void => {
    const clearedCount = saveData.completedLevels.length;
    const totalBestBananas = Object.values(saveData.levelRecords).reduce(
      (sum, r) => sum + (r.bestBananas || 0),
      0,
    );
    const totalPossibleBananas = LEVEL_META_LIST.reduce((sum, m) => sum + m.totalBananas, 0);
    if (clearedCount > 0 || totalBestBananas > 0) {
      titleBestEl.textContent = `Levels Cleared: ${clearedCount}/${TOTAL_LEVELS} • Best Bananas: ${totalBestBananas}/${totalPossibleBananas}`;
    } else {
      titleBestEl.textContent = `5 Hand-Crafted Jungle Levels • Level 1 Ready`;
    }
  };

  // Toast helper
  let toastTimer: number | null = null;
  const showToast = (msg: string): void => {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    if (toastTimer !== null) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.classList.remove('show');
    }, 2200);
  };

  let hintTimer: number | null = null;
  const showBriefHint = (): void => {
    hintBannerEl.classList.remove('fading');
    hintBannerEl.classList.add('visible');
    if (hintTimer !== null) window.clearTimeout(hintTimer);
    hintTimer = window.setTimeout(() => {
      hintBannerEl.classList.add('fading');
      window.setTimeout(() => hintBannerEl.classList.remove('visible'), 450);
    }, 6500);
  };

  const renderLevelSelect = (): void => {
    levelListEl.innerHTML = '';
    for (const meta of LEVEL_META_LIST) {
      const isUnlocked = meta.id <= saveData.unlockedLevel;
      const rec = saveData.levelRecords[meta.id];
      const isCompleted = Boolean(rec?.completed) || saveData.completedLevels.includes(meta.id);

      const card = document.createElement('button');
      card.type = 'button';
      card.className = `level-card${isCompleted ? ' completed' : ''}${!isUnlocked ? ' locked' : ''}`;
      card.dataset.levelId = String(meta.id);
      card.setAttribute('aria-disabled', String(!isUnlocked));

      const statsText = !isUnlocked
        ? `Complete Level ${meta.id - 1} to unlock • ${meta.maxHeightMeters}m climb`
        : isCompleted
          ? `Cleared • Best Bananas: ${rec?.bestBananas ?? 0}/${meta.totalBananas}${rec?.bestTimeSec != null ? ` • Best: ${formatTime(rec.bestTimeSec)}` : ''}`
          : `${meta.maxHeightMeters}m climb • ${meta.totalBananas} Bananas`;

      const actionLabel = !isUnlocked ? 'LOCKED' : isCompleted ? 'REPLAY' : 'PLAY';

      card.innerHTML = `
        <div class="level-num">${isUnlocked ? meta.id : '🔒'}</div>
        <div class="level-info">
          <div class="level-title-row">
            <span class="level-name">Level ${meta.id}: ${meta.name}</span>
          </div>
          <div class="level-desc">${meta.subtitle}</div>
          <div class="level-stats">${statsText}</div>
        </div>
        <div class="level-action-pill">${actionLabel}</div>
      `;

      card.addEventListener('click', () => {
        if (!isUnlocked) {
          audio.playClick();
          showToast(`Complete Level ${meta.id - 1} to unlock!`);
          return;
        }
        startLevelById(meta.id);
      });

      levelListEl.appendChild(card);
    }
  };

  refreshBestLabels();
  renderLevelSelect();

  // Disable Start buttons until Phaser scene finishes create()
  btnPlay.disabled = true;
  btnPlay.style.opacity = '0.7';
  btnOpenLevels.disabled = true;
  btnOpenLevels.style.opacity = '0.7';

  // Boot Phaser 4 Game
  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game-container',
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#1b2f1e',
    scale: {
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.NO_CENTER,
    },
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
    },
    scene: [scene],
  });

  // Handle WebGL context loss gracefully
  game.canvas?.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    scene.setPaused(true);
  });
  game.canvas?.addEventListener('webglcontextrestored', () => {
    scene.setPaused(false);
  });

  const startLevelById = (levelId: number): boolean => {
    if (levelId < 1 || levelId > TOTAL_LEVELS || levelId > saveData.unlockedLevel) {
      return false;
    }
    saveData.lastPlayedLevel = levelId;
    persistSave();
    titleOverlay.classList.remove('visible');
    levelSelectOverlay.classList.remove('visible');
    victoryOverlay.classList.remove('visible');
    scene.loadLevel(levelId, true);
    audio.unlockAndStartBgm();
    audio.playClick();
    showBriefHint();
    return true;
  };

  const openLevelSelectScreen = (returnMode: ScreenMode): void => {
    levelSelectReturnMode = returnMode;
    renderLevelSelect();
    scene.setScreenMode('level_select');
    audio.playClick();
  };

  // Sync window.game handle
  const syncWindowGame = (snap: HudSnapshot): void => {
    if (!window.game) return;
    window.game.state.screen = snap.screen === 'victory' ? 'gameover' : snap.screen;
    window.game.state.currentLevel = snap.levelId;
    window.game.state.levelName = snap.levelName;
    window.game.state.unlockedLevel = saveData.unlockedLevel;
    window.game.state.completedLevels = [...saveData.completedLevels];
    window.game.state.score = snap.score;
    window.game.state.heightMeters = snap.heightMeters;
    window.game.state.bananas = snap.bananas;
    window.game.state.totalBananas = snap.totalBananas;
    window.game.state.player = scene.getPlayerDebug();
  };

  window.game = {
    state: {
      screen: 'title',
      currentLevel: saveData.lastPlayedLevel,
      levelName: LEVEL_META_LIST[0].name,
      unlockedLevel: saveData.unlockedLevel,
      completedLevels: [...saveData.completedLevels],
      score: 0,
      lives: 1,
      heightMeters: 0,
      bananas: 0,
      totalBananas: LEVEL_META_LIST[0].totalBananas,
      player: { x: 180, y: 0, vx: 0, vy: 0, onGround: false, wallSliding: false, wallDir: 0 },
    },
    sim: (seconds: number) => scene.simStep(seconds),
    pause: () => scene.setPaused(true),
    resume: () => scene.setPaused(false),
    start: () => {
      const targetLevel = Math.min(saveData.unlockedLevel, saveData.lastPlayedLevel || 1);
      startLevelById(targetLevel);
    },
    restart: () => {
      titleOverlay.classList.remove('visible');
      levelSelectOverlay.classList.remove('visible');
      victoryOverlay.classList.remove('visible');
      scene.restartGame();
      showBriefHint();
    },
    respawnAtCheckpoint: () => scene.respawnAtCheckpoint(),
    selectLevel: (levelId: number) => startLevelById(levelId),
    openLevelSelect: () => openLevelSelectScreen('title'),
  };

  scene.bus.on('ready', () => {
    btnPlay.disabled = false;
    btnPlay.style.opacity = '1';
    btnOpenLevels.disabled = false;
    btnOpenLevels.style.opacity = '1';
  });

  let lastBananaCount = 0;
  let bananaPopTimer: number | null = null;

  scene.bus.on('hud', (snap) => {
    const isPlaying = snap.screen === 'playing';
    hudEl.classList.toggle('visible', isPlaying);
    touchControlsEl.classList.toggle('visible', isPlaying && isTouchDevice);
    titleOverlay.classList.toggle('visible', snap.screen === 'title');
    levelSelectOverlay.classList.toggle('visible', snap.screen === 'level_select');
    victoryOverlay.classList.toggle('visible', snap.screen === 'victory');

    hudLevelBadgeEl.textContent = `LVL ${snap.levelId}`;
    hudLevelNameEl.textContent = snap.levelName;
    progressFillEl.style.width = `${snap.progressPct.toFixed(1)}%`;
    heightEl.textContent = `${snap.heightMeters}m`;
    bananasEl.textContent = `${snap.bananas}/${snap.totalBananas}`;
    btnMute.textContent = snap.muted ? 'Muted' : 'Sound';

    if (snap.bananas > lastBananaCount) {
      bananaPillEl.classList.remove('pop');
      void bananaPillEl.offsetWidth;
      bananaPillEl.classList.add('pop');
      if (bananaPopTimer !== null) window.clearTimeout(bananaPopTimer);
      bananaPopTimer = window.setTimeout(() => bananaPillEl.classList.remove('pop'), 260);
    }
    lastBananaCount = snap.bananas;

    if (snap.heightMeters > saveData.bestHeightMeters) {
      saveData.bestHeightMeters = snap.heightMeters;
    }

    syncWindowGame(snap);
  });

  scene.bus.on('toast', (text) => {
    showToast(text);
    persistSave();
  });

  scene.bus.on('victory', (stats) => {
    const { levelId, levelName, elapsedSec, bananas, totalBananas, score } = stats;

    // Update level record & unlock next level
    const prevRec = saveData.levelRecords[levelId];
    const isNewBestTime = !prevRec || prevRec.bestTimeSec === null || elapsedSec < prevRec.bestTimeSec;
    saveData.levelRecords[levelId] = {
      completed: true,
      bestBananas: Math.max(prevRec?.bestBananas ?? 0, bananas),
      bestScore: Math.max(prevRec?.bestScore ?? 0, score),
      bestTimeSec: isNewBestTime
        ? Math.round(elapsedSec * 10) / 10
        : prevRec!.bestTimeSec,
    };

    if (!saveData.completedLevels.includes(levelId)) {
      saveData.completedLevels.push(levelId);
      saveData.completedLevels.sort((a, b) => a - b);
    }

    const newlyUnlocked = levelId < TOTAL_LEVELS && saveData.unlockedLevel <= levelId;
    if (levelId < TOTAL_LEVELS) {
      saveData.unlockedLevel = Math.max(saveData.unlockedLevel, levelId + 1);
      saveData.lastPlayedLevel = levelId + 1;
    } else {
      saveData.lastPlayedLevel = levelId;
    }

    if (saveData.bestTimeSec === null || elapsedSec < saveData.bestTimeSec) {
      saveData.bestTimeSec = Math.round(elapsedSec * 10) / 10;
    }
    saveData.bestScore = Math.max(saveData.bestScore, score);
    persistSave();
    refreshBestLabels();
    renderLevelSelect();

    // Update Victory Screen copy & buttons
    if (levelId === TOTAL_LEVELS) {
      vicTitleEl.textContent = 'TEMPLE SUMMIT REACHED!';
      vicSubtitleEl.textContent = 'You claimed the Golden Banana Reward and conquered all 5 levels of Jungle Climb!';
      btnNextLevel.style.display = 'none';
    } else {
      vicTitleEl.textContent = `LEVEL ${levelId} COMPLETE!`;
      vicSubtitleEl.textContent = newlyUnlocked
        ? `${levelName} conquered! Level ${levelId + 1} is now unlocked!`
        : `${levelName} conquered! Ready for the next climb?`;
      btnNextLevel.style.display = 'inline-flex';
      btnNextLevel.textContent = `NEXT: LVL ${levelId + 1}`;
    }

    vicTimeEl.textContent = formatTime(elapsedSec);
    vicBananasEl.textContent = `${bananas}/${totalBananas}`;
    vicScoreEl.textContent = String(score);

    const bestTime = saveData.levelRecords[levelId].bestTimeSec;
    vicBestEl.textContent = isNewBestTime
      ? `New Level Record: ${formatTime(bestTime!)} • Best Bananas: ${saveData.levelRecords[levelId].bestBananas}/${totalBananas}`
      : `Best Time: ${formatTime(bestTime!)} • Best Bananas: ${saveData.levelRecords[levelId].bestBananas}/${totalBananas}`;

    syncWindowGame(scene.getSnapshot());
  });

  // UI Button Bindings
  btnPlay.addEventListener('click', () => {
    window.game?.start();
  });

  btnOpenLevels.addEventListener('click', () => {
    openLevelSelectScreen('title');
  });

  btnHudLevels.addEventListener('click', () => {
    openLevelSelectScreen('playing');
  });

  btnLevelsBack.addEventListener('click', () => {
    audio.playClick();
    scene.setScreenMode(levelSelectReturnMode);
  });

  btnNextLevel.addEventListener('click', () => {
    const nextId = Math.min(TOTAL_LEVELS, scene.getCurrentLevelId() + 1);
    startLevelById(nextId);
  });

  btnPlayAgain.addEventListener('click', () => {
    window.game?.restart();
  });

  btnVicLevels.addEventListener('click', () => {
    openLevelSelectScreen('victory');
  });

  btnCheckpoint.addEventListener('click', () => {
    scene.respawnAtCheckpoint();
  });

  btnRestart.addEventListener('click', () => {
    window.game?.restart();
  });

  btnMute.addEventListener('click', () => {
    const muted = audio.toggleMute();
    btnMute.textContent = muted ? 'Muted' : 'Sound';
  });

  // Allow Enter or Space on title screen to start quickly
  window.addEventListener('keydown', (e) => {
    if (window.game?.state.screen === 'title' && (e.code === 'Enter' || e.code === 'Space')) {
      e.preventDefault();
      window.game.start();
    }
  });

  // Touch button bindings (pointer events so multi-touch works smoothly)
  const bindTouchHold = (btn: HTMLButtonElement, dir: number): void => {
    const down = (e: PointerEvent) => {
      e.preventDefault();
      e.stopPropagation();
      btn.classList.add('active');
      scene.touchMoveX = dir;
    };
    const up = (e: PointerEvent) => {
      e.preventDefault();
      e.stopPropagation();
      btn.classList.remove('active');
      if (scene.touchMoveX === dir) scene.touchMoveX = 0;
    };
    btn.addEventListener('pointerdown', down);
    btn.addEventListener('pointerup', up);
    btn.addEventListener('pointercancel', up);
    btn.addEventListener('pointerleave', up);
  };

  bindTouchHold(touchLeftBtn, -1);
  bindTouchHold(touchRightBtn, 1);

  touchJumpBtn.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    e.stopPropagation();
    touchJumpBtn.classList.add('active');
    scene.triggerTouchJumpDown();
  });
  const endJump = (e: PointerEvent) => {
    e.preventDefault();
    e.stopPropagation();
    touchJumpBtn.classList.remove('active');
    scene.triggerTouchJumpUp();
  };
  touchJumpBtn.addEventListener('pointerup', endJump);
  touchJumpBtn.addEventListener('pointercancel', endJump);
  touchJumpBtn.addEventListener('pointerleave', endJump);
}

boot();
