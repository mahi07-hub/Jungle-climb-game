import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

const SFX_TRACKS: Record<string, string> = {
  bgm: 'assets/audio/jungle_bgm.mp3',
  whoosh: 'assets/audio/whoosh.wav',
  thud_light: 'assets/audio/thud_light.wav',
  thud_heavy: 'assets/audio/thud_heavy.wav',
  rock_crack: 'assets/audio/rock_crack.wav',
  monkey_chirp: 'assets/audio/monkey_chirp.wav',
  banana_pickup: 'assets/audio/banana_pickup.wav',
  checkpoint: 'assets/audio/checkpoint.wav',
  victory: 'assets/audio/victory.wav',
  ui_click: 'assets/audio/ui_click.wav',
};

export class GameAudio {
  private manager: AudioManager;
  private loaded = false;
  private loadingPromise: Promise<void> | null = null;
  private bgmStarted = false;

  constructor() {
    this.manager = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.78,
      muteStorageKey: 'jungle_climb_muted',
      defaultSfxMinGapMs: 50,
    });
  }

  public unlockAndStartBgm(): void {
    this.manager.unlock();
    if (!this.loadingPromise) {
      this.loadingPromise = this.manager
        .load(SFX_TRACKS)
        .then(() => {
          this.loaded = true;
          if (!this.bgmStarted) {
            this.bgmStarted = true;
            this.manager.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 500 });
          }
        })
        .catch(() => {
          // Graceful fallback if audio decode fails in headless browser
        });
    } else if (this.loaded && !this.bgmStarted) {
      this.bgmStarted = true;
      this.manager.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 400 });
    }
  }

  public toggleMute(): boolean {
    this.manager.unlock();
    return this.manager.toggleMute();
  }

  public isMuted(): boolean {
    return this.manager.isMuted();
  }

  private play(key: string, volume = 0.8, jitter = 0.08, minGapMs = 60, rate = 1): void {
    if (!this.loaded) return;
    this.manager.playSfx(key, { volume, jitter, minGapMs, rate });
  }

  public playJump(): void {
    this.play('monkey_chirp', 0.52, 0.12, 160, 1.02);
  }

  public playWallJump(): void {
    this.play('whoosh', 0.48, 0.1, 100, 1.18);
    this.play('monkey_chirp', 0.56, 0.1, 150, 1.16);
  }

  public playLand(): void {
    this.play('thud_light', 0.5, 0.12, 95);
  }

  public playHazardHit(): void {
    this.play('thud_heavy', 0.72, 0.06, 180, 0.92);
    this.play('rock_crack', 0.55, 0.08, 180, 1.0);
  }

  public playBanana(isBunch = false): void {
    if (isBunch) {
      this.play('banana_pickup', 0.9, 0.03, 40, 1.18);
      this.play('checkpoint', 0.35, 0.03, 120, 1.35);
    } else {
      this.play('banana_pickup', 0.78, 0.06, 45, 1.0);
    }
  }

  public playCheckpoint(): void {
    this.play('checkpoint', 0.85, 0.03, 250);
  }

  public playVictory(): void {
    this.play('victory', 0.9, 0.0, 500);
  }

  public playClick(): void {
    this.play('ui_click', 0.65, 0.04, 40);
  }
}
