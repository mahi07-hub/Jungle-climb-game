(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // ../tmp/pf-build-phaser-shim-923WSv/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-923WSv/phaser-global-shim.cjs"(exports, module) {
      module.exports = globalThis.Phaser;
    }
  });

  // ../home/sandbox/node_modules/eventemitter3/index.js
  var require_eventemitter3 = __commonJS({
    "../home/sandbox/node_modules/eventemitter3/index.js"(exports, module) {
      "use strict";
      var has = Object.prototype.hasOwnProperty;
      var prefix = "~";
      function Events() {
      }
      if (Object.create) {
        Events.prototype = /* @__PURE__ */ Object.create(null);
        if (!new Events().__proto__) prefix = false;
      }
      function EE(fn, context, once) {
        this.fn = fn;
        this.context = context;
        this.once = once || false;
      }
      function addListener(emitter, event, fn, context, once) {
        if (typeof fn !== "function") {
          throw new TypeError("The listener must be a function");
        }
        var listener = new EE(fn, context || emitter, once), evt = prefix ? prefix + event : event;
        if (!emitter._events[evt]) emitter._events[evt] = listener, emitter._eventsCount++;
        else if (!emitter._events[evt].fn) emitter._events[evt].push(listener);
        else emitter._events[evt] = [emitter._events[evt], listener];
        return emitter;
      }
      function clearEvent(emitter, evt) {
        if (--emitter._eventsCount === 0) emitter._events = new Events();
        else delete emitter._events[evt];
      }
      function EventEmitter2() {
        this._events = new Events();
        this._eventsCount = 0;
      }
      EventEmitter2.prototype.eventNames = function eventNames() {
        var names = [], events, name;
        if (this._eventsCount === 0) return names;
        for (name in events = this._events) {
          if (has.call(events, name)) names.push(prefix ? name.slice(1) : name);
        }
        if (Object.getOwnPropertySymbols) {
          return names.concat(Object.getOwnPropertySymbols(events));
        }
        return names;
      };
      EventEmitter2.prototype.listeners = function listeners(event) {
        var evt = prefix ? prefix + event : event, handlers = this._events[evt];
        if (!handlers) return [];
        if (handlers.fn) return [handlers.fn];
        for (var i = 0, l = handlers.length, ee = new Array(l); i < l; i++) {
          ee[i] = handlers[i].fn;
        }
        return ee;
      };
      EventEmitter2.prototype.listenerCount = function listenerCount(event) {
        var evt = prefix ? prefix + event : event, listeners = this._events[evt];
        if (!listeners) return 0;
        if (listeners.fn) return 1;
        return listeners.length;
      };
      EventEmitter2.prototype.emit = function emit(event, a1, a2, a3, a4, a5) {
        var evt = prefix ? prefix + event : event;
        if (!this._events[evt]) return false;
        var listeners = this._events[evt], len = arguments.length, args, i;
        if (listeners.fn) {
          if (listeners.once) this.removeListener(event, listeners.fn, void 0, true);
          switch (len) {
            case 1:
              return listeners.fn.call(listeners.context), true;
            case 2:
              return listeners.fn.call(listeners.context, a1), true;
            case 3:
              return listeners.fn.call(listeners.context, a1, a2), true;
            case 4:
              return listeners.fn.call(listeners.context, a1, a2, a3), true;
            case 5:
              return listeners.fn.call(listeners.context, a1, a2, a3, a4), true;
            case 6:
              return listeners.fn.call(listeners.context, a1, a2, a3, a4, a5), true;
          }
          for (i = 1, args = new Array(len - 1); i < len; i++) {
            args[i - 1] = arguments[i];
          }
          listeners.fn.apply(listeners.context, args);
        } else {
          var length = listeners.length, j;
          for (i = 0; i < length; i++) {
            if (listeners[i].once) this.removeListener(event, listeners[i].fn, void 0, true);
            switch (len) {
              case 1:
                listeners[i].fn.call(listeners[i].context);
                break;
              case 2:
                listeners[i].fn.call(listeners[i].context, a1);
                break;
              case 3:
                listeners[i].fn.call(listeners[i].context, a1, a2);
                break;
              case 4:
                listeners[i].fn.call(listeners[i].context, a1, a2, a3);
                break;
              default:
                if (!args) for (j = 1, args = new Array(len - 1); j < len; j++) {
                  args[j - 1] = arguments[j];
                }
                listeners[i].fn.apply(listeners[i].context, args);
            }
          }
        }
        return true;
      };
      EventEmitter2.prototype.on = function on(event, fn, context) {
        return addListener(this, event, fn, context, false);
      };
      EventEmitter2.prototype.once = function once(event, fn, context) {
        return addListener(this, event, fn, context, true);
      };
      EventEmitter2.prototype.removeListener = function removeListener(event, fn, context, once) {
        var evt = prefix ? prefix + event : event;
        if (!this._events[evt]) return this;
        if (!fn) {
          clearEvent(this, evt);
          return this;
        }
        var listeners = this._events[evt];
        if (listeners.fn) {
          if (listeners.fn === fn && (!once || listeners.once) && (!context || listeners.context === context)) {
            clearEvent(this, evt);
          }
        } else {
          for (var i = 0, events = [], length = listeners.length; i < length; i++) {
            if (listeners[i].fn !== fn || once && !listeners[i].once || context && listeners[i].context !== context) {
              events.push(listeners[i]);
            }
          }
          if (events.length) this._events[evt] = events.length === 1 ? events[0] : events;
          else clearEvent(this, evt);
        }
        return this;
      };
      EventEmitter2.prototype.removeAllListeners = function removeAllListeners(event) {
        var evt;
        if (event) {
          evt = prefix ? prefix + event : event;
          if (this._events[evt]) clearEvent(this, evt);
        } else {
          this._events = new Events();
          this._eventsCount = 0;
        }
        return this;
      };
      EventEmitter2.prototype.off = EventEmitter2.prototype.removeListener;
      EventEmitter2.prototype.addListener = EventEmitter2.prototype.on;
      EventEmitter2.prefixed = prefix;
      EventEmitter2.EventEmitter = EventEmitter2;
      if ("undefined" !== typeof module) {
        module.exports = EventEmitter2;
      }
    }
  });

  // src/main.ts
  var import_phaser2 = __toESM(require_phaser_global_shim());

  // ../opt/pillowfort/web-kit/platform.ts
  var HOST_STORAGE_TIMEOUT_MS = 2e3;
  var timedOutStorages = /* @__PURE__ */ new WeakSet();
  function getPillowfort() {
    return globalThis.pillowfort;
  }
  function callHostStorage(storage, fn) {
    if (timedOutStorages.has(storage)) {
      return Promise.reject(new Error("Host storage timed out"));
    }
    return new Promise((resolve, reject) => {
      let settled = false;
      const timer = setTimeout(() => {
        if (settled) return;
        settled = true;
        timedOutStorages.add(storage);
        console.warn(
          "[web-kit] host storage timed out; falling back to localStorage for this session."
        );
        reject(new Error("Host storage timed out"));
      }, HOST_STORAGE_TIMEOUT_MS);
      Promise.resolve().then(fn).then(
        (value) => {
          clearTimeout(timer);
          if (!settled) {
            settled = true;
            resolve(value);
          }
        },
        (err) => {
          clearTimeout(timer);
          if (!settled) {
            settled = true;
            reject(err);
          }
        }
      );
    });
  }
  function readLocalStorage(key, defaultValue) {
    try {
      const raw = globalThis.localStorage?.getItem(key);
      if (raw === null || raw === void 0) return defaultValue;
      return JSON.parse(raw);
    } catch {
      return defaultValue;
    }
  }
  function writeLocalStorage(key, value) {
    try {
      if (value === void 0) {
        globalThis.localStorage?.removeItem(key);
        return;
      }
      const serialized = JSON.stringify(value);
      if (serialized !== void 0) {
        globalThis.localStorage?.setItem(key, serialized);
      }
    } catch {
    }
  }
  async function loadState(key, defaultValue) {
    const storage = getPillowfort()?.storage;
    if (storage?.get) {
      try {
        const value = await callHostStorage(
          storage,
          () => storage.get(key, defaultValue)
        );
        return value === null || value === void 0 ? defaultValue : value;
      } catch {
      }
    }
    return readLocalStorage(key, defaultValue);
  }
  async function saveState(key, value) {
    const storage = getPillowfort()?.storage;
    if (storage?.set) {
      try {
        return await callHostStorage(storage, () => storage.set(key, value));
      } catch {
      }
    }
    writeLocalStorage(key, value);
    return value;
  }
  function mirrorAutoSaveToLocalStorage(data, options) {
    if (data === void 0 || data === null) return;
    if (options.key) {
      writeLocalStorage(options.key, data);
    } else if (typeof data === "object" && !Array.isArray(data)) {
      for (const [k, v] of Object.entries(data)) {
        if (v !== void 0) writeLocalStorage(k, v);
      }
    }
  }
  async function persistAutoSaveResult(data, options) {
    if (data === void 0 || data === null) return;
    if (options.key) {
      await saveState(options.key, data);
    } else if (typeof data === "object" && !Array.isArray(data)) {
      await Promise.all(
        Object.entries(data).filter(([, v]) => v !== void 0).map(([k, v]) => saveState(k, v))
      );
    }
  }
  function registerAutoSave(callback, options = {}) {
    const storage = getPillowfort()?.storage;
    if (storage?.onAutoSave && !timedOutStorages.has(storage)) {
      return storage.onAutoSave(async (reason) => {
        const data = await callback(reason);
        if (timedOutStorages.has(storage)) {
          await persistAutoSaveResult(data, options);
          return void 0;
        }
        mirrorAutoSaveToLocalStorage(data, options);
        return data;
      }, options);
    }
    let disposed = false;
    const run = async (reason) => {
      if (disposed) return;
      try {
        const data = await callback(reason);
        await persistAutoSaveResult(data, options);
      } catch (error) {
        console.error("[web-kit] auto-save:", error);
      }
    };
    const abort = new AbortController();
    const listenerOpts = { signal: abort.signal };
    const doc = globalThis.document;
    const win = globalThis.window;
    doc?.addEventListener(
      "visibilitychange",
      () => {
        if (doc?.visibilityState === "hidden") void run("visibilitychange");
      },
      listenerOpts
    );
    win?.addEventListener("pagehide", () => void run("pagehide"), listenerOpts);
    const rawInterval = options.intervalMs ?? 1e4;
    let timer = null;
    if (Number.isFinite(rawInterval) && rawInterval > 0) {
      const clampedMs = Math.max(1e3, rawInterval);
      timer = setInterval(() => void run("interval"), clampedMs);
    }
    return () => {
      disposed = true;
      abort.abort();
      if (timer !== null) clearInterval(timer);
    };
  }

  // ../opt/pillowfort/web-kit/audio.ts
  function clamp01(v) {
    return Number.isFinite(v) ? Math.min(1, Math.max(0, v)) : 0;
  }
  async function readSavedMute(key) {
    const val = await loadState(key, null);
    return typeof val === "boolean" ? val : null;
  }
  function writeSavedMute(key, muted) {
    void saveState(key, muted);
  }
  function createAudio(options = {}) {
    let bgmVolume = clamp01(options.bgmVolume ?? 0.5);
    let sfxVolume = clamp01(options.sfxVolume ?? 0.8);
    let muted = Boolean(options.muted ?? false);
    const muteStorageKey = options.muteStorageKey;
    const defaultSfxMinGapMs = Math.max(0, options.defaultSfxMinGapMs ?? 40);
    const now = options.now ?? (() => performance.now());
    let ctx = null;
    let masterGain = null;
    let bgmGain = null;
    let sfxGain = null;
    let disposed = false;
    let muteExplicitlySet = false;
    const rawBytes = /* @__PURE__ */ new Map();
    const decoded = /* @__PURE__ */ new Map();
    const pendingLoads = /* @__PURE__ */ new Map();
    const registeredKeys = /* @__PURE__ */ new Set();
    const pendingDecodes = /* @__PURE__ */ new Map();
    const lastSfxAt = /* @__PURE__ */ new Map();
    let currentBgm = null;
    let pendingBgm = null;
    let loadingBgmKey = null;
    let bgmGeneration = 0;
    if (muteStorageKey) {
      void readSavedMute(muteStorageKey).then((saved) => {
        if (!disposed && !muteExplicitlySet && saved !== null) {
          muted = saved;
          syncGains();
        }
      });
    }
    function syncGains() {
      if (masterGain) masterGain.gain.value = muted ? 0 : 1;
      if (bgmGain) bgmGain.gain.value = bgmVolume;
      if (sfxGain) sfxGain.gain.value = sfxVolume;
    }
    function ensureContext() {
      if (disposed) return null;
      if (ctx) return ctx;
      const ctor = options.createContext ?? (() => {
        const AudioCtx = globalThis.AudioContext ?? globalThis.webkitAudioContext;
        if (!AudioCtx) throw new Error("AudioContext unavailable");
        return new AudioCtx();
      });
      try {
        ctx = ctor();
        masterGain = ctx.createGain();
        bgmGain = ctx.createGain();
        sfxGain = ctx.createGain();
        bgmGain.connect(masterGain);
        sfxGain.connect(masterGain);
        masterGain.connect(ctx.destination);
        syncGains();
        return ctx;
      } catch {
        ctx = null;
        return null;
      }
    }
    async function fetchBytes(url) {
      try {
        const res = await fetch(String(url));
        if (!res.ok) return null;
        return await res.arrayBuffer();
      } catch {
        return null;
      }
    }
    async function resolveBuffer(keyOrUrl) {
      if (disposed) return null;
      const cached = decoded.get(keyOrUrl);
      if (cached) return cached;
      const inflight = pendingDecodes.get(keyOrUrl);
      if (inflight) return inflight;
      const task = (async () => {
        try {
          const pendingLoad = pendingLoads.get(keyOrUrl);
          if (pendingLoad) {
            await pendingLoad;
            if (disposed) return null;
            const afterLoad = decoded.get(keyOrUrl);
            if (afterLoad) return afterLoad;
          }
          const audioCtx = ensureContext();
          if (!audioCtx) return null;
          let bytes = rawBytes.get(keyOrUrl);
          if (!bytes) {
            if (registeredKeys.has(keyOrUrl)) return null;
            const fetched = await fetchBytes(keyOrUrl);
            if (!fetched || disposed) return null;
            bytes = fetched;
          }
          const buf = await audioCtx.decodeAudioData(bytes.slice(0));
          if (disposed) return null;
          rawBytes.delete(keyOrUrl);
          decoded.set(keyOrUrl, buf);
          return buf;
        } catch {
          rawBytes.delete(keyOrUrl);
          return null;
        } finally {
          pendingDecodes.delete(keyOrUrl);
        }
      })();
      pendingDecodes.set(keyOrUrl, task);
      return task;
    }
    function stopBgm(fadeMs = 0) {
      bgmGeneration++;
      pendingBgm = null;
      loadingBgmKey = null;
      if (!currentBgm) return;
      const active = currentBgm;
      currentBgm = null;
      try {
        if (fadeMs > 0 && ctx && active.gain.gain.linearRampToValueAtTime) {
          const t = ctx.currentTime;
          active.gain.gain.cancelScheduledValues?.(t);
          active.gain.gain.setValueAtTime?.(active.gain.gain.value, t);
          active.gain.gain.linearRampToValueAtTime(0, t + fadeMs / 1e3);
          active.source.stop(t + fadeMs / 1e3);
        } else {
          active.source.stop();
        }
      } catch {
      }
    }
    function startBgmNow(key, opts, gen) {
      loadingBgmKey = key;
      void resolveBuffer(key).then((buffer) => {
        if (gen === bgmGeneration && loadingBgmKey === key) {
          loadingBgmKey = null;
        }
        if (disposed || gen !== bgmGeneration || !buffer || !ctx || !bgmGain) {
          return;
        }
        if (ctx.state === "suspended") {
          pendingBgm = { key, opts };
          return;
        }
        const source = ctx.createBufferSource();
        const gain = ctx.createGain();
        const targetVol = clamp01(opts.volume ?? 1);
        source.buffer = buffer;
        source.loop = opts.loop ?? true;
        source.connect(gain);
        gain.connect(bgmGain);
        const fadeMs = Math.max(0, opts.fadeMs ?? 0);
        if (fadeMs > 0 && gain.gain.linearRampToValueAtTime) {
          const t = ctx.currentTime;
          gain.gain.setValueAtTime?.(0, t);
          gain.gain.linearRampToValueAtTime(targetVol, t + fadeMs / 1e3);
        } else {
          gain.gain.value = targetVol;
        }
        source.onended = () => {
          if (currentBgm?.source === source) {
            currentBgm = null;
          }
        };
        source.start();
        currentBgm = { key, source, gain };
      });
    }
    function playBgm(keyOrUrl, opts = {}) {
      if (disposed) return;
      if (currentBgm?.key === keyOrUrl || loadingBgmKey === keyOrUrl) return;
      stopBgm(opts.fadeMs ?? 0);
      const gen = ++bgmGeneration;
      const audioCtx = ensureContext();
      if (!audioCtx || audioCtx.state === "suspended") {
        pendingBgm = { key: keyOrUrl, opts };
        return;
      }
      startBgmNow(keyOrUrl, opts, gen);
    }
    async function unlock() {
      if (disposed) return;
      const audioCtx = ensureContext();
      if (!audioCtx) return;
      if (audioCtx.state === "suspended") {
        try {
          await audioCtx.resume();
        } catch {
          return;
        }
      }
      if (audioCtx.state === "running") {
        abort.abort();
        if (pendingBgm && !disposed) {
          const { key, opts } = pendingBgm;
          pendingBgm = null;
          startBgmNow(key, opts, bgmGeneration);
        }
      }
    }
    const abort = new AbortController();
    const win = globalThis.window;
    if (win?.addEventListener) {
      const onGesture = () => {
        void unlock();
      };
      win.addEventListener("pointerdown", onGesture, { signal: abort.signal });
      win.addEventListener("keydown", onGesture, { signal: abort.signal });
    }
    return {
      get context() {
        return ctx;
      },
      get bgmGain() {
        return bgmGain;
      },
      get sfxGain() {
        return sfxGain;
      },
      unlock,
      async load(tracks) {
        if (disposed) return { loaded: [], failed: Object.keys(tracks) };
        const loaded = [];
        const failed = [];
        await Promise.all(
          Object.entries(tracks).map(([key, url]) => {
            registeredKeys.add(key);
            const task = (async () => {
              const bytes = await fetchBytes(url);
              if (!bytes || disposed) {
                failed.push(key);
                return;
              }
              if (ctx) {
                try {
                  const buf = await ctx.decodeAudioData(bytes.slice(0));
                  if (disposed) {
                    failed.push(key);
                    return;
                  }
                  decoded.set(key, buf);
                  loaded.push(key);
                  return;
                } catch {
                  failed.push(key);
                  return;
                }
              }
              rawBytes.set(key, bytes);
              loaded.push(key);
            })();
            const tracked = task.finally(() => {
              if (pendingLoads.get(key) === tracked) {
                pendingLoads.delete(key);
              }
            });
            pendingLoads.set(key, tracked);
            return tracked;
          })
        );
        return { loaded, failed };
      },
      playBgm,
      stopBgm,
      playSfx(keyOrUrl, opts = {}) {
        if (disposed || muted) return;
        const audioCtx = ensureContext();
        if (!audioCtx || audioCtx.state === "suspended" || !sfxGain) return;
        const minGap = opts.minGapMs ?? defaultSfxMinGapMs;
        const t = now();
        const prev = lastSfxAt.get(keyOrUrl);
        if (minGap > 0 && prev !== void 0 && t - prev < minGap) return;
        lastSfxAt.set(keyOrUrl, t);
        void resolveBuffer(keyOrUrl).then((buffer) => {
          if (disposed || muted || !buffer || !ctx || !sfxGain) return;
          const source = ctx.createBufferSource();
          const gain = ctx.createGain();
          source.buffer = buffer;
          const baseRate = opts.rate ?? 1;
          const jitter = opts.jitter ?? 0;
          if (source.playbackRate) {
            source.playbackRate.value = jitter > 0 ? Math.max(0.25, baseRate + (Math.random() * 2 - 1) * jitter) : baseRate;
          }
          gain.gain.value = clamp01(opts.volume ?? 1);
          source.connect(gain);
          gain.connect(sfxGain);
          source.start();
        });
      },
      setMuted(next) {
        muteExplicitlySet = true;
        muted = Boolean(next);
        syncGains();
        if (muteStorageKey) writeSavedMute(muteStorageKey, muted);
      },
      toggleMute() {
        muteExplicitlySet = true;
        muted = !muted;
        syncGains();
        if (muteStorageKey) writeSavedMute(muteStorageKey, muted);
        return muted;
      },
      isMuted: () => muted,
      setBgmVolume(volume) {
        bgmVolume = clamp01(volume);
        syncGains();
      },
      setSfxVolume(volume) {
        sfxVolume = clamp01(volume);
        syncGains();
      },
      dispose() {
        disposed = true;
        stopBgm();
        abort.abort();
        const toClose = ctx;
        ctx = null;
        masterGain = null;
        bgmGain = null;
        sfxGain = null;
        void toClose?.close?.().catch(() => {
        });
      }
    };
  }

  // src/audio.ts
  var SFX_TRACKS = {
    bgm: "assets/audio/jungle_bgm.mp3",
    whoosh: "assets/audio/whoosh.wav",
    thud_light: "assets/audio/thud_light.wav",
    thud_heavy: "assets/audio/thud_heavy.wav",
    rock_crack: "assets/audio/rock_crack.wav",
    monkey_chirp: "assets/audio/monkey_chirp.wav",
    banana_pickup: "assets/audio/banana_pickup.wav",
    checkpoint: "assets/audio/checkpoint.wav",
    victory: "assets/audio/victory.wav",
    ui_click: "assets/audio/ui_click.wav"
  };
  var GameAudio = class {
    manager;
    loaded = false;
    loadingPromise = null;
    bgmStarted = false;
    constructor() {
      this.manager = createAudio({
        bgmVolume: 0.34,
        sfxVolume: 0.78,
        muteStorageKey: "jungle_climb_muted",
        defaultSfxMinGapMs: 50
      });
    }
    unlockAndStartBgm() {
      this.manager.unlock();
      if (!this.loadingPromise) {
        this.loadingPromise = this.manager.load(SFX_TRACKS).then(() => {
          this.loaded = true;
          if (!this.bgmStarted) {
            this.bgmStarted = true;
            this.manager.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 500 });
          }
        }).catch(() => {
        });
      } else if (this.loaded && !this.bgmStarted) {
        this.bgmStarted = true;
        this.manager.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 400 });
      }
    }
    toggleMute() {
      this.manager.unlock();
      return this.manager.toggleMute();
    }
    isMuted() {
      return this.manager.isMuted();
    }
    play(key, volume = 0.8, jitter = 0.08, minGapMs = 60, rate = 1) {
      if (!this.loaded) return;
      this.manager.playSfx(key, { volume, jitter, minGapMs, rate });
    }
    playJump() {
      this.play("monkey_chirp", 0.52, 0.12, 160, 1.02);
    }
    playWallJump() {
      this.play("whoosh", 0.48, 0.1, 100, 1.18);
      this.play("monkey_chirp", 0.56, 0.1, 150, 1.16);
    }
    playLand() {
      this.play("thud_light", 0.5, 0.12, 95);
    }
    playHazardHit() {
      this.play("thud_heavy", 0.72, 0.06, 180, 0.92);
      this.play("rock_crack", 0.55, 0.08, 180, 1);
    }
    playBanana(isBunch = false) {
      if (isBunch) {
        this.play("banana_pickup", 0.9, 0.03, 40, 1.18);
        this.play("checkpoint", 0.35, 0.03, 120, 1.35);
      } else {
        this.play("banana_pickup", 0.78, 0.06, 45, 1);
      }
    }
    playCheckpoint() {
      this.play("checkpoint", 0.85, 0.03, 250);
    }
    playVictory() {
      this.play("victory", 0.9, 0, 500);
    }
    playClick() {
      this.play("ui_click", 0.65, 0.04, 40);
    }
  };

  // src/level.ts
  function createLevel1() {
    return {
      id: 1,
      name: "Jungle Beginning",
      subtitle: "Easy mossy platforms and gentle jumps to learn the climb.",
      worldWidth: 1200,
      baseY: 0,
      summitY: -1600,
      maxHeightMeters: 50,
      bgTint: 16777215,
      spawn: { x: 180, y: 0 },
      shrine: { x: 600, y: -1600 },
      platforms: [
        { id: "l1_wl", x: -60, y: -2e3, w: 96, h: 2150, isWall: true },
        { id: "l1_wr", x: 1164, y: -2e3, w: 96, h: 2150, isWall: true },
        { id: "l1_floor", x: 36, y: 0, w: 1128, h: 120 },
        // Sweep 1 (Left -> Right, easy 120px rise, 60px gaps)
        { id: "l1_p1", x: 340, y: -120, w: 255, h: 52 },
        { id: "l1_p2", x: 655, y: -240, w: 250, h: 52 },
        { id: "l1_p3", x: 925, y: -365, w: 230, h: 54 },
        // Sweep 2 (Right -> Left)
        { id: "l1_p4", x: 635, y: -490, w: 245, h: 52 },
        { id: "l1_p5", x: 345, y: -615, w: 245, h: 52 },
        // Checkpoint 1 terrace (25m)
        { id: "l1_cp1", x: 50, y: -740, w: 265, h: 60 },
        // Sweep 3 (Left -> Right)
        { id: "l1_p6", x: 365, y: -865, w: 240, h: 52 },
        { id: "l1_p7", x: 660, y: -990, w: 240, h: 52 },
        { id: "l1_p8", x: 925, y: -1115, w: 230, h: 54 },
        // Sweep 4 (Right -> Left)
        { id: "l1_p9", x: 635, y: -1240, w: 240, h: 52 },
        { id: "l1_p10", x: 345, y: -1365, w: 240, h: 52 },
        { id: "l1_p11", x: 60, y: -1485, w: 245, h: 54 },
        // Level 1 Summit Shrine Terrace
        { id: "l1_summit", x: 350, y: -1600, w: 500, h: 64 }
      ],
      hazards: [],
      checkpoints: [
        { id: "l1_chk1", x: 155, y: -740, label: "Mossy Clearing", heightMeters: 23 }
      ],
      // 14 singles + 2 bunches = 20 bananas
      bananas: [
        { id: "l1_b1", x: 300, y: -75, value: 1 },
        { id: "l1_b2", x: 465, y: -180, value: 1 },
        { id: "l1_b3", x: 625, y: -275, value: 1 },
        { id: "l1_b4", x: 780, y: -300, value: 1 },
        { id: "l1_b5", x: 1045, y: -430, value: 3, isBunch: true },
        { id: "l1_b6", x: 755, y: -550, value: 1 },
        { id: "l1_b7", x: 465, y: -675, value: 1 },
        { id: "l1_b8", x: 250, y: -800, value: 1 },
        { id: "l1_b9", x: 485, y: -925, value: 1 },
        { id: "l1_b10", x: 780, y: -1050, value: 1 },
        { id: "l1_b11", x: 1045, y: -1180, value: 3, isBunch: true },
        { id: "l1_b12", x: 755, y: -1300, value: 1 },
        { id: "l1_b13", x: 465, y: -1425, value: 1 },
        { id: "l1_b14", x: 180, y: -1545, value: 1 },
        { id: "l1_b15", x: 455, y: -1660, value: 1 },
        { id: "l1_b16", x: 745, y: -1660, value: 1 }
      ]
    };
  }
  function createLevel2() {
    return {
      id: 2,
      name: "Vine Adventure",
      subtitle: "Ride swaying jungle vines across higher canopy terraces.",
      worldWidth: 1200,
      baseY: 0,
      summitY: -2240,
      maxHeightMeters: 70,
      bgTint: 15138792,
      spawn: { x: 165, y: 0 },
      shrine: { x: 600, y: -2240 },
      platforms: [
        { id: "l2_wl", x: -60, y: -2650, w: 96, h: 2800, isWall: true },
        { id: "l2_wr", x: 1164, y: -2650, w: 96, h: 2800, isWall: true },
        { id: "l2_floor", x: 36, y: 0, w: 1128, h: 120 },
        // Zone 1: Canopy Start + First Moving Vine (Left -> Right)
        { id: "l2_p1", x: 320, y: -130, w: 200, h: 50 },
        {
          id: "l2_v1",
          x: 640,
          y: -260,
          w: 170,
          h: 34,
          style: "vine",
          move: { axis: "x", range: 95, speed: 1.55, phase: 0 },
          vineAnchorY: -540
        },
        { id: "l2_p2", x: 940, y: -390, w: 215, h: 54 },
        // Zone 1 Sweep Back (Right -> Left) with vertical lifting vine
        {
          id: "l2_v2",
          x: 640,
          y: -535,
          w: 165,
          h: 34,
          style: "vine",
          move: { axis: "y", range: 60, speed: 1.65, phase: 0.5 },
          vineAnchorY: -830
        },
        { id: "l2_p3", x: 350, y: -640, w: 200, h: 50 },
        // Checkpoint 1 (24m)
        { id: "l2_cp1", x: 50, y: -770, w: 235, h: 58 },
        // Zone 2: Twin Swaying Vines (Left -> Right)
        {
          id: "l2_v3",
          x: 390,
          y: -900,
          w: 165,
          h: 34,
          style: "vine",
          move: { axis: "x", range: 85, speed: 1.75, phase: 0.2 },
          vineAnchorY: -1190
        },
        {
          id: "l2_v4",
          x: 685,
          y: -1035,
          w: 165,
          h: 34,
          style: "vine",
          move: { axis: "x", range: 85, speed: 1.75, phase: 3.14 },
          vineAnchorY: -1330
        },
        { id: "l2_p4", x: 945, y: -1165, w: 210, h: 54 },
        // Zone 2 Return (Right -> Left)
        { id: "l2_p5", x: 655, y: -1295, w: 190, h: 50 },
        {
          id: "l2_v5",
          x: 375,
          y: -1430,
          w: 160,
          h: 34,
          style: "vine",
          move: { axis: "y", range: 65, speed: 1.8, phase: 1.2 },
          vineAnchorY: -1720
        },
        // Checkpoint 2 (48m)
        { id: "l2_cp2", x: 50, y: -1540, w: 235, h: 58 },
        // Zone 3: High Vine Gauntlet -> Summit
        { id: "l2_p6", x: 350, y: -1670, w: 190, h: 50 },
        {
          id: "l2_v6",
          x: 655,
          y: -1800,
          w: 160,
          h: 34,
          style: "vine",
          move: { axis: "x", range: 105, speed: 1.9, phase: 0 },
          vineAnchorY: -2080
        },
        { id: "l2_p7", x: 945, y: -1930, w: 210, h: 54 },
        {
          id: "l2_v7",
          x: 675,
          y: -2065,
          w: 160,
          h: 34,
          style: "vine",
          move: { axis: "x", range: 95, speed: 1.85, phase: 1.6 },
          vineAnchorY: -2320
        },
        { id: "l2_p8", x: 345, y: -2125, w: 185, h: 50 },
        // Level 2 Summit Terrace
        { id: "l2_summit", x: 460, y: -2240, w: 430, h: 64 }
      ],
      hazards: [],
      checkpoints: [
        { id: "l2_chk1", x: 145, y: -770, label: "Vine Canopy", heightMeters: 24 },
        { id: "l2_chk2", x: 145, y: -1540, label: "Hanging Gardens", heightMeters: 48 }
      ],
      // 16 singles + 4 bunches = 28 bananas
      bananas: [
        { id: "l2_b1", x: 420, y: -190, value: 1 },
        { id: "l2_b2", x: 640, y: -320, value: 1 },
        { id: "l2_b3", x: 785, y: -320, value: 1 },
        { id: "l2_b4", x: 1050, y: -455, value: 3, isBunch: true },
        { id: "l2_b5", x: 720, y: -610, value: 1 },
        { id: "l2_b6", x: 450, y: -700, value: 1 },
        { id: "l2_b7", x: 240, y: -830, value: 1 },
        { id: "l2_b8", x: 470, y: -960, value: 1 },
        { id: "l2_b9", x: 765, y: -1095, value: 1 },
        { id: "l2_b10", x: 1050, y: -1230, value: 3, isBunch: true },
        { id: "l2_b11", x: 750, y: -1355, value: 1 },
        { id: "l2_b12", x: 455, y: -1510, value: 1 },
        { id: "l2_b13", x: 235, y: -1600, value: 1 },
        { id: "l2_b14", x: 445, y: -1730, value: 1 },
        { id: "l2_b15", x: 735, y: -1865, value: 3, isBunch: true },
        { id: "l2_b16", x: 1050, y: -1990, value: 1 },
        { id: "l2_b17", x: 755, y: -2125, value: 1 },
        { id: "l2_b18", x: 435, y: -2185, value: 1 },
        { id: "l2_b19", x: 525, y: -2300, value: 1 },
        { id: "l2_b20", x: 765, y: -2305, value: 3, isBunch: true }
      ]
    };
  }
  function createLevel3() {
    return {
      id: 3,
      name: "Ancient Ruins",
      subtitle: "Leap across narrow stone pillars and uncover hidden banana alcoves.",
      worldWidth: 1200,
      baseY: 0,
      summitY: -2720,
      maxHeightMeters: 85,
      bgTint: 16772303,
      spawn: { x: 145, y: 0 },
      shrine: { x: 600, y: -2720 },
      platforms: [
        { id: "l3_wl", x: -60, y: -3150, w: 96, h: 3300, isWall: true },
        { id: "l3_wr", x: 1164, y: -3150, w: 96, h: 3300, isWall: true },
        { id: "l3_floor", x: 36, y: 0, w: 1128, h: 120 },
        // Zone 1: Narrow Ruin Pillars (bigger gaps 115..145px, narrow 125..145px tops)
        { id: "l3_p1", x: 280, y: -135, w: 145, h: 135, style: "pillar" },
        { id: "l3_p2", x: 550, y: -270, w: 135, h: 270, style: "pillar" },
        { id: "l3_p3", x: 810, y: -405, w: 135, h: 150, style: "pillar" },
        { id: "l3_p4", x: 1020, y: -540, w: 140, h: 56 },
        // Hidden Alcove 1 (tucked high right against wall_right, wall-jumpable!)
        { id: "l3_sec1", x: 1040, y: -790, w: 120, h: 42 },
        // Sweep Back (Right -> Left)
        { id: "l3_p5", x: 760, y: -675, w: 135, h: 52, style: "pillar" },
        { id: "l3_p6", x: 485, y: -810, w: 130, h: 52, style: "pillar" },
        // Checkpoint 1 (29m)
        { id: "l3_cp1", x: 50, y: -935, w: 220, h: 58 },
        // Stepping stone to CP1
        { id: "l3_p6b", x: 315, y: -935, w: 105, h: 48, style: "pillar" },
        // Zone 2: Broken Aqueduct Pillars (Left -> Right)
        { id: "l3_p7", x: 390, y: -1075, w: 130, h: 52, style: "pillar" },
        { id: "l3_p8", x: 645, y: -1215, w: 125, h: 52, style: "pillar" },
        { id: "l3_p9", x: 905, y: -1350, w: 130, h: 52, style: "pillar" },
        // Wall-jump column on right side
        { id: "l3_p10", x: 1015, y: -1490, w: 145, h: 56 },
        // Sweep Back (Right -> Left)
        { id: "l3_p11", x: 745, y: -1625, w: 125, h: 52, style: "pillar" },
        { id: "l3_p12", x: 475, y: -1760, w: 125, h: 52, style: "pillar" },
        // Hidden Alcove 2 (tucked far left above CP2)
        { id: "l3_sec2", x: 42, y: -2115, w: 125, h: 42 },
        // Checkpoint 2 (59m)
        { id: "l3_cp2", x: 50, y: -1890, w: 225, h: 58 },
        { id: "l3_p12b", x: 310, y: -1890, w: 105, h: 48, style: "pillar" },
        // Zone 3: Ruined Spire Steps -> Summit
        { id: "l3_p13", x: 395, y: -2030, w: 125, h: 52, style: "pillar" },
        { id: "l3_p14", x: 650, y: -2170, w: 125, h: 52, style: "pillar" },
        { id: "l3_p15", x: 910, y: -2305, w: 135, h: 52, style: "pillar" },
        { id: "l3_p16", x: 655, y: -2445, w: 130, h: 52, style: "pillar" },
        { id: "l3_p17", x: 380, y: -2585, w: 135, h: 52, style: "pillar" },
        // Hidden Alcove 3 (far right near top)
        { id: "l3_sec3", x: 1030, y: -2565, w: 128, h: 42 },
        // Level 3 Summit Terrace
        { id: "l3_summit", x: 430, y: -2720, w: 410, h: 64 }
      ],
      hazards: [],
      checkpoints: [
        { id: "l3_chk1", x: 145, y: -935, label: "Pillar Courtyard", heightMeters: 29 },
        { id: "l3_chk2", x: 145, y: -1890, label: "Sunken Vaults", heightMeters: 59 }
      ],
      // 18 singles + 6 bunches (3 hidden!) = 36 bananas
      bananas: [
        { id: "l3_b1", x: 352, y: -195, value: 1 },
        { id: "l3_b2", x: 618, y: -330, value: 1 },
        { id: "l3_b3", x: 878, y: -465, value: 1 },
        { id: "l3_b4", x: 1090, y: -600, value: 1 },
        // Hidden Banana Bunch 1!
        { id: "l3_h1", x: 1100, y: -855, value: 3, isBunch: true, isHidden: true },
        { id: "l3_b5", x: 828, y: -735, value: 1 },
        { id: "l3_b6", x: 550, y: -870, value: 1 },
        { id: "l3_b7", x: 368, y: -995, value: 1 },
        { id: "l3_b8", x: 455, y: -1135, value: 1 },
        { id: "l3_b9", x: 708, y: -1275, value: 1 },
        { id: "l3_b10", x: 970, y: -1410, value: 3, isBunch: true },
        { id: "l3_b11", x: 1085, y: -1550, value: 1 },
        { id: "l3_b12", x: 808, y: -1685, value: 1 },
        { id: "l3_b13", x: 538, y: -1820, value: 1 },
        { id: "l3_b14", x: 362, y: -1950, value: 1 },
        // Hidden Banana Bunch 2!
        { id: "l3_h2", x: 102, y: -2180, value: 3, isBunch: true, isHidden: true },
        { id: "l3_b15", x: 458, y: -2090, value: 1 },
        { id: "l3_b16", x: 712, y: -2230, value: 3, isBunch: true },
        { id: "l3_b17", x: 975, y: -2365, value: 1 },
        { id: "l3_b18", x: 720, y: -2505, value: 1 },
        // Hidden Banana Bunch 3!
        { id: "l3_h3", x: 1094, y: -2630, value: 3, isBunch: true, isHidden: true },
        { id: "l3_b19", x: 448, y: -2645, value: 1 },
        { id: "l3_b20", x: 515, y: -2780, value: 1 },
        { id: "l3_b21", x: 725, y: -2785, value: 3, isBunch: true }
      ]
    };
  }
  function createLevel4() {
    return {
      id: 4,
      name: "Sky Climber",
      subtitle: "Scale dizzying sky ledges while dodging patrolling stone traps.",
      worldWidth: 1200,
      baseY: 0,
      summitY: -3200,
      maxHeightMeters: 100,
      bgTint: 14480639,
      spawn: { x: 150, y: 0 },
      shrine: { x: 600, y: -3200 },
      platforms: [
        { id: "l4_wl", x: -60, y: -3650, w: 96, h: 3800, isWall: true },
        { id: "l4_wr", x: 1164, y: -3650, w: 96, h: 3800, isWall: true },
        { id: "l4_floor", x: 36, y: 0, w: 1128, h: 120 },
        // Zone 1: Cloud Steps (0m - 25m)
        { id: "l4_p1", x: 315, y: -140, w: 160, h: 48 },
        { id: "l4_p2", x: 605, y: -280, w: 155, h: 48 },
        { id: "l4_p3", x: 910, y: -420, w: 175, h: 52 },
        {
          id: "l4_m1",
          x: 615,
          y: -560,
          w: 150,
          h: 36,
          style: "vine",
          move: { axis: "x", range: 100, speed: 2, phase: 0 },
          vineAnchorY: -860
        },
        { id: "l4_p4", x: 330, y: -695, w: 155, h: 48 },
        // Checkpoint 1 (26m)
        { id: "l4_cp1", x: 50, y: -825, w: 215, h: 56 },
        // Zone 2: Guardian Corridor (26m - 51m)
        { id: "l4_p5", x: 350, y: -965, w: 155, h: 48 },
        { id: "l4_p6", x: 625, y: -1105, w: 165, h: 48 },
        { id: "l4_p7", x: 925, y: -1245, w: 195, h: 52 },
        {
          id: "l4_m2",
          x: 635,
          y: -1385,
          w: 145,
          h: 36,
          style: "vine",
          move: { axis: "y", range: 65, speed: 1.9, phase: 0.4 },
          vineAnchorY: -1700
        },
        { id: "l4_p8", x: 345, y: -1505, w: 150, h: 48 },
        // Checkpoint 2 (51m)
        { id: "l4_cp2", x: 50, y: -1635, w: 215, h: 56 },
        // Zone 3: Sky Bridges & Moving Obstacles (51m - 76m)
        { id: "l4_p9", x: 345, y: -1775, w: 145, h: 48 },
        {
          id: "l4_m3",
          x: 615,
          y: -1915,
          w: 150,
          h: 36,
          style: "vine",
          move: { axis: "x", range: 105, speed: 2.15, phase: 1 },
          vineAnchorY: -2220
        },
        { id: "l4_p10", x: 930, y: -2055, w: 190, h: 52 },
        { id: "l4_p11", x: 645, y: -2195, w: 150, h: 48 },
        { id: "l4_p12", x: 350, y: -2330, w: 150, h: 48 },
        // Checkpoint 3 (77m)
        { id: "l4_cp3", x: 50, y: -2460, w: 215, h: 56 },
        // Zone 4: Upper Sky Spire (77m - 100m)
        { id: "l4_p13", x: 355, y: -2600, w: 145, h: 48 },
        { id: "l4_p14", x: 635, y: -2740, w: 150, h: 48 },
        {
          id: "l4_m4",
          x: 925,
          y: -2880,
          w: 145,
          h: 36,
          style: "vine",
          move: { axis: "y", range: 55, speed: 2.05, phase: 0 },
          vineAnchorY: -3160
        },
        { id: "l4_p15", x: 650, y: -3010, w: 145, h: 48 },
        { id: "l4_p16", x: 360, y: -3100, w: 145, h: 48 },
        // Level 4 Summit Terrace
        { id: "l4_summit", x: 465, y: -3200, w: 420, h: 64 }
      ],
      // Patrolling Stone Guardian Obstacles (clearly telegraphed with rail tracks)
      hazards: [
        {
          id: "l4_hz1",
          x: 685,
          y: -365,
          w: 44,
          h: 44,
          move: { axis: "x", range: 115, speed: 1.9, phase: 0 }
        },
        {
          id: "l4_hz2",
          x: 680,
          y: -1185,
          w: 46,
          h: 46,
          move: { axis: "x", range: 135, speed: 2.1, phase: 1.2 }
        },
        {
          id: "l4_hz3",
          x: 525,
          y: -2275,
          w: 46,
          h: 46,
          move: { axis: "x", range: 140, speed: 2.2, phase: 0.5 }
        },
        {
          id: "l4_hz4",
          x: 685,
          y: -2825,
          w: 46,
          h: 46,
          move: { axis: "x", range: 125, speed: 2.35, phase: 2 }
        }
      ],
      checkpoints: [
        { id: "l4_chk1", x: 140, y: -825, label: "Windy Ledge", heightMeters: 26 },
        { id: "l4_chk2", x: 140, y: -1635, label: "Cloud Watch", heightMeters: 51 },
        { id: "l4_chk3", x: 140, y: -2460, label: "Sky Spire", heightMeters: 77 }
      ],
      // 22 singles + 6 bunches = 40 bananas
      bananas: [
        { id: "l4_b1", x: 395, y: -200, value: 1 },
        { id: "l4_b2", x: 680, y: -340, value: 1 },
        { id: "l4_b3", x: 995, y: -485, value: 3, isBunch: true },
        { id: "l4_b4", x: 690, y: -620, value: 1 },
        { id: "l4_b5", x: 405, y: -755, value: 1 },
        { id: "l4_b6", x: 225, y: -885, value: 1 },
        { id: "l4_b7", x: 425, y: -1025, value: 1 },
        { id: "l4_b8", x: 705, y: -1165, value: 1 },
        { id: "l4_b9", x: 1020, y: -1310, value: 3, isBunch: true },
        { id: "l4_b10", x: 705, y: -1460, value: 1 },
        { id: "l4_b11", x: 420, y: -1565, value: 1 },
        { id: "l4_b12", x: 225, y: -1695, value: 1 },
        { id: "l4_b13", x: 415, y: -1835, value: 1 },
        { id: "l4_b14", x: 690, y: -1980, value: 3, isBunch: true },
        { id: "l4_b15", x: 1025, y: -2115, value: 1 },
        { id: "l4_b16", x: 720, y: -2255, value: 1 },
        { id: "l4_b17", x: 425, y: -2390, value: 1 },
        { id: "l4_b18", x: 225, y: -2520, value: 1 },
        { id: "l4_b19", x: 425, y: -2660, value: 1 },
        { id: "l4_b20", x: 710, y: -2805, value: 3, isBunch: true },
        { id: "l4_b21", x: 995, y: -2955, value: 1 },
        { id: "l4_b22", x: 720, y: -3070, value: 1 },
        { id: "l4_b23", x: 430, y: -3160, value: 1 },
        { id: "l4_b24", x: 525, y: -3260, value: 1 },
        { id: "l4_b25", x: 725, y: -3265, value: 3, isBunch: true },
        { id: "l4_b26", x: 600, y: -3320, value: 3, isBunch: true },
        { id: "l4_b27", x: 350, y: -65, value: 1 },
        { id: "l4_b28", x: 850, y: -65, value: 1 }
      ]
    };
  }
  function createLevel5() {
    return {
      id: 5,
      name: "Summit Challenge",
      subtitle: "Conquer the ultimate ascent to the Ancient Temple and claim the Golden Banana!",
      worldWidth: 1200,
      baseY: 0,
      summitY: -3840,
      maxHeightMeters: 120,
      bgTint: 16769208,
      hasTemple: true,
      spawn: { x: 145, y: 0 },
      shrine: { x: 600, y: -3840 },
      platforms: [
        { id: "l5_wl", x: -60, y: -4350, w: 96, h: 4500, isWall: true },
        { id: "l5_wr", x: 1164, y: -4350, w: 96, h: 4500, isWall: true },
        { id: "l5_floor", x: 36, y: 0, w: 1128, h: 120 },
        // Zone 1: Temple Foothills (0m - 30m, y = 0 -> -960)
        { id: "l5_p1", x: 300, y: -140, w: 135, h: 52, style: "pillar" },
        {
          id: "l5_v1",
          x: 565,
          y: -280,
          w: 140,
          h: 34,
          style: "vine",
          move: { axis: "x", range: 95, speed: 2.1, phase: 0 },
          vineAnchorY: -590
        },
        { id: "l5_p2", x: 865, y: -420, w: 130, h: 52, style: "pillar" },
        { id: "l5_p3", x: 1020, y: -560, w: 135, h: 54 },
        { id: "l5_p4", x: 745, y: -700, w: 130, h: 52, style: "pillar" },
        { id: "l5_p5", x: 455, y: -835, w: 130, h: 52, style: "pillar" },
        // Checkpoint 1 (30m)
        { id: "l5_cp1", x: 50, y: -960, w: 215, h: 58 },
        { id: "l5_p5b", x: 300, y: -960, w: 100, h: 46, style: "pillar" },
        // Zone 2: Vine & Trap Canyon (30m - 60m, y = -960 -> -1920)
        { id: "l5_p6", x: 355, y: -1100, w: 135, h: 50, style: "pillar" },
        {
          id: "l5_v2",
          x: 630,
          y: -1240,
          w: 140,
          h: 34,
          style: "vine",
          move: { axis: "x", range: 105, speed: 2.25, phase: 0.7 },
          vineAnchorY: -1550
        },
        { id: "l5_p7", x: 940, y: -1380, w: 165, h: 52 },
        {
          id: "l5_v3",
          x: 675,
          y: -1525,
          w: 140,
          h: 34,
          style: "vine",
          move: { axis: "y", range: 65, speed: 2.1, phase: 0 },
          vineAnchorY: -1830
        },
        { id: "l5_p8", x: 380, y: -1655, w: 135, h: 50, style: "pillar" },
        { id: "l5_p9", x: 185, y: -1790, w: 130, h: 50, style: "pillar" },
        // Checkpoint 2 (60m)
        { id: "l5_cp2", x: 50, y: -1920, w: 215, h: 58 },
        // Zone 3: Ancient Sky Pillars (60m - 90m, y = -1920 -> -2880)
        { id: "l5_p10", x: 340, y: -2060, w: 125, h: 50, style: "pillar" },
        { id: "l5_p11", x: 605, y: -2200, w: 125, h: 50, style: "pillar" },
        { id: "l5_p12", x: 875, y: -2340, w: 130, h: 50, style: "pillar" },
        { id: "l5_p13", x: 1020, y: -2480, w: 135, h: 54 },
        {
          id: "l5_v4",
          x: 720,
          y: -2620,
          w: 135,
          h: 34,
          style: "vine",
          move: { axis: "x", range: 110, speed: 2.35, phase: 1.4 },
          vineAnchorY: -2920
        },
        { id: "l5_p14", x: 375, y: -2755, w: 130, h: 50, style: "pillar" },
        // Checkpoint 3 (90m)
        { id: "l5_cp3", x: 50, y: -2880, w: 215, h: 58 },
        // Zone 4: Final Temple Ascent (90m - 120m, y = -2880 -> -3840)
        { id: "l5_p15", x: 345, y: -3020, w: 130, h: 50, style: "pillar" },
        {
          id: "l5_v5",
          x: 625,
          y: -3160,
          w: 135,
          h: 34,
          style: "vine",
          move: { axis: "x", range: 100, speed: 2.4, phase: 0 },
          vineAnchorY: -3460
        },
        { id: "l5_p16", x: 925, y: -3300, w: 155, h: 52 },
        {
          id: "l5_v6",
          x: 675,
          y: -3445,
          w: 135,
          h: 34,
          style: "vine",
          move: { axis: "y", range: 60, speed: 2.2, phase: 0.9 },
          vineAnchorY: -3750
        },
        { id: "l5_p17", x: 390, y: -3580, w: 135, h: 50, style: "pillar" },
        { id: "l5_p18", x: 155, y: -3715, w: 145, h: 52, style: "temple" },
        // === Ancient Jungle Temple Summit (120m, y = -3840) ===
        { id: "l5_summit", x: 310, y: -3840, w: 580, h: 72, style: "temple" }
      ],
      hazards: [
        {
          id: "l5_hz1",
          x: 620,
          y: -775,
          w: 44,
          h: 44,
          move: { axis: "x", range: 130, speed: 2.15, phase: 0 }
        },
        {
          id: "l5_hz2",
          x: 520,
          y: -1730,
          w: 46,
          h: 46,
          move: { axis: "x", range: 145, speed: 2.3, phase: 1.1 }
        },
        {
          id: "l5_hz3",
          x: 745,
          y: -2280,
          w: 46,
          h: 46,
          move: { axis: "x", range: 135, speed: 2.35, phase: 0.4 }
        },
        {
          id: "l5_hz4",
          x: 515,
          y: -3100,
          w: 46,
          h: 46,
          move: { axis: "x", range: 140, speed: 2.45, phase: 2.2 }
        },
        {
          id: "l5_hz5",
          x: 530,
          y: -3660,
          w: 44,
          h: 44,
          move: { axis: "x", range: 120, speed: 2.5, phase: 0.8 }
        }
      ],
      checkpoints: [
        { id: "l5_chk1", x: 140, y: -960, label: "Temple Gate", heightMeters: 30 },
        { id: "l5_chk2", x: 140, y: -1920, label: "Guardian Bridge", heightMeters: 60 },
        { id: "l5_chk3", x: 140, y: -2880, label: "Golden Steps", heightMeters: 90 }
      ],
      // 26 singles + 8 bunches = 50 bananas!
      bananas: [
        // Zone 1 (6 singles + 2 bunches = 12)
        { id: "l5_b1", x: 368, y: -200, value: 1 },
        { id: "l5_b2", x: 635, y: -340, value: 1 },
        { id: "l5_b3", x: 930, y: -480, value: 1 },
        { id: "l5_b4", x: 1085, y: -625, value: 3, isBunch: true },
        { id: "l5_b5", x: 810, y: -760, value: 1 },
        { id: "l5_b6", x: 520, y: -895, value: 1 },
        { id: "l5_b7", x: 350, y: -1020, value: 1 },
        { id: "l5_b8", x: 225, y: -1025, value: 3, isBunch: true },
        // Zone 2 (6 singles + 2 bunches = 12)
        { id: "l5_b9", x: 422, y: -1160, value: 1 },
        { id: "l5_b10", x: 700, y: -1300, value: 1 },
        { id: "l5_b11", x: 1020, y: -1445, value: 3, isBunch: true },
        { id: "l5_b12", x: 745, y: -1600, value: 1 },
        { id: "l5_b13", x: 448, y: -1715, value: 1 },
        { id: "l5_b14", x: 250, y: -1850, value: 1 },
        { id: "l5_b15", x: 225, y: -1980, value: 1 },
        { id: "l5_b16", x: 1065, y: -1660, value: 3, isBunch: true, isHidden: true },
        // Zone 3 (7 singles + 2 bunches = 13)
        { id: "l5_b17", x: 402, y: -2120, value: 1 },
        { id: "l5_b18", x: 668, y: -2260, value: 1 },
        { id: "l5_b19", x: 940, y: -2400, value: 1 },
        { id: "l5_b20", x: 1085, y: -2545, value: 3, isBunch: true },
        { id: "l5_b21", x: 785, y: -2680, value: 1 },
        { id: "l5_b22", x: 440, y: -2815, value: 1 },
        { id: "l5_b23", x: 225, y: -2940, value: 1 },
        { id: "l5_b24", x: 410, y: -3080, value: 1 },
        { id: "l5_b25", x: 690, y: -3225, value: 3, isBunch: true },
        // Zone 4 + Temple Summit (7 singles + 2 bunches = 13)
        { id: "l5_b26", x: 1e3, y: -3360, value: 1 },
        { id: "l5_b27", x: 742, y: -3520, value: 1 },
        { id: "l5_b28", x: 458, y: -3640, value: 1 },
        { id: "l5_b29", x: 228, y: -3775, value: 1 },
        { id: "l5_b30", x: 390, y: -3905, value: 1 },
        { id: "l5_b31", x: 810, y: -3905, value: 1 },
        { id: "l5_b32", x: 465, y: -3935, value: 3, isBunch: true },
        { id: "l5_b33", x: 735, y: -3935, value: 3, isBunch: true },
        { id: "l5_b34", x: 600, y: -3990, value: 1 }
      ]
    };
  }
  var LEVEL_BUILDERS = {
    1: createLevel1,
    2: createLevel2,
    3: createLevel3,
    4: createLevel4,
    5: createLevel5
  };
  var TOTAL_LEVELS = 5;
  function getLevelData(levelId) {
    const clamped = Math.max(1, Math.min(TOTAL_LEVELS, Math.floor(levelId)));
    return LEVEL_BUILDERS[clamped]();
  }
  var LEVEL_META_LIST = [1, 2, 3, 4, 5].map((id) => {
    const data = getLevelData(id);
    const totalBananas = data.bananas.reduce((sum, b) => sum + (b.value ?? 1), 0);
    return {
      id: data.id,
      name: data.name,
      subtitle: data.subtitle,
      maxHeightMeters: data.maxHeightMeters,
      totalBananas
    };
  });

  // src/scenes/GameScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/physics.ts
  var MONKEY_HALF_W = 18;
  var MONKEY_HEIGHT = 56;
  var GRAVITY = 1380;
  var FALL_GRAVITY_MULT = 1.24;
  var JUMP_CUT_MULT = 0.52;
  var MAX_FALL_SPEED = 940;
  var WALL_SLIDE_SPEED = 145;
  var MAX_RUN_SPEED = 345;
  var GROUND_ACCEL = 2500;
  var GROUND_FRICTION = 2150;
  var AIR_ACCEL = 1850;
  var AIR_DRAG = 320;
  var JUMP_VEL = -715;
  var WALL_JUMP_VX = 345;
  var WALL_JUMP_VY = -690;
  var COYOTE_TIME = 0.12;
  var JUMP_BUFFER_TIME = 0.14;
  var WALL_COYOTE_TIME = 0.13;
  var WALL_JUMP_LOCK_TIME = 0.11;
  function createInitialMonkeyState(x, y) {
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
      squashY: 1
    };
  }
  function buildColliders(platforms) {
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
      move: p.move
    }));
  }
  function buildHazards(hazards) {
    return hazards.map((h) => ({
      id: h.id,
      baseX: h.x,
      baseY: h.y,
      x: h.x,
      y: h.y,
      w: h.w,
      h: h.h,
      move: h.move
    }));
  }
  function updateMovingEntities(colliders, hazards, simTime) {
    for (const r of colliders) {
      if (!r.move) {
        r.dx = 0;
        r.dy = 0;
        continue;
      }
      const offset = Math.sin(simTime * r.move.speed + (r.move.phase ?? 0)) * r.move.range;
      const nextX = r.move.axis === "x" ? r.baseX + offset : r.baseX;
      const nextY = r.move.axis === "y" ? r.baseY + offset : r.baseY;
      r.dx = nextX - r.x;
      r.dy = nextY - r.y;
      r.x = nextX;
      r.y = nextY;
    }
    for (const h of hazards) {
      if (!h.move) continue;
      const offset = Math.sin(simTime * h.move.speed + (h.move.phase ?? 0)) * h.move.range;
      h.x = h.move.axis === "x" ? h.baseX + offset : h.baseX;
      h.y = h.move.axis === "y" ? h.baseY + offset : h.baseY;
    }
  }
  function checkHazardCollision(s, hazards) {
    const mLeft = s.x - MONKEY_HALF_W + 5;
    const mRight = s.x + MONKEY_HALF_W - 5;
    const mTop = s.y - MONKEY_HEIGHT + 8;
    const mBottom = s.y - 5;
    for (const h of hazards) {
      const pad = 6;
      if (mRight > h.x + pad && mLeft < h.x + h.w - pad && mBottom > h.y + pad && mTop < h.y + h.h - pad) {
        return h;
      }
    }
    return null;
  }
  function detectWallContact(s, colliders) {
    const probe = 4;
    const mTop = s.y - MONKEY_HEIGHT + 8;
    const mBottom = s.y - 8;
    for (const r of colliders) {
      if (r.h < 40) continue;
      if (mBottom <= r.y || mTop >= r.y + r.h) continue;
      const rightEdge = s.x + MONKEY_HALF_W;
      if (rightEdge >= r.x - probe && rightEdge <= r.x + 6) {
        return 1;
      }
      const leftEdge = s.x - MONKEY_HALF_W;
      if (leftEdge <= r.x + r.w + probe && leftEdge >= r.x + r.w - 6) {
        return -1;
      }
    }
    return 0;
  }
  function stepPhysics(s, colliders, input, dt) {
    const events = {
      jumped: false,
      wallJumped: false,
      wallJumpX: 0,
      wallJumpY: 0,
      wallJumpDir: 0,
      landedHeavy: false
    };
    if (s.onGround && s.standingOnId) {
      const plat = colliders.find((c) => c.id === s.standingOnId);
      if (plat && (plat.dx !== 0 || plat.dy !== 0)) {
        s.x += plat.dx;
        s.y += plat.dy;
      }
    }
    s.wallJumpLockTimer = Math.max(0, s.wallJumpLockTimer - dt);
    if (input.jumpPressed) {
      s.jumpBufferTimer = JUMP_BUFFER_TIME;
    } else {
      s.jumpBufferTimer = Math.max(0, s.jumpBufferTimer - dt);
    }
    s.squashX += (1 - s.squashX) * Math.min(1, dt * 14);
    s.squashY += (1 - s.squashY) * Math.min(1, dt * 14);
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
    if (s.onGround) {
      s.coyoteTimer = COYOTE_TIME;
    } else {
      s.coyoteTimer = Math.max(0, s.coyoteTimer - dt);
    }
    if (!s.onGround && s.wallDir !== 0) {
      s.wallCoyoteTimer = WALL_COYOTE_TIME;
      s.lastWallDir = s.wallDir;
    } else {
      s.wallCoyoteTimer = Math.max(0, s.wallCoyoteTimer - dt);
    }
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
    if (!input.jumpHeld && s.vy < -220) {
      s.vy *= Math.pow(JUMP_CUT_MULT, dt * 16);
    }
    const gravMult = s.vy > 0 ? FALL_GRAVITY_MULT : 1;
    s.vy = Math.min(MAX_FALL_SPEED, s.vy + GRAVITY * gravMult * dt);
    if (s.wallSliding && s.vy > WALL_SLIDE_SPEED) {
      s.vy = WALL_SLIDE_SPEED;
    }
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

  // src/scenes/GameScene.ts
  var FIXED_DT = 1 / 60;
  var GameScene = class extends import_phaser.default.Scene {
    bus = new eventemitter3_default();
    audio;
    currentLevelId = 1;
    level;
    // Simulation state
    screenMode = "title";
    paused = false;
    simAccum = 0;
    simTime = 0;
    elapsedSec = 0;
    score = 0;
    activeCheckpointIdx = -1;
    collectedBananaIds = /* @__PURE__ */ new Set();
    collectedBananaCount = 0;
    totalBananaCount = 0;
    litCheckpoints = /* @__PURE__ */ new Set();
    monkey;
    colliders = [];
    hazards = [];
    wallSlideDustTimer = 0;
    invulnTimer = 0;
    // Visual objects
    bgImage;
    worldObjects = [];
    vineGraphics;
    movingPlatformVisuals = /* @__PURE__ */ new Map();
    movingPlatformDefs = /* @__PURE__ */ new Map();
    hazardVisuals = /* @__PURE__ */ new Map();
    monkeySprite;
    checkpointSprites = /* @__PURE__ */ new Map();
    bananaVisuals = /* @__PURE__ */ new Map();
    shrineSprite;
    shrineGlow;
    templeRewardBanana = null;
    dustEmitter;
    goldEmitter;
    // Input state
    keys;
    prevGamepadJump = false;
    // External touch controls (from HTML touch buttons)
    touchMoveX = 0;
    touchJumpQueued = false;
    touchJumpHeld = false;
    // Camera tracking
    camTargetX = 600;
    camTargetY = -120;
    lastHudEmit = 0;
    boundResize;
    constructor() {
      super({ key: "GameScene" });
    }
    setAudio(audio) {
      this.audio = audio;
    }
    getCurrentLevelId() {
      return this.currentLevelId;
    }
    preload() {
      this.load.image("bg_jungle", "assets/backgrounds/jungle_canopy.png");
      this.load.spritesheet("monkey", "assets/sprites/monkey_sheet_4x1.png", {
        frameWidth: 512,
        frameHeight: 512
      });
      this.load.image("stone_mossy", "assets/sprites/stone_mossy.png");
      this.load.spritesheet("stone_cracked", "assets/sprites/stone_cracked_sheet_2x1.png", {
        frameWidth: 512,
        frameHeight: 512
      });
      this.load.spritesheet("checkpoint", "assets/sprites/checkpoint_sheet_2x1.png", {
        frameWidth: 512,
        frameHeight: 512
      });
      this.load.image("golden_shrine", "assets/sprites/golden_shrine.png");
      this.load.image("banana", "assets/sprites/banana.png");
    }
    create() {
      this.level = getLevelData(this.currentLevelId);
      this.totalBananaCount = this.level.bananas.reduce((sum, b) => sum + (b.value ?? 1), 0);
      this.resetRunData();
      this.ensureParticleTextures();
      this.bgImage = this.add.image(0, 0, "bg_jungle").setOrigin(0.5, 0.5).setScrollFactor(0).setDepth(-20);
      if (this.level.bgTint && this.level.bgTint !== 16777215) {
        this.bgImage.setTint(this.level.bgTint);
      }
      this.vineGraphics = this.add.graphics().setDepth(4);
      this.buildWorldVisuals();
      this.monkeySprite = this.add.sprite(this.monkey.x, this.monkey.y, "monkey", 0).setOrigin(0.5, 0.99).setScale(0.255).setDepth(20);
      this.dustEmitter = this.add.particles(0, 0, "px_dust", {
        speed: { min: 40, max: 170 },
        angle: { min: 0, max: 360 },
        scale: { start: 0.85, end: 0.1 },
        alpha: { start: 0.82, end: 0 },
        lifespan: { min: 240, max: 460 },
        gravityY: 160,
        emitting: false
      }).setDepth(25);
      this.goldEmitter = this.add.particles(0, 0, "px_gold", {
        speed: { min: 65, max: 260 },
        angle: { min: 0, max: 360 },
        scale: { start: 1.05, end: 0 },
        alpha: { start: 1, end: 0 },
        lifespan: { min: 380, max: 760 },
        gravityY: 120,
        emitting: false
      }).setDepth(27);
      this.setupInputs();
      this.camTargetX = this.monkey.x;
      this.camTargetY = this.monkey.y - 110;
      this.cameras.main.centerOn(this.camTargetX, this.camTargetY);
      this.boundResize = (size) => this.handleResize(size.width, size.height);
      this.handleResize(this.scale.width, this.scale.height);
      this.scale.on("resize", this.boundResize);
      this.events.once("shutdown", () => {
        this.scale.off("resize", this.boundResize);
      });
      this.syncVisuals(0);
      this.emitHud(true);
      this.bus.emit("ready");
    }
    ensureParticleTextures() {
      if (!this.textures.exists("px_dust")) {
        const g = this.make.graphics({ x: 0, y: 0 });
        g.fillStyle(16115140, 1);
        g.fillCircle(8, 8, 8);
        g.generateTexture("px_dust", 16, 16);
        g.destroy();
      }
      if (!this.textures.exists("px_gold")) {
        const g = this.make.graphics({ x: 0, y: 0 });
        g.fillStyle(16769098, 1);
        g.fillCircle(7, 7, 7);
        g.fillStyle(16777215, 0.85);
        g.fillCircle(5, 5, 2.5);
        g.generateTexture("px_gold", 14, 14);
        g.destroy();
      }
    }
    clearWorldVisuals() {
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
    trackWorldObj(obj) {
      this.worldObjects.push(obj);
      return obj;
    }
    buildWorldVisuals() {
      this.clearWorldVisuals();
      if (this.bgImage) {
        if (this.level.bgTint && this.level.bgTint !== 16777215) {
          this.bgImage.setTint(this.level.bgTint);
        } else {
          this.bgImage.clearTint();
        }
      }
      for (const p of this.level.platforms) {
        if (p.move) {
          const container = this.trackWorldObj(this.add.container(p.x, p.y).setDepth(7));
          const segCount = Math.max(1, Math.round(p.w / 95));
          const segW = p.w / segCount;
          for (let i = 0; i < segCount; i++) {
            const img = this.add.image(segW * i + segW / 2, p.h / 2 - 2, "stone_mossy").setDisplaySize(segW * 1.15, p.h * 1.35);
            if (p.style === "vine") {
              img.setTint(8118379);
            }
            container.add(img);
          }
          if (p.style === "vine") {
            const leafStrip = this.add.rectangle(p.w / 2, p.h - 2, p.w * 0.92, 6, 3115574, 0.9);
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
              this.add.image(p.x + p.w / 2, p.y + segH * i + segH / 2, "stone_mossy").setDisplaySize(p.w * 1.14, segH * 1.18).setDepth(5)
            );
            if (i > 0) {
              img.setTint(14205861);
            }
          }
        } else if (p.style === "pillar") {
          const tileH = Math.min(84, p.h);
          const rows = Math.max(1, Math.ceil(p.h / tileH));
          const segH = p.h / rows;
          for (let r = 0; r < rows; r++) {
            const img = this.trackWorldObj(
              this.add.image(p.x + p.w / 2, p.y + segH * r + segH / 2 - 2, "stone_mossy").setDisplaySize(p.w * 1.12, segH * 1.2).setDepth(6)
            );
            if (r > 0) {
              img.setTint(13284758);
            } else {
              img.setTint(15917764);
            }
          }
        } else {
          const segTarget = 160;
          const count = Math.max(1, Math.round(p.w / segTarget));
          const segW = p.w / count;
          for (let i = 0; i < count; i++) {
            const img = this.trackWorldObj(
              this.add.image(p.x + segW * i + segW / 2, p.y + p.h / 2 - 2, "stone_mossy").setDisplaySize(segW * 1.13, p.h * 1.2).setDepth(6)
            );
            if (p.style === "temple") {
              img.setTint(16770211);
            }
          }
        }
      }
      for (const h of this.level.hazards) {
        const container = this.trackWorldObj(this.add.container(h.x + h.w / 2, h.y + h.h / 2).setDepth(14));
        const aura = this.add.circle(0, 0, Math.max(h.w, h.h) * 0.68, 16731177, 0.28);
        const sp = this.add.sprite(0, 0, "stone_cracked", 1).setDisplaySize(h.w * 1.25, h.h * 1.25).setTint(16752253);
        const core = this.add.circle(0, 0, 7, 16768857, 0.9);
        container.add([aura, sp, core]);
        this.hazardVisuals.set(h.id, container);
      }
      for (const cp of this.level.checkpoints) {
        const sp = this.trackWorldObj(
          this.add.sprite(cp.x, cp.y + 4, "checkpoint", 0).setOrigin(0.5, 0.99).setScale(0.36).setDepth(9)
        );
        this.checkpointSprites.set(cp.id, sp);
      }
      if (this.level.hasTemple) {
        const sx = this.level.shrine.x;
        const sy = this.level.shrine.y;
        this.trackWorldObj(this.add.rectangle(sx, sy - 140, 390, 280, 3875856, 0.55).setDepth(4));
        this.trackWorldObj(this.add.rectangle(sx, sy - 145, 340, 250, 16766023, 0.12).setDepth(4));
        for (const offsetX of [-185, 185]) {
          for (let row = 0; row < 4; row++) {
            this.trackWorldObj(
              this.add.image(sx + offsetX, sy - 35 - row * 64, "stone_mossy").setDisplaySize(66, 74).setTint(16110737).setDepth(7)
            );
          }
        }
        for (let i = -2; i <= 2; i++) {
          this.trackWorldObj(
            this.add.image(sx + i * 86, sy - 285, "stone_mossy").setDisplaySize(102, 56).setTint(16768910).setDepth(8)
          );
        }
        const rewardAura = this.add.circle(0, 0, 44, 16770142, 0.36);
        const rewardHalo = this.add.circle(0, 0, 28, 16777215, 0.35);
        const rewardBanana = this.add.image(0, 0, "banana").setScale(0.28).setTint(16774568);
        this.templeRewardBanana = this.trackWorldObj(
          this.add.container(sx, sy - 205, [rewardAura, rewardHalo, rewardBanana]).setDepth(15)
        );
      }
      this.shrineGlow = this.trackWorldObj(
        this.add.circle(this.level.shrine.x, this.level.shrine.y - 100, 96, 16768857, 0.24).setDepth(8)
      );
      this.shrineSprite = this.trackWorldObj(
        this.add.image(this.level.shrine.x, this.level.shrine.y + 6, "golden_shrine").setOrigin(0.5, 0.985).setScale(0.46).setDepth(11)
      );
      for (const b of this.level.bananas) {
        if (b.isBunch) {
          const glowColor = b.isHidden ? 8454122 : 16769625;
          const glow = this.add.circle(0, 0, b.isHidden ? 38 : 32, glowColor, 0.3);
          const leftB = this.add.image(-12, 3, "banana").setScale(0.165).setAngle(-22);
          const rightB = this.add.image(12, 3, "banana").setScale(0.165).setAngle(22);
          const centerB = this.add.image(0, -3, "banana").setScale(0.185);
          const container = this.trackWorldObj(
            this.add.container(b.x, b.y, [glow, leftB, rightB, centerB]).setDepth(13)
          );
          this.bananaVisuals.set(b.id, container);
        } else {
          const sp = this.trackWorldObj(
            this.add.image(b.x, b.y, "banana").setOrigin(0.5, 0.5).setScale(0.175).setDepth(12)
          );
          this.bananaVisuals.set(b.id, sp);
        }
      }
    }
    setupInputs() {
      const kb = this.input.keyboard;
      if (kb) {
        this.keys = {
          a: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.A),
          d: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.D),
          w: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.W),
          r: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.R),
          space: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.SPACE),
          left: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.LEFT),
          right: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.RIGHT),
          up: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.UP)
        };
      }
      this.input.on("pointerdown", () => {
        if (this.screenMode === "playing") {
          this.audio?.unlockAndStartBgm();
        }
      });
    }
    handleResize(width, height) {
      const cam = this.cameras?.main;
      if (!cam) return;
      const isPortrait = height > width;
      const desiredSpan = isPortrait ? 680 : 1060;
      const zoom = import_phaser.default.Math.Clamp(width / desiredSpan, 0.52, 1.18);
      cam.setZoom(zoom);
      if (this.bgImage) {
        this.bgImage.setPosition(width / 2, height / 2);
        const scaleX = width / this.bgImage.width;
        const scaleY = height / this.bgImage.height;
        this.bgImage.setScale(Math.max(scaleX, scaleY) * 1.06 / zoom);
      }
    }
    resetRunData() {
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
    loadLevel(levelId, autoPlay) {
      this.currentLevelId = levelId;
      this.level = getLevelData(levelId);
      this.totalBananaCount = this.level.bananas.reduce((sum, b) => sum + (b.value ?? 1), 0);
      this.resetRunData();
      this.buildWorldVisuals();
      this.screenMode = autoPlay ? "playing" : "title";
      this.paused = false;
      this.camTargetX = this.monkey.x;
      this.camTargetY = this.monkey.y - 110;
      this.cameras.main.centerOn(this.camTargetX, this.camTargetY);
      this.syncVisuals(0);
      this.emitHud(true);
    }
    setScreenMode(mode) {
      this.screenMode = mode;
      if (mode === "playing") {
        this.paused = false;
      }
      this.emitHud(true);
    }
    startGame(levelId) {
      this.audio?.unlockAndStartBgm();
      this.audio?.playClick();
      if (typeof levelId === "number" && levelId !== this.currentLevelId) {
        this.loadLevel(levelId, true);
        return;
      }
      if (this.screenMode === "victory") {
        this.restartGame();
        return;
      }
      this.screenMode = "playing";
      this.paused = false;
      this.emitHud(true);
    }
    restartGame() {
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
      this.screenMode = "playing";
      this.paused = false;
      this.camTargetX = this.monkey.x;
      this.camTargetY = this.monkey.y - 110;
      this.cameras.main.centerOn(this.camTargetX, this.camTargetY);
      this.syncVisuals(0);
      this.emitHud(true);
    }
    respawnAtCheckpoint(silent = false) {
      if (this.screenMode !== "playing") return;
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
        this.bus.emit("toast", this.activeCheckpointIdx >= 0 ? "Returned to Checkpoint" : "Returned to Start");
      }
    }
    triggerTouchJumpDown() {
      if (this.screenMode !== "playing") return;
      this.audio?.unlockAndStartBgm();
      this.touchJumpQueued = true;
      this.touchJumpHeld = true;
    }
    triggerTouchJumpUp() {
      this.touchJumpHeld = false;
    }
    setPaused(p) {
      this.paused = p;
    }
    getSnapshot() {
      const heightPx = Math.max(0, this.level.baseY - this.monkey.y);
      const totalPx = Math.max(1, this.level.baseY - this.level.summitY);
      const pct = import_phaser.default.Math.Clamp(heightPx / totalPx * 100, 0, 100);
      const meters = Math.round(pct / 100 * this.level.maxHeightMeters);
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
        muted: this.audio ? this.audio.isMuted() : false
      };
    }
    getPlayerDebug() {
      return {
        x: Math.round(this.monkey.x),
        y: Math.round(this.monkey.y),
        vx: Math.round(this.monkey.vx),
        vy: Math.round(this.monkey.vy),
        onGround: this.monkey.onGround,
        wallSliding: this.monkey.wallSliding,
        wallDir: this.monkey.wallDir
      };
    }
    simStep(seconds) {
      const steps = Math.max(1, Math.round(seconds / FIXED_DT));
      for (let i = 0; i < steps; i++) {
        this.stepSimulation(FIXED_DT);
      }
      this.syncVisuals(this.time.now);
      this.emitHud(true);
    }
    update(time, delta) {
      if (this.paused) return;
      const dt = Math.min(delta / 1e3, 0.05);
      if (this.screenMode === "playing") {
        if (this.keys && import_phaser.default.Input.Keyboard.JustDown(this.keys.r)) {
          this.respawnAtCheckpoint();
        }
        this.simAccum += dt;
        while (this.simAccum >= FIXED_DT) {
          this.stepSimulation(FIXED_DT);
          this.simAccum -= FIXED_DT;
        }
      } else {
        this.simTime += dt;
        updateMovingEntities(this.colliders, this.hazards, this.simTime);
      }
      this.syncVisuals(time);
      if (time - this.lastHudEmit > 90) {
        this.emitHud(false);
        this.lastHudEmit = time;
      }
    }
    gatherInput() {
      let moveX = this.touchMoveX;
      let jumpPressed = this.touchJumpQueued;
      let jumpHeld = this.touchJumpHeld;
      this.touchJumpQueued = false;
      if (this.keys) {
        if (this.keys.a.isDown || this.keys.left.isDown) moveX -= 1;
        if (this.keys.d.isDown || this.keys.right.isDown) moveX += 1;
        if (import_phaser.default.Input.Keyboard.JustDown(this.keys.w) || import_phaser.default.Input.Keyboard.JustDown(this.keys.up) || import_phaser.default.Input.Keyboard.JustDown(this.keys.space)) {
          jumpPressed = true;
        }
        if (this.keys.w.isDown || this.keys.up.isDown || this.keys.space.isDown) {
          jumpHeld = true;
        }
      }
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
      moveX = import_phaser.default.Math.Clamp(moveX, -1, 1);
      return {
        moveX,
        jumpPressed,
        jumpHeld
      };
    }
    spawnPickupText(x, y, label, isBunch) {
      const txt = this.add.text(x, y - 10, label, {
        fontFamily: "Lilita One, system-ui, sans-serif",
        fontSize: isBunch ? "26px" : "20px",
        color: isBunch ? "#fff078" : "#ffd447",
        stroke: "#3d2108",
        strokeThickness: 5
      }).setOrigin(0.5, 0.5).setDepth(30);
      this.tweens.add({
        targets: txt,
        y: y - (isBunch ? 68 : 48),
        alpha: 0,
        scale: isBunch ? 1.25 : 1.05,
        duration: isBunch ? 720 : 540,
        ease: "Cubic.easeOut",
        onComplete: () => txt.destroy()
      });
    }
    stepSimulation(dt) {
      this.elapsedSec += dt;
      this.simTime += dt;
      if (this.invulnTimer > 0) {
        this.invulnTimer = Math.max(0, this.invulnTimer - dt);
      }
      updateMovingEntities(this.colliders, this.hazards, this.simTime);
      const input = this.gatherInput();
      const ev = stepPhysics(this.monkey, this.colliders, input, dt);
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
      if (this.monkey.wallSliding) {
        this.wallSlideDustTimer -= dt;
        if (this.wallSlideDustTimer <= 0) {
          this.wallSlideDustTimer = 0.085;
          this.dustEmitter.explode(
            2,
            this.monkey.x + this.monkey.wallDir * MONKEY_HALF_W,
            this.monkey.y - 26
          );
        }
      } else {
        this.wallSlideDustTimer = 0;
      }
      if (this.invulnTimer <= 0 && this.hazards.length > 0) {
        const hit = checkHazardCollision(this.monkey, this.hazards);
        if (hit) {
          this.invulnTimer = 1.1;
          this.audio?.playHazardHit();
          this.dustEmitter.explode(16, this.monkey.x, this.monkey.y - 24);
          navigator.vibrate?.(25);
          this.cameras.main.shake(160, 8e-3);
          this.respawnAtCheckpoint(true);
          this.bus.emit("toast", "Hit a stone trap! Respawned at checkpoint");
        }
      }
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
          this.bus.emit("toast", `Checkpoint: ${cp.label} (${cp.heightMeters}m)`);
          this.emitHud(true);
        }
      }
      for (const b of this.level.bananas) {
        if (this.collectedBananaIds.has(b.id)) continue;
        const dx = this.monkey.x - b.x;
        const dy = this.monkey.y - 28 - b.y;
        const radius = b.isBunch ? 52 : 44;
        if (dx * dx + dy * dy < radius * radius) {
          const val = b.value ?? 1;
          this.collectedBananaIds.add(b.id);
          this.collectedBananaCount += val;
          this.score += b.isBunch ? b.isHidden ? 500 : 350 : 100;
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
      const sdx = this.monkey.x - this.level.shrine.x;
      const sdy = this.monkey.y - this.level.shrine.y;
      if (Math.abs(sdx) < 95 && Math.abs(sdy) < 95) {
        this.screenMode = "victory";
        this.score += 1e3 + this.level.id * 250;
        this.monkey.vx = 0;
        this.monkey.vy = 0;
        this.goldEmitter.explode(55, this.level.shrine.x, this.level.shrine.y - 90);
        this.audio?.playVictory();
        this.emitHud(true);
        this.bus.emit("victory", {
          levelId: this.level.id,
          levelName: this.level.name,
          elapsedSec: this.elapsedSec,
          bananas: this.collectedBananaCount,
          totalBananas: this.totalBananaCount,
          score: this.score
        });
      }
    }
    syncVisuals(time) {
      this.vineGraphics.clear();
      for (const c of this.colliders) {
        if (!c.move) continue;
        const vis = this.movingPlatformVisuals.get(c.id);
        if (vis) {
          vis.setPosition(c.x, c.y);
        }
        const def = this.movingPlatformDefs.get(c.id);
        if (def?.style === "vine") {
          const anchorY = def.vineAnchorY ?? c.baseY - 260;
          const leftRopeX = c.x + 22;
          const rightRopeX = c.x + c.w - 22;
          const anchorLeftX = c.baseX + 22;
          const anchorRightX = c.baseX + c.w - 22;
          this.vineGraphics.lineStyle(5, 2515754, 0.92);
          this.vineGraphics.beginPath();
          this.vineGraphics.moveTo(anchorLeftX, anchorY);
          this.vineGraphics.lineTo(leftRopeX, c.y + 8);
          this.vineGraphics.moveTo(anchorRightX, anchorY);
          this.vineGraphics.lineTo(rightRopeX, c.y + 8);
          this.vineGraphics.strokePath();
          this.vineGraphics.lineStyle(2, 6476888, 0.85);
          this.vineGraphics.beginPath();
          this.vineGraphics.moveTo(anchorLeftX + 1, anchorY);
          this.vineGraphics.lineTo(leftRopeX + 1, c.y + 8);
          this.vineGraphics.moveTo(anchorRightX + 1, anchorY);
          this.vineGraphics.lineTo(rightRopeX + 1, c.y + 8);
          this.vineGraphics.strokePath();
        }
      }
      for (const h of this.hazards) {
        if (h.move) {
          this.vineGraphics.lineStyle(4, 6040350, 0.55);
          this.vineGraphics.beginPath();
          if (h.move.axis === "x") {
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
          vis.setRotation(Math.sin(time * 6e-3) * 0.14);
        }
      }
      const idleBob = this.screenMode === "title" || this.screenMode === "level_select" ? Math.sin(time * 4e-3) * 3 : 0;
      this.monkeySprite.setPosition(this.monkey.x, this.monkey.y + idleBob);
      if (this.monkey.wallSliding && this.monkey.wallDir !== 0) {
        this.monkeySprite.setFlipX(this.monkey.wallDir < 0);
      } else {
        this.monkeySprite.setFlipX(this.monkey.facing < 0);
      }
      this.monkeySprite.setScale(0.255 * this.monkey.squashX, 0.255 * this.monkey.squashY);
      if (this.invulnTimer > 0) {
        this.monkeySprite.setAlpha(Math.floor(this.invulnTimer * 16) % 2 === 0 ? 0.45 : 1);
      } else {
        this.monkeySprite.setAlpha(1);
      }
      let frame = 0;
      if (this.screenMode === "victory") {
        frame = 3;
      } else if (this.monkey.wallSliding) {
        frame = 1;
      } else if (!this.monkey.onGround) {
        frame = 2;
      } else if (Math.abs(this.monkey.vx) > 45) {
        frame = 1;
      }
      this.monkeySprite.setFrame(frame);
      for (const b of this.level.bananas) {
        const vis = this.bananaVisuals.get(b.id);
        if (vis && vis.visible) {
          vis.y = b.y + Math.sin(time * 42e-4 + b.x * 0.02) * (b.isBunch ? 6.5 : 5);
        }
      }
      if (this.shrineGlow) {
        this.shrineGlow.setScale(1 + Math.sin(time * 35e-4) * 0.08);
      }
      if (this.templeRewardBanana) {
        this.templeRewardBanana.y = this.level.shrine.y - 205 + Math.sin(time * 4e-3) * 9;
        this.templeRewardBanana.setScale(1 + Math.sin(time * 5e-3) * 0.06);
      }
      const isMenu = this.screenMode === "title" || this.screenMode === "level_select";
      const desiredX = isMenu ? 540 : import_phaser.default.Math.Clamp(this.monkey.x, 340, this.level.worldWidth - 340);
      const desiredY = isMenu ? -135 : this.monkey.y - 120;
      this.camTargetX += (desiredX - this.camTargetX) * 0.12;
      this.camTargetY += (desiredY - this.camTargetY) * 0.12;
      this.cameras.main.centerOn(this.camTargetX, this.camTargetY);
    }
    emitHud(force) {
      const snap = this.getSnapshot();
      this.bus.emit("hud", snap);
      if (force) {
        this.lastHudEmit = this.time.now;
      }
    }
  };

  // src/main.ts
  var SAVE_KEY = "jungle_climb_save";
  var DEFAULT_SAVE = {
    bestTimeSec: null,
    bestHeightMeters: 0,
    bestScore: 0,
    unlockedLevel: 1,
    completedLevels: [],
    lastPlayedLevel: 1,
    levelRecords: {}
  };
  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const mins = Math.floor(s / 60);
    const rem = s % 60;
    return `${mins}:${rem.toString().padStart(2, "0")}`;
  }
  function hydrateSave(raw) {
    if (!raw || typeof raw !== "object") {
      return {
        ...DEFAULT_SAVE,
        completedLevels: [],
        levelRecords: {}
      };
    }
    const completedSet = /* @__PURE__ */ new Set();
    if (Array.isArray(raw.completedLevels)) {
      for (const id of raw.completedLevels) {
        if (Number.isFinite(id) && id >= 1 && id <= TOTAL_LEVELS) {
          completedSet.add(Math.floor(id));
        }
      }
    }
    const levelRecords = {};
    if (raw.levelRecords && typeof raw.levelRecords === "object") {
      for (let id = 1; id <= TOTAL_LEVELS; id++) {
        const rec = raw.levelRecords[String(id)];
        if (rec && typeof rec === "object") {
          const completed = Boolean(rec.completed) || completedSet.has(id);
          if (completed) completedSet.add(id);
          levelRecords[id] = {
            completed,
            bestBananas: Number.isFinite(rec.bestBananas) ? Math.max(0, Number(rec.bestBananas)) : 0,
            bestScore: Number.isFinite(rec.bestScore) ? Math.max(0, Number(rec.bestScore)) : 0,
            bestTimeSec: Number.isFinite(rec.bestTimeSec) ? Number(rec.bestTimeSec) : null
          };
        }
      }
    }
    const maxCompleted = completedSet.size > 0 ? Math.max(...completedSet) : 0;
    const rawUnlocked = Number.isFinite(raw.unlockedLevel) ? Math.floor(raw.unlockedLevel) : 1;
    const unlockedLevel = Math.max(1, Math.min(TOTAL_LEVELS, Math.max(rawUnlocked, Math.min(TOTAL_LEVELS, maxCompleted + 1))));
    const rawLast = Number.isFinite(raw.lastPlayedLevel) ? Math.floor(raw.lastPlayedLevel) : 1;
    const lastPlayedLevel = Math.max(1, Math.min(unlockedLevel, rawLast));
    return {
      bestTimeSec: Number.isFinite(raw.bestTimeSec) ? raw.bestTimeSec : null,
      bestHeightMeters: Number.isFinite(raw.bestHeightMeters) ? raw.bestHeightMeters : 0,
      bestScore: Number.isFinite(raw.bestScore) ? raw.bestScore : 0,
      unlockedLevel,
      completedLevels: Array.from(completedSet).sort((a, b) => a - b),
      lastPlayedLevel,
      levelRecords
    };
  }
  async function boot() {
    try {
      await document.fonts.ready;
    } catch {
    }
    const audio = new GameAudio();
    const scene = new GameScene();
    scene.setAudio(audio);
    let saveData = hydrateSave(null);
    try {
      const loaded = await loadState(SAVE_KEY, DEFAULT_SAVE);
      saveData = hydrateSave(loaded);
    } catch {
    }
    const persistSave = () => {
      saveState(SAVE_KEY, saveData).catch(() => {
      });
    };
    registerAutoSave(() => saveData, { key: SAVE_KEY, intervalMs: 15e3 });
    const hudEl = document.getElementById("hud");
    const hudLevelBadgeEl = document.getElementById("hud-level-badge");
    const hudLevelNameEl = document.getElementById("hud-level-name");
    const progressFillEl = document.getElementById("hud-progress-fill");
    const heightEl = document.getElementById("hud-height");
    const bananaPillEl = document.getElementById("hud-banana-pill");
    const bananasEl = document.getElementById("hud-bananas");
    const btnHudLevels = document.getElementById("btn-hud-levels");
    const btnCheckpoint = document.getElementById("btn-checkpoint");
    const btnRestart = document.getElementById("btn-restart");
    const btnMute = document.getElementById("btn-mute");
    const toastEl = document.getElementById("toast");
    const hintBannerEl = document.getElementById("hint-banner");
    const touchControlsEl = document.getElementById("touch-controls");
    const touchLeftBtn = document.getElementById("touch-left");
    const touchRightBtn = document.getElementById("touch-right");
    const touchJumpBtn = document.getElementById("touch-jump");
    const titleOverlay = document.getElementById("title-overlay");
    const titleControlsCopy = document.getElementById("title-controls-copy");
    const titleBestEl = document.getElementById("title-best");
    const btnPlay = document.getElementById("btn-play");
    const btnOpenLevels = document.getElementById("btn-open-levels");
    const levelSelectOverlay = document.getElementById("level-select-overlay");
    const levelListEl = document.getElementById("level-list");
    const btnLevelsBack = document.getElementById("btn-levels-back");
    const victoryOverlay = document.getElementById("victory-overlay");
    const vicTitleEl = document.getElementById("vic-title");
    const vicSubtitleEl = document.getElementById("vic-subtitle");
    const vicTimeEl = document.getElementById("vic-time");
    const vicBananasEl = document.getElementById("vic-bananas");
    const vicScoreEl = document.getElementById("vic-score");
    const vicBestEl = document.getElementById("vic-best");
    const btnNextLevel = document.getElementById("btn-next-level");
    const btnPlayAgain = document.getElementById("btn-play-again");
    const btnVicLevels = document.getElementById("btn-vic-levels");
    let levelSelectReturnMode = "title";
    const isTouchDevice = window.matchMedia("(pointer: coarse)").matches || "ontouchstart" in window;
    if (isTouchDevice) {
      titleControlsCopy.innerHTML = `
      <div><strong>\u25C0 / \u25B6 Buttons:</strong> Run &amp; steer in mid-air</div>
      <div><strong>JUMP Button:</strong> Jump &amp; wall-jump off stone walls</div>
      <div><strong>Ride moving vines</strong>, dodge traps, and reach all <strong>5 summits</strong>!</div>
    `;
      hintBannerEl.textContent = "Use \u25C0 / \u25B6 to move \u2022 Tap JUMP on walls to wall-jump \u2022 Reach the Shrine!";
    } else {
      hintBannerEl.textContent = "A/D or Arrows Move \u2022 W / Up / Space Jump & Wall-Jump \u2022 R for Checkpoint";
    }
    const refreshBestLabels = () => {
      const clearedCount = saveData.completedLevels.length;
      const totalBestBananas = Object.values(saveData.levelRecords).reduce(
        (sum, r) => sum + (r.bestBananas || 0),
        0
      );
      const totalPossibleBananas = LEVEL_META_LIST.reduce((sum, m) => sum + m.totalBananas, 0);
      if (clearedCount > 0 || totalBestBananas > 0) {
        titleBestEl.textContent = `Levels Cleared: ${clearedCount}/${TOTAL_LEVELS} \u2022 Best Bananas: ${totalBestBananas}/${totalPossibleBananas}`;
      } else {
        titleBestEl.textContent = `5 Hand-Crafted Jungle Levels \u2022 Level 1 Ready`;
      }
    };
    let toastTimer = null;
    const showToast = (msg) => {
      toastEl.textContent = msg;
      toastEl.classList.add("show");
      if (toastTimer !== null) window.clearTimeout(toastTimer);
      toastTimer = window.setTimeout(() => {
        toastEl.classList.remove("show");
      }, 2200);
    };
    let hintTimer = null;
    const showBriefHint = () => {
      hintBannerEl.classList.remove("fading");
      hintBannerEl.classList.add("visible");
      if (hintTimer !== null) window.clearTimeout(hintTimer);
      hintTimer = window.setTimeout(() => {
        hintBannerEl.classList.add("fading");
        window.setTimeout(() => hintBannerEl.classList.remove("visible"), 450);
      }, 6500);
    };
    const renderLevelSelect = () => {
      levelListEl.innerHTML = "";
      for (const meta of LEVEL_META_LIST) {
        const isUnlocked = meta.id <= saveData.unlockedLevel;
        const rec = saveData.levelRecords[meta.id];
        const isCompleted = Boolean(rec?.completed) || saveData.completedLevels.includes(meta.id);
        const card = document.createElement("button");
        card.type = "button";
        card.className = `level-card${isCompleted ? " completed" : ""}${!isUnlocked ? " locked" : ""}`;
        card.dataset.levelId = String(meta.id);
        card.setAttribute("aria-disabled", String(!isUnlocked));
        const statsText = !isUnlocked ? `Complete Level ${meta.id - 1} to unlock \u2022 ${meta.maxHeightMeters}m climb` : isCompleted ? `Cleared \u2022 Best Bananas: ${rec?.bestBananas ?? 0}/${meta.totalBananas}${rec?.bestTimeSec != null ? ` \u2022 Best: ${formatTime(rec.bestTimeSec)}` : ""}` : `${meta.maxHeightMeters}m climb \u2022 ${meta.totalBananas} Bananas`;
        const actionLabel = !isUnlocked ? "LOCKED" : isCompleted ? "REPLAY" : "PLAY";
        card.innerHTML = `
        <div class="level-num">${isUnlocked ? meta.id : "\u{1F512}"}</div>
        <div class="level-info">
          <div class="level-title-row">
            <span class="level-name">Level ${meta.id}: ${meta.name}</span>
          </div>
          <div class="level-desc">${meta.subtitle}</div>
          <div class="level-stats">${statsText}</div>
        </div>
        <div class="level-action-pill">${actionLabel}</div>
      `;
        card.addEventListener("click", () => {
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
    btnPlay.disabled = true;
    btnPlay.style.opacity = "0.7";
    btnOpenLevels.disabled = true;
    btnOpenLevels.style.opacity = "0.7";
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#1b2f1e",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        autoCenter: import_phaser2.default.Scale.NO_CENTER
      },
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      scene: [scene]
    });
    game.canvas?.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
      scene.setPaused(true);
    });
    game.canvas?.addEventListener("webglcontextrestored", () => {
      scene.setPaused(false);
    });
    const startLevelById = (levelId) => {
      if (levelId < 1 || levelId > TOTAL_LEVELS || levelId > saveData.unlockedLevel) {
        return false;
      }
      saveData.lastPlayedLevel = levelId;
      persistSave();
      titleOverlay.classList.remove("visible");
      levelSelectOverlay.classList.remove("visible");
      victoryOverlay.classList.remove("visible");
      scene.loadLevel(levelId, true);
      audio.unlockAndStartBgm();
      audio.playClick();
      showBriefHint();
      return true;
    };
    const openLevelSelectScreen = (returnMode) => {
      levelSelectReturnMode = returnMode;
      renderLevelSelect();
      scene.setScreenMode("level_select");
      audio.playClick();
    };
    const syncWindowGame = (snap) => {
      if (!window.game) return;
      window.game.state.screen = snap.screen === "victory" ? "gameover" : snap.screen;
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
        screen: "title",
        currentLevel: saveData.lastPlayedLevel,
        levelName: LEVEL_META_LIST[0].name,
        unlockedLevel: saveData.unlockedLevel,
        completedLevels: [...saveData.completedLevels],
        score: 0,
        lives: 1,
        heightMeters: 0,
        bananas: 0,
        totalBananas: LEVEL_META_LIST[0].totalBananas,
        player: { x: 180, y: 0, vx: 0, vy: 0, onGround: false, wallSliding: false, wallDir: 0 }
      },
      sim: (seconds) => scene.simStep(seconds),
      pause: () => scene.setPaused(true),
      resume: () => scene.setPaused(false),
      start: () => {
        const targetLevel = Math.min(saveData.unlockedLevel, saveData.lastPlayedLevel || 1);
        startLevelById(targetLevel);
      },
      restart: () => {
        titleOverlay.classList.remove("visible");
        levelSelectOverlay.classList.remove("visible");
        victoryOverlay.classList.remove("visible");
        scene.restartGame();
        showBriefHint();
      },
      respawnAtCheckpoint: () => scene.respawnAtCheckpoint(),
      selectLevel: (levelId) => startLevelById(levelId),
      openLevelSelect: () => openLevelSelectScreen("title")
    };
    scene.bus.on("ready", () => {
      btnPlay.disabled = false;
      btnPlay.style.opacity = "1";
      btnOpenLevels.disabled = false;
      btnOpenLevels.style.opacity = "1";
    });
    let lastBananaCount = 0;
    let bananaPopTimer = null;
    scene.bus.on("hud", (snap) => {
      const isPlaying = snap.screen === "playing";
      hudEl.classList.toggle("visible", isPlaying);
      touchControlsEl.classList.toggle("visible", isPlaying && isTouchDevice);
      titleOverlay.classList.toggle("visible", snap.screen === "title");
      levelSelectOverlay.classList.toggle("visible", snap.screen === "level_select");
      victoryOverlay.classList.toggle("visible", snap.screen === "victory");
      hudLevelBadgeEl.textContent = `LVL ${snap.levelId}`;
      hudLevelNameEl.textContent = snap.levelName;
      progressFillEl.style.width = `${snap.progressPct.toFixed(1)}%`;
      heightEl.textContent = `${snap.heightMeters}m`;
      bananasEl.textContent = `${snap.bananas}/${snap.totalBananas}`;
      btnMute.textContent = snap.muted ? "Muted" : "Sound";
      if (snap.bananas > lastBananaCount) {
        bananaPillEl.classList.remove("pop");
        void bananaPillEl.offsetWidth;
        bananaPillEl.classList.add("pop");
        if (bananaPopTimer !== null) window.clearTimeout(bananaPopTimer);
        bananaPopTimer = window.setTimeout(() => bananaPillEl.classList.remove("pop"), 260);
      }
      lastBananaCount = snap.bananas;
      if (snap.heightMeters > saveData.bestHeightMeters) {
        saveData.bestHeightMeters = snap.heightMeters;
      }
      syncWindowGame(snap);
    });
    scene.bus.on("toast", (text) => {
      showToast(text);
      persistSave();
    });
    scene.bus.on("victory", (stats) => {
      const { levelId, levelName, elapsedSec, bananas, totalBananas, score } = stats;
      const prevRec = saveData.levelRecords[levelId];
      const isNewBestTime = !prevRec || prevRec.bestTimeSec === null || elapsedSec < prevRec.bestTimeSec;
      saveData.levelRecords[levelId] = {
        completed: true,
        bestBananas: Math.max(prevRec?.bestBananas ?? 0, bananas),
        bestScore: Math.max(prevRec?.bestScore ?? 0, score),
        bestTimeSec: isNewBestTime ? Math.round(elapsedSec * 10) / 10 : prevRec.bestTimeSec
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
      if (levelId === TOTAL_LEVELS) {
        vicTitleEl.textContent = "TEMPLE SUMMIT REACHED!";
        vicSubtitleEl.textContent = "You claimed the Golden Banana Reward and conquered all 5 levels of Jungle Climb!";
        btnNextLevel.style.display = "none";
      } else {
        vicTitleEl.textContent = `LEVEL ${levelId} COMPLETE!`;
        vicSubtitleEl.textContent = newlyUnlocked ? `${levelName} conquered! Level ${levelId + 1} is now unlocked!` : `${levelName} conquered! Ready for the next climb?`;
        btnNextLevel.style.display = "inline-flex";
        btnNextLevel.textContent = `NEXT: LVL ${levelId + 1}`;
      }
      vicTimeEl.textContent = formatTime(elapsedSec);
      vicBananasEl.textContent = `${bananas}/${totalBananas}`;
      vicScoreEl.textContent = String(score);
      const bestTime = saveData.levelRecords[levelId].bestTimeSec;
      vicBestEl.textContent = isNewBestTime ? `New Level Record: ${formatTime(bestTime)} \u2022 Best Bananas: ${saveData.levelRecords[levelId].bestBananas}/${totalBananas}` : `Best Time: ${formatTime(bestTime)} \u2022 Best Bananas: ${saveData.levelRecords[levelId].bestBananas}/${totalBananas}`;
      syncWindowGame(scene.getSnapshot());
    });
    btnPlay.addEventListener("click", () => {
      window.game?.start();
    });
    btnOpenLevels.addEventListener("click", () => {
      openLevelSelectScreen("title");
    });
    btnHudLevels.addEventListener("click", () => {
      openLevelSelectScreen("playing");
    });
    btnLevelsBack.addEventListener("click", () => {
      audio.playClick();
      scene.setScreenMode(levelSelectReturnMode);
    });
    btnNextLevel.addEventListener("click", () => {
      const nextId = Math.min(TOTAL_LEVELS, scene.getCurrentLevelId() + 1);
      startLevelById(nextId);
    });
    btnPlayAgain.addEventListener("click", () => {
      window.game?.restart();
    });
    btnVicLevels.addEventListener("click", () => {
      openLevelSelectScreen("victory");
    });
    btnCheckpoint.addEventListener("click", () => {
      scene.respawnAtCheckpoint();
    });
    btnRestart.addEventListener("click", () => {
      window.game?.restart();
    });
    btnMute.addEventListener("click", () => {
      const muted = audio.toggleMute();
      btnMute.textContent = muted ? "Muted" : "Sound";
    });
    window.addEventListener("keydown", (e) => {
      if (window.game?.state.screen === "title" && (e.code === "Enter" || e.code === "Space")) {
        e.preventDefault();
        window.game.start();
      }
    });
    const bindTouchHold = (btn, dir) => {
      const down = (e) => {
        e.preventDefault();
        e.stopPropagation();
        btn.classList.add("active");
        scene.touchMoveX = dir;
      };
      const up = (e) => {
        e.preventDefault();
        e.stopPropagation();
        btn.classList.remove("active");
        if (scene.touchMoveX === dir) scene.touchMoveX = 0;
      };
      btn.addEventListener("pointerdown", down);
      btn.addEventListener("pointerup", up);
      btn.addEventListener("pointercancel", up);
      btn.addEventListener("pointerleave", up);
    };
    bindTouchHold(touchLeftBtn, -1);
    bindTouchHold(touchRightBtn, 1);
    touchJumpBtn.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      e.stopPropagation();
      touchJumpBtn.classList.add("active");
      scene.triggerTouchJumpDown();
    });
    const endJump = (e) => {
      e.preventDefault();
      e.stopPropagation();
      touchJumpBtn.classList.remove("active");
      scene.triggerTouchJumpUp();
    };
    touchJumpBtn.addEventListener("pointerup", endJump);
    touchJumpBtn.addEventListener("pointercancel", endJump);
    touchJumpBtn.addEventListener("pointerleave", endJump);
  }
  boot();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLTkyM1dTdi9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vc3JjL2F1ZGlvLnRzIiwgIi4uL3NyYy9sZXZlbC50cyIsICIuLi9zcmMvc2NlbmVzL0dhbWVTY2VuZS50cyIsICIuLi8uLi9ob21lL3NhbmRib3gvbm9kZV9tb2R1bGVzL2V2ZW50ZW1pdHRlcjMvaW5kZXgubWpzIiwgIi4uL3NyYy9waHlzaWNzLnRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJtb2R1bGUuZXhwb3J0cyA9IGdsb2JhbFRoaXMuUGhhc2VyO1xuIiwgIid1c2Ugc3RyaWN0JztcblxudmFyIGhhcyA9IE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHlcbiAgLCBwcmVmaXggPSAnfic7XG5cbi8qKlxuICogQ29uc3RydWN0b3IgdG8gY3JlYXRlIGEgc3RvcmFnZSBmb3Igb3VyIGBFRWAgb2JqZWN0cy5cbiAqIEFuIGBFdmVudHNgIGluc3RhbmNlIGlzIGEgcGxhaW4gb2JqZWN0IHdob3NlIHByb3BlcnRpZXMgYXJlIGV2ZW50IG5hbWVzLlxuICpcbiAqIEBjb25zdHJ1Y3RvclxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gRXZlbnRzKCkge31cblxuLy9cbi8vIFdlIHRyeSB0byBub3QgaW5oZXJpdCBmcm9tIGBPYmplY3QucHJvdG90eXBlYC4gSW4gc29tZSBlbmdpbmVzIGNyZWF0aW5nIGFuXG4vLyBpbnN0YW5jZSBpbiB0aGlzIHdheSBpcyBmYXN0ZXIgdGhhbiBjYWxsaW5nIGBPYmplY3QuY3JlYXRlKG51bGwpYCBkaXJlY3RseS5cbi8vIElmIGBPYmplY3QuY3JlYXRlKG51bGwpYCBpcyBub3Qgc3VwcG9ydGVkIHdlIHByZWZpeCB0aGUgZXZlbnQgbmFtZXMgd2l0aCBhXG4vLyBjaGFyYWN0ZXIgdG8gbWFrZSBzdXJlIHRoYXQgdGhlIGJ1aWx0LWluIG9iamVjdCBwcm9wZXJ0aWVzIGFyZSBub3Rcbi8vIG92ZXJyaWRkZW4gb3IgdXNlZCBhcyBhbiBhdHRhY2sgdmVjdG9yLlxuLy9cbmlmIChPYmplY3QuY3JlYXRlKSB7XG4gIEV2ZW50cy5wcm90b3R5cGUgPSBPYmplY3QuY3JlYXRlKG51bGwpO1xuXG4gIC8vXG4gIC8vIFRoaXMgaGFjayBpcyBuZWVkZWQgYmVjYXVzZSB0aGUgYF9fcHJvdG9fX2AgcHJvcGVydHkgaXMgc3RpbGwgaW5oZXJpdGVkIGluXG4gIC8vIHNvbWUgb2xkIGJyb3dzZXJzIGxpa2UgQW5kcm9pZCA0LCBpUGhvbmUgNS4xLCBPcGVyYSAxMSBhbmQgU2FmYXJpIDUuXG4gIC8vXG4gIGlmICghbmV3IEV2ZW50cygpLl9fcHJvdG9fXykgcHJlZml4ID0gZmFsc2U7XG59XG5cbi8qKlxuICogUmVwcmVzZW50YXRpb24gb2YgYSBzaW5nbGUgZXZlbnQgbGlzdGVuZXIuXG4gKlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gW29uY2U9ZmFsc2VdIFNwZWNpZnkgaWYgdGhlIGxpc3RlbmVyIGlzIGEgb25lLXRpbWUgbGlzdGVuZXIuXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIEVFKGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIHRoaXMuZm4gPSBmbjtcbiAgdGhpcy5jb250ZXh0ID0gY29udGV4dDtcbiAgdGhpcy5vbmNlID0gb25jZSB8fCBmYWxzZTtcbn1cblxuLyoqXG4gKiBBZGQgYSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0ge0V2ZW50RW1pdHRlcn0gZW1pdHRlciBSZWZlcmVuY2UgdG8gdGhlIGBFdmVudEVtaXR0ZXJgIGluc3RhbmNlLlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gb25jZSBTcGVjaWZ5IGlmIHRoZSBsaXN0ZW5lciBpcyBhIG9uZS10aW1lIGxpc3RlbmVyLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn1cbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIGFkZExpc3RlbmVyKGVtaXR0ZXIsIGV2ZW50LCBmbiwgY29udGV4dCwgb25jZSkge1xuICBpZiAodHlwZW9mIGZuICE9PSAnZnVuY3Rpb24nKSB7XG4gICAgdGhyb3cgbmV3IFR5cGVFcnJvcignVGhlIGxpc3RlbmVyIG11c3QgYmUgYSBmdW5jdGlvbicpO1xuICB9XG5cbiAgdmFyIGxpc3RlbmVyID0gbmV3IEVFKGZuLCBjb250ZXh0IHx8IGVtaXR0ZXIsIG9uY2UpXG4gICAgLCBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghZW1pdHRlci5fZXZlbnRzW2V2dF0pIGVtaXR0ZXIuX2V2ZW50c1tldnRdID0gbGlzdGVuZXIsIGVtaXR0ZXIuX2V2ZW50c0NvdW50Kys7XG4gIGVsc2UgaWYgKCFlbWl0dGVyLl9ldmVudHNbZXZ0XS5mbikgZW1pdHRlci5fZXZlbnRzW2V2dF0ucHVzaChsaXN0ZW5lcik7XG4gIGVsc2UgZW1pdHRlci5fZXZlbnRzW2V2dF0gPSBbZW1pdHRlci5fZXZlbnRzW2V2dF0sIGxpc3RlbmVyXTtcblxuICByZXR1cm4gZW1pdHRlcjtcbn1cblxuLyoqXG4gKiBDbGVhciBldmVudCBieSBuYW1lLlxuICpcbiAqIEBwYXJhbSB7RXZlbnRFbWl0dGVyfSBlbWl0dGVyIFJlZmVyZW5jZSB0byB0aGUgYEV2ZW50RW1pdHRlcmAgaW5zdGFuY2UuXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZ0IFRoZSBFdmVudCBuYW1lLlxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gY2xlYXJFdmVudChlbWl0dGVyLCBldnQpIHtcbiAgaWYgKC0tZW1pdHRlci5fZXZlbnRzQ291bnQgPT09IDApIGVtaXR0ZXIuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgZWxzZSBkZWxldGUgZW1pdHRlci5fZXZlbnRzW2V2dF07XG59XG5cbi8qKlxuICogTWluaW1hbCBgRXZlbnRFbWl0dGVyYCBpbnRlcmZhY2UgdGhhdCBpcyBtb2xkZWQgYWdhaW5zdCB0aGUgTm9kZS5qc1xuICogYEV2ZW50RW1pdHRlcmAgaW50ZXJmYWNlLlxuICpcbiAqIEBjb25zdHJ1Y3RvclxuICogQHB1YmxpY1xuICovXG5mdW5jdGlvbiBFdmVudEVtaXR0ZXIoKSB7XG4gIHRoaXMuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgdGhpcy5fZXZlbnRzQ291bnQgPSAwO1xufVxuXG4vKipcbiAqIFJldHVybiBhbiBhcnJheSBsaXN0aW5nIHRoZSBldmVudHMgZm9yIHdoaWNoIHRoZSBlbWl0dGVyIGhhcyByZWdpc3RlcmVkXG4gKiBsaXN0ZW5lcnMuXG4gKlxuICogQHJldHVybnMge0FycmF5fVxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmV2ZW50TmFtZXMgPSBmdW5jdGlvbiBldmVudE5hbWVzKCkge1xuICB2YXIgbmFtZXMgPSBbXVxuICAgICwgZXZlbnRzXG4gICAgLCBuYW1lO1xuXG4gIGlmICh0aGlzLl9ldmVudHNDb3VudCA9PT0gMCkgcmV0dXJuIG5hbWVzO1xuXG4gIGZvciAobmFtZSBpbiAoZXZlbnRzID0gdGhpcy5fZXZlbnRzKSkge1xuICAgIGlmIChoYXMuY2FsbChldmVudHMsIG5hbWUpKSBuYW1lcy5wdXNoKHByZWZpeCA/IG5hbWUuc2xpY2UoMSkgOiBuYW1lKTtcbiAgfVxuXG4gIGlmIChPYmplY3QuZ2V0T3duUHJvcGVydHlTeW1ib2xzKSB7XG4gICAgcmV0dXJuIG5hbWVzLmNvbmNhdChPYmplY3QuZ2V0T3duUHJvcGVydHlTeW1ib2xzKGV2ZW50cykpO1xuICB9XG5cbiAgcmV0dXJuIG5hbWVzO1xufTtcblxuLyoqXG4gKiBSZXR1cm4gdGhlIGxpc3RlbmVycyByZWdpc3RlcmVkIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtBcnJheX0gVGhlIHJlZ2lzdGVyZWQgbGlzdGVuZXJzLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmxpc3RlbmVycyA9IGZ1bmN0aW9uIGxpc3RlbmVycyhldmVudCkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudFxuICAgICwgaGFuZGxlcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAoIWhhbmRsZXJzKSByZXR1cm4gW107XG4gIGlmIChoYW5kbGVycy5mbikgcmV0dXJuIFtoYW5kbGVycy5mbl07XG5cbiAgZm9yICh2YXIgaSA9IDAsIGwgPSBoYW5kbGVycy5sZW5ndGgsIGVlID0gbmV3IEFycmF5KGwpOyBpIDwgbDsgaSsrKSB7XG4gICAgZWVbaV0gPSBoYW5kbGVyc1tpXS5mbjtcbiAgfVxuXG4gIHJldHVybiBlZTtcbn07XG5cbi8qKlxuICogUmV0dXJuIHRoZSBudW1iZXIgb2YgbGlzdGVuZXJzIGxpc3RlbmluZyB0byBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtOdW1iZXJ9IFRoZSBudW1iZXIgb2YgbGlzdGVuZXJzLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmxpc3RlbmVyQ291bnQgPSBmdW5jdGlvbiBsaXN0ZW5lckNvdW50KGV2ZW50KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50XG4gICAgLCBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAoIWxpc3RlbmVycykgcmV0dXJuIDA7XG4gIGlmIChsaXN0ZW5lcnMuZm4pIHJldHVybiAxO1xuICByZXR1cm4gbGlzdGVuZXJzLmxlbmd0aDtcbn07XG5cbi8qKlxuICogQ2FsbHMgZWFjaCBvZiB0aGUgbGlzdGVuZXJzIHJlZ2lzdGVyZWQgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0Jvb2xlYW59IGB0cnVlYCBpZiB0aGUgZXZlbnQgaGFkIGxpc3RlbmVycywgZWxzZSBgZmFsc2VgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmVtaXQgPSBmdW5jdGlvbiBlbWl0KGV2ZW50LCBhMSwgYTIsIGEzLCBhNCwgYTUpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCF0aGlzLl9ldmVudHNbZXZ0XSkgcmV0dXJuIGZhbHNlO1xuXG4gIHZhciBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XVxuICAgICwgbGVuID0gYXJndW1lbnRzLmxlbmd0aFxuICAgICwgYXJnc1xuICAgICwgaTtcblxuICBpZiAobGlzdGVuZXJzLmZuKSB7XG4gICAgaWYgKGxpc3RlbmVycy5vbmNlKSB0aGlzLnJlbW92ZUxpc3RlbmVyKGV2ZW50LCBsaXN0ZW5lcnMuZm4sIHVuZGVmaW5lZCwgdHJ1ZSk7XG5cbiAgICBzd2l0Y2ggKGxlbikge1xuICAgICAgY2FzZSAxOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQpLCB0cnVlO1xuICAgICAgY2FzZSAyOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExKSwgdHJ1ZTtcbiAgICAgIGNhc2UgMzogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIpLCB0cnVlO1xuICAgICAgY2FzZSA0OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMpLCB0cnVlO1xuICAgICAgY2FzZSA1OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMsIGE0KSwgdHJ1ZTtcbiAgICAgIGNhc2UgNjogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzLCBhNCwgYTUpLCB0cnVlO1xuICAgIH1cblxuICAgIGZvciAoaSA9IDEsIGFyZ3MgPSBuZXcgQXJyYXkobGVuIC0xKTsgaSA8IGxlbjsgaSsrKSB7XG4gICAgICBhcmdzW2kgLSAxXSA9IGFyZ3VtZW50c1tpXTtcbiAgICB9XG5cbiAgICBsaXN0ZW5lcnMuZm4uYXBwbHkobGlzdGVuZXJzLmNvbnRleHQsIGFyZ3MpO1xuICB9IGVsc2Uge1xuICAgIHZhciBsZW5ndGggPSBsaXN0ZW5lcnMubGVuZ3RoXG4gICAgICAsIGo7XG5cbiAgICBmb3IgKGkgPSAwOyBpIDwgbGVuZ3RoOyBpKyspIHtcbiAgICAgIGlmIChsaXN0ZW5lcnNbaV0ub25jZSkgdGhpcy5yZW1vdmVMaXN0ZW5lcihldmVudCwgbGlzdGVuZXJzW2ldLmZuLCB1bmRlZmluZWQsIHRydWUpO1xuXG4gICAgICBzd2l0Y2ggKGxlbikge1xuICAgICAgICBjYXNlIDE6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0KTsgYnJlYWs7XG4gICAgICAgIGNhc2UgMjogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExKTsgYnJlYWs7XG4gICAgICAgIGNhc2UgMzogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExLCBhMik7IGJyZWFrO1xuICAgICAgICBjYXNlIDQ6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSwgYTIsIGEzKTsgYnJlYWs7XG4gICAgICAgIGRlZmF1bHQ6XG4gICAgICAgICAgaWYgKCFhcmdzKSBmb3IgKGogPSAxLCBhcmdzID0gbmV3IEFycmF5KGxlbiAtMSk7IGogPCBsZW47IGorKykge1xuICAgICAgICAgICAgYXJnc1tqIC0gMV0gPSBhcmd1bWVudHNbal07XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgbGlzdGVuZXJzW2ldLmZuLmFwcGx5KGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhcmdzKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICByZXR1cm4gdHJ1ZTtcbn07XG5cbi8qKlxuICogQWRkIGEgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBbY29udGV4dD10aGlzXSBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub24gPSBmdW5jdGlvbiBvbihldmVudCwgZm4sIGNvbnRleHQpIHtcbiAgcmV0dXJuIGFkZExpc3RlbmVyKHRoaXMsIGV2ZW50LCBmbiwgY29udGV4dCwgZmFsc2UpO1xufTtcblxuLyoqXG4gKiBBZGQgYSBvbmUtdGltZSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IFtjb250ZXh0PXRoaXNdIFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbmNlID0gZnVuY3Rpb24gb25jZShldmVudCwgZm4sIGNvbnRleHQpIHtcbiAgcmV0dXJuIGFkZExpc3RlbmVyKHRoaXMsIGV2ZW50LCBmbiwgY29udGV4dCwgdHJ1ZSk7XG59O1xuXG4vKipcbiAqIFJlbW92ZSB0aGUgbGlzdGVuZXJzIG9mIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gT25seSByZW1vdmUgdGhlIGxpc3RlbmVycyB0aGF0IG1hdGNoIHRoaXMgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgT25seSByZW1vdmUgdGhlIGxpc3RlbmVycyB0aGF0IGhhdmUgdGhpcyBjb250ZXh0LlxuICogQHBhcmFtIHtCb29sZWFufSBvbmNlIE9ubHkgcmVtb3ZlIG9uZS10aW1lIGxpc3RlbmVycy5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVMaXN0ZW5lciA9IGZ1bmN0aW9uIHJlbW92ZUxpc3RlbmVyKGV2ZW50LCBmbiwgY29udGV4dCwgb25jZSkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIXRoaXMuX2V2ZW50c1tldnRdKSByZXR1cm4gdGhpcztcbiAgaWYgKCFmbikge1xuICAgIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuXG4gIHZhciBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAobGlzdGVuZXJzLmZuKSB7XG4gICAgaWYgKFxuICAgICAgbGlzdGVuZXJzLmZuID09PSBmbiAmJlxuICAgICAgKCFvbmNlIHx8IGxpc3RlbmVycy5vbmNlKSAmJlxuICAgICAgKCFjb250ZXh0IHx8IGxpc3RlbmVycy5jb250ZXh0ID09PSBjb250ZXh0KVxuICAgICkge1xuICAgICAgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICAgIH1cbiAgfSBlbHNlIHtcbiAgICBmb3IgKHZhciBpID0gMCwgZXZlbnRzID0gW10sIGxlbmd0aCA9IGxpc3RlbmVycy5sZW5ndGg7IGkgPCBsZW5ndGg7IGkrKykge1xuICAgICAgaWYgKFxuICAgICAgICBsaXN0ZW5lcnNbaV0uZm4gIT09IGZuIHx8XG4gICAgICAgIChvbmNlICYmICFsaXN0ZW5lcnNbaV0ub25jZSkgfHxcbiAgICAgICAgKGNvbnRleHQgJiYgbGlzdGVuZXJzW2ldLmNvbnRleHQgIT09IGNvbnRleHQpXG4gICAgICApIHtcbiAgICAgICAgZXZlbnRzLnB1c2gobGlzdGVuZXJzW2ldKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvL1xuICAgIC8vIFJlc2V0IHRoZSBhcnJheSwgb3IgcmVtb3ZlIGl0IGNvbXBsZXRlbHkgaWYgd2UgaGF2ZSBubyBtb3JlIGxpc3RlbmVycy5cbiAgICAvL1xuICAgIGlmIChldmVudHMubGVuZ3RoKSB0aGlzLl9ldmVudHNbZXZ0XSA9IGV2ZW50cy5sZW5ndGggPT09IDEgPyBldmVudHNbMF0gOiBldmVudHM7XG4gICAgZWxzZSBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gIH1cblxuICByZXR1cm4gdGhpcztcbn07XG5cbi8qKlxuICogUmVtb3ZlIGFsbCBsaXN0ZW5lcnMsIG9yIHRob3NlIG9mIHRoZSBzcGVjaWZpZWQgZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IFtldmVudF0gVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlQWxsTGlzdGVuZXJzID0gZnVuY3Rpb24gcmVtb3ZlQWxsTGlzdGVuZXJzKGV2ZW50KSB7XG4gIHZhciBldnQ7XG5cbiAgaWYgKGV2ZW50KSB7XG4gICAgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcbiAgICBpZiAodGhpcy5fZXZlbnRzW2V2dF0pIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgfSBlbHNlIHtcbiAgICB0aGlzLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gICAgdGhpcy5fZXZlbnRzQ291bnQgPSAwO1xuICB9XG5cbiAgcmV0dXJuIHRoaXM7XG59O1xuXG4vL1xuLy8gQWxpYXMgbWV0aG9kcyBuYW1lcyBiZWNhdXNlIHBlb3BsZSByb2xsIGxpa2UgdGhhdC5cbi8vXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9mZiA9IEV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlTGlzdGVuZXI7XG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmFkZExpc3RlbmVyID0gRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbjtcblxuLy9cbi8vIEV4cG9zZSB0aGUgcHJlZml4LlxuLy9cbkV2ZW50RW1pdHRlci5wcmVmaXhlZCA9IHByZWZpeDtcblxuLy9cbi8vIEFsbG93IGBFdmVudEVtaXR0ZXJgIHRvIGJlIGltcG9ydGVkIGFzIG1vZHVsZSBuYW1lc3BhY2UuXG4vL1xuRXZlbnRFbWl0dGVyLkV2ZW50RW1pdHRlciA9IEV2ZW50RW1pdHRlcjtcblxuLy9cbi8vIEV4cG9zZSB0aGUgbW9kdWxlLlxuLy9cbmlmICgndW5kZWZpbmVkJyAhPT0gdHlwZW9mIG1vZHVsZSkge1xuICBtb2R1bGUuZXhwb3J0cyA9IEV2ZW50RW1pdHRlcjtcbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBsb2FkU3RhdGUsIHJlZ2lzdGVyQXV0b1NhdmUsIHNhdmVTdGF0ZSB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuaW1wb3J0IHsgR2FtZUF1ZGlvIH0gZnJvbSAnLi9hdWRpbyc7XG5pbXBvcnQgeyBMRVZFTF9NRVRBX0xJU1QsIFRPVEFMX0xFVkVMUyB9IGZyb20gJy4vbGV2ZWwnO1xuaW1wb3J0IHsgR2FtZVNjZW5lIH0gZnJvbSAnLi9zY2VuZXMvR2FtZVNjZW5lJztcbmltcG9ydCB0eXBlIHsgSHVkU25hcHNob3QsIExldmVsUmVjb3JkLCBTYXZlRGF0YSwgU2NyZWVuTW9kZSB9IGZyb20gJy4vdHlwZXMnO1xuXG5jb25zdCBTQVZFX0tFWSA9ICdqdW5nbGVfY2xpbWJfc2F2ZSc7XG5cbmNvbnN0IERFRkFVTFRfU0FWRTogU2F2ZURhdGEgPSB7XG4gIGJlc3RUaW1lU2VjOiBudWxsLFxuICBiZXN0SGVpZ2h0TWV0ZXJzOiAwLFxuICBiZXN0U2NvcmU6IDAsXG4gIHVubG9ja2VkTGV2ZWw6IDEsXG4gIGNvbXBsZXRlZExldmVsczogW10sXG4gIGxhc3RQbGF5ZWRMZXZlbDogMSxcbiAgbGV2ZWxSZWNvcmRzOiB7fSxcbn07XG5cbmZ1bmN0aW9uIGZvcm1hdFRpbWUoc2VjOiBudW1iZXIpOiBzdHJpbmcge1xuICBjb25zdCBzID0gTWF0aC5tYXgoMCwgTWF0aC5mbG9vcihzZWMpKTtcbiAgY29uc3QgbWlucyA9IE1hdGguZmxvb3IocyAvIDYwKTtcbiAgY29uc3QgcmVtID0gcyAlIDYwO1xuICByZXR1cm4gYCR7bWluc306JHtyZW0udG9TdHJpbmcoKS5wYWRTdGFydCgyLCAnMCcpfWA7XG59XG5cbmZ1bmN0aW9uIGh5ZHJhdGVTYXZlKHJhdzogUGFydGlhbDxTYXZlRGF0YT4gfCBudWxsIHwgdW5kZWZpbmVkKTogU2F2ZURhdGEge1xuICBpZiAoIXJhdyB8fCB0eXBlb2YgcmF3ICE9PSAnb2JqZWN0Jykge1xuICAgIHJldHVybiB7XG4gICAgICAuLi5ERUZBVUxUX1NBVkUsXG4gICAgICBjb21wbGV0ZWRMZXZlbHM6IFtdLFxuICAgICAgbGV2ZWxSZWNvcmRzOiB7fSxcbiAgICB9O1xuICB9XG5cbiAgY29uc3QgY29tcGxldGVkU2V0ID0gbmV3IFNldDxudW1iZXI+KCk7XG4gIGlmIChBcnJheS5pc0FycmF5KHJhdy5jb21wbGV0ZWRMZXZlbHMpKSB7XG4gICAgZm9yIChjb25zdCBpZCBvZiByYXcuY29tcGxldGVkTGV2ZWxzKSB7XG4gICAgICBpZiAoTnVtYmVyLmlzRmluaXRlKGlkKSAmJiBpZCA+PSAxICYmIGlkIDw9IFRPVEFMX0xFVkVMUykge1xuICAgICAgICBjb21wbGV0ZWRTZXQuYWRkKE1hdGguZmxvb3IoaWQpKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBjb25zdCBsZXZlbFJlY29yZHM6IFJlY29yZDxudW1iZXIsIExldmVsUmVjb3JkPiA9IHt9O1xuICBpZiAocmF3LmxldmVsUmVjb3JkcyAmJiB0eXBlb2YgcmF3LmxldmVsUmVjb3JkcyA9PT0gJ29iamVjdCcpIHtcbiAgICBmb3IgKGxldCBpZCA9IDE7IGlkIDw9IFRPVEFMX0xFVkVMUzsgaWQrKykge1xuICAgICAgY29uc3QgcmVjID0gKHJhdy5sZXZlbFJlY29yZHMgYXMgUmVjb3JkPHN0cmluZywgUGFydGlhbDxMZXZlbFJlY29yZD4+KVtTdHJpbmcoaWQpXTtcbiAgICAgIGlmIChyZWMgJiYgdHlwZW9mIHJlYyA9PT0gJ29iamVjdCcpIHtcbiAgICAgICAgY29uc3QgY29tcGxldGVkID0gQm9vbGVhbihyZWMuY29tcGxldGVkKSB8fCBjb21wbGV0ZWRTZXQuaGFzKGlkKTtcbiAgICAgICAgaWYgKGNvbXBsZXRlZCkgY29tcGxldGVkU2V0LmFkZChpZCk7XG4gICAgICAgIGxldmVsUmVjb3Jkc1tpZF0gPSB7XG4gICAgICAgICAgY29tcGxldGVkLFxuICAgICAgICAgIGJlc3RCYW5hbmFzOiBOdW1iZXIuaXNGaW5pdGUocmVjLmJlc3RCYW5hbmFzKSA/IE1hdGgubWF4KDAsIE51bWJlcihyZWMuYmVzdEJhbmFuYXMpKSA6IDAsXG4gICAgICAgICAgYmVzdFNjb3JlOiBOdW1iZXIuaXNGaW5pdGUocmVjLmJlc3RTY29yZSkgPyBNYXRoLm1heCgwLCBOdW1iZXIocmVjLmJlc3RTY29yZSkpIDogMCxcbiAgICAgICAgICBiZXN0VGltZVNlYzogTnVtYmVyLmlzRmluaXRlKHJlYy5iZXN0VGltZVNlYykgPyBOdW1iZXIocmVjLmJlc3RUaW1lU2VjKSA6IG51bGwsXG4gICAgICAgIH07XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgY29uc3QgbWF4Q29tcGxldGVkID0gY29tcGxldGVkU2V0LnNpemUgPiAwID8gTWF0aC5tYXgoLi4uY29tcGxldGVkU2V0KSA6IDA7XG4gIGNvbnN0IHJhd1VubG9ja2VkID0gTnVtYmVyLmlzRmluaXRlKHJhdy51bmxvY2tlZExldmVsKSA/IE1hdGguZmxvb3IocmF3LnVubG9ja2VkTGV2ZWwgYXMgbnVtYmVyKSA6IDE7XG4gIGNvbnN0IHVubG9ja2VkTGV2ZWwgPSBNYXRoLm1heCgxLCBNYXRoLm1pbihUT1RBTF9MRVZFTFMsIE1hdGgubWF4KHJhd1VubG9ja2VkLCBNYXRoLm1pbihUT1RBTF9MRVZFTFMsIG1heENvbXBsZXRlZCArIDEpKSkpO1xuXG4gIGNvbnN0IHJhd0xhc3QgPSBOdW1iZXIuaXNGaW5pdGUocmF3Lmxhc3RQbGF5ZWRMZXZlbCkgPyBNYXRoLmZsb29yKHJhdy5sYXN0UGxheWVkTGV2ZWwgYXMgbnVtYmVyKSA6IDE7XG4gIGNvbnN0IGxhc3RQbGF5ZWRMZXZlbCA9IE1hdGgubWF4KDEsIE1hdGgubWluKHVubG9ja2VkTGV2ZWwsIHJhd0xhc3QpKTtcblxuICByZXR1cm4ge1xuICAgIGJlc3RUaW1lU2VjOiBOdW1iZXIuaXNGaW5pdGUocmF3LmJlc3RUaW1lU2VjKSA/IChyYXcuYmVzdFRpbWVTZWMgYXMgbnVtYmVyKSA6IG51bGwsXG4gICAgYmVzdEhlaWdodE1ldGVyczogTnVtYmVyLmlzRmluaXRlKHJhdy5iZXN0SGVpZ2h0TWV0ZXJzKSA/IChyYXcuYmVzdEhlaWdodE1ldGVycyBhcyBudW1iZXIpIDogMCxcbiAgICBiZXN0U2NvcmU6IE51bWJlci5pc0Zpbml0ZShyYXcuYmVzdFNjb3JlKSA/IChyYXcuYmVzdFNjb3JlIGFzIG51bWJlcikgOiAwLFxuICAgIHVubG9ja2VkTGV2ZWwsXG4gICAgY29tcGxldGVkTGV2ZWxzOiBBcnJheS5mcm9tKGNvbXBsZXRlZFNldCkuc29ydCgoYSwgYikgPT4gYSAtIGIpLFxuICAgIGxhc3RQbGF5ZWRMZXZlbCxcbiAgICBsZXZlbFJlY29yZHMsXG4gIH07XG59XG5cbmFzeW5jIGZ1bmN0aW9uIGJvb3QoKTogUHJvbWlzZTx2b2lkPiB7XG4gIC8vIFdhaXQgZm9yIGN1cmF0ZWQgb2ZmbGluZSBPRkwgZm9udHNcbiAgdHJ5IHtcbiAgICBhd2FpdCBkb2N1bWVudC5mb250cy5yZWFkeTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gQ29udGludWUgaWYgZm9udCBBUEkgdW5hdmFpbGFibGVcbiAgfVxuXG4gIGNvbnN0IGF1ZGlvID0gbmV3IEdhbWVBdWRpbygpO1xuICBjb25zdCBzY2VuZSA9IG5ldyBHYW1lU2NlbmUoKTtcbiAgc2NlbmUuc2V0QXVkaW8oYXVkaW8pO1xuXG4gIGxldCBzYXZlRGF0YTogU2F2ZURhdGEgPSBoeWRyYXRlU2F2ZShudWxsKTtcbiAgdHJ5IHtcbiAgICBjb25zdCBsb2FkZWQgPSBhd2FpdCBsb2FkU3RhdGU8UGFydGlhbDxTYXZlRGF0YT4+KFNBVkVfS0VZLCBERUZBVUxUX1NBVkUpO1xuICAgIHNhdmVEYXRhID0gaHlkcmF0ZVNhdmUobG9hZGVkKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gRmFsbGJhY2sgdG8gZGVmYXVsdHNcbiAgfVxuXG4gIGNvbnN0IHBlcnNpc3RTYXZlID0gKCk6IHZvaWQgPT4ge1xuICAgIHNhdmVTdGF0ZShTQVZFX0tFWSwgc2F2ZURhdGEpLmNhdGNoKCgpID0+IHt9KTtcbiAgfTtcblxuICByZWdpc3RlckF1dG9TYXZlKCgpID0+IHNhdmVEYXRhLCB7IGtleTogU0FWRV9LRVksIGludGVydmFsTXM6IDE1MDAwIH0pO1xuXG4gIC8vIERPTSBFbGVtZW50c1xuICBjb25zdCBodWRFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQnKSE7XG4gIGNvbnN0IGh1ZExldmVsQmFkZ2VFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtbGV2ZWwtYmFkZ2UnKSE7XG4gIGNvbnN0IGh1ZExldmVsTmFtZUVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1sZXZlbC1uYW1lJykhO1xuICBjb25zdCBwcm9ncmVzc0ZpbGxFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtcHJvZ3Jlc3MtZmlsbCcpITtcbiAgY29uc3QgaGVpZ2h0RWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWhlaWdodCcpITtcbiAgY29uc3QgYmFuYW5hUGlsbEVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1iYW5hbmEtcGlsbCcpITtcbiAgY29uc3QgYmFuYW5hc0VsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1iYW5hbmFzJykhO1xuICBjb25zdCBidG5IdWRMZXZlbHMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWh1ZC1sZXZlbHMnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgY29uc3QgYnRuQ2hlY2twb2ludCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tY2hlY2twb2ludCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBjb25zdCBidG5SZXN0YXJ0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1yZXN0YXJ0JykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIGNvbnN0IGJ0bk11dGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLW11dGUnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgY29uc3QgdG9hc3RFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0b2FzdCcpITtcbiAgY29uc3QgaGludEJhbm5lckVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2hpbnQtYmFubmVyJykhO1xuICBjb25zdCB0b3VjaENvbnRyb2xzRWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndG91Y2gtY29udHJvbHMnKSE7XG4gIGNvbnN0IHRvdWNoTGVmdEJ0biA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0b3VjaC1sZWZ0JykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIGNvbnN0IHRvdWNoUmlnaHRCdG4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndG91Y2gtcmlnaHQnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgY29uc3QgdG91Y2hKdW1wQnRuID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RvdWNoLWp1bXAnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBjb25zdCB0aXRsZU92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtb3ZlcmxheScpITtcbiAgY29uc3QgdGl0bGVDb250cm9sc0NvcHkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtY29udHJvbHMtY29weScpITtcbiAgY29uc3QgdGl0bGVCZXN0RWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtYmVzdCcpITtcbiAgY29uc3QgYnRuUGxheSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcGxheScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBjb25zdCBidG5PcGVuTGV2ZWxzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1vcGVuLWxldmVscycpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuXG4gIGNvbnN0IGxldmVsU2VsZWN0T3ZlcmxheSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdsZXZlbC1zZWxlY3Qtb3ZlcmxheScpITtcbiAgY29uc3QgbGV2ZWxMaXN0RWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbGV2ZWwtbGlzdCcpITtcbiAgY29uc3QgYnRuTGV2ZWxzQmFjayA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tbGV2ZWxzLWJhY2snKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBjb25zdCB2aWN0b3J5T3ZlcmxheSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd2aWN0b3J5LW92ZXJsYXknKSE7XG4gIGNvbnN0IHZpY1RpdGxlRWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmljLXRpdGxlJykhO1xuICBjb25zdCB2aWNTdWJ0aXRsZUVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3ZpYy1zdWJ0aXRsZScpITtcbiAgY29uc3QgdmljVGltZUVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3ZpYy10aW1lJykhO1xuICBjb25zdCB2aWNCYW5hbmFzRWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmljLWJhbmFuYXMnKSE7XG4gIGNvbnN0IHZpY1Njb3JlRWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmljLXNjb3JlJykhO1xuICBjb25zdCB2aWNCZXN0RWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmljLWJlc3QnKSE7XG4gIGNvbnN0IGJ0bk5leHRMZXZlbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tbmV4dC1sZXZlbCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBjb25zdCBidG5QbGF5QWdhaW4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXBsYXktYWdhaW4nKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgY29uc3QgYnRuVmljTGV2ZWxzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi12aWMtbGV2ZWxzJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgLy8gVHJhY2sgd2hlcmUgTGV2ZWwgU2VsZWN0IHdhcyBvcGVuZWQgZnJvbSBzbyBCQUNLIGJlaGF2ZXMgbmF0dXJhbGx5XG4gIGxldCBsZXZlbFNlbGVjdFJldHVybk1vZGU6IFNjcmVlbk1vZGUgPSAndGl0bGUnO1xuXG4gIC8vIERldmljZS1hd2FyZSBjb250cm9sIGNvcHlcbiAgY29uc3QgaXNUb3VjaERldmljZSA9XG4gICAgd2luZG93Lm1hdGNoTWVkaWEoJyhwb2ludGVyOiBjb2Fyc2UpJykubWF0Y2hlcyB8fCAnb250b3VjaHN0YXJ0JyBpbiB3aW5kb3c7XG5cbiAgaWYgKGlzVG91Y2hEZXZpY2UpIHtcbiAgICB0aXRsZUNvbnRyb2xzQ29weS5pbm5lckhUTUwgPSBgXG4gICAgICA8ZGl2PjxzdHJvbmc+XHUyNUMwIC8gXHUyNUI2IEJ1dHRvbnM6PC9zdHJvbmc+IFJ1biAmYW1wOyBzdGVlciBpbiBtaWQtYWlyPC9kaXY+XG4gICAgICA8ZGl2PjxzdHJvbmc+SlVNUCBCdXR0b246PC9zdHJvbmc+IEp1bXAgJmFtcDsgd2FsbC1qdW1wIG9mZiBzdG9uZSB3YWxsczwvZGl2PlxuICAgICAgPGRpdj48c3Ryb25nPlJpZGUgbW92aW5nIHZpbmVzPC9zdHJvbmc+LCBkb2RnZSB0cmFwcywgYW5kIHJlYWNoIGFsbCA8c3Ryb25nPjUgc3VtbWl0czwvc3Ryb25nPiE8L2Rpdj5cbiAgICBgO1xuICAgIGhpbnRCYW5uZXJFbC50ZXh0Q29udGVudCA9ICdVc2UgXHUyNUMwIC8gXHUyNUI2IHRvIG1vdmUgXHUyMDIyIFRhcCBKVU1QIG9uIHdhbGxzIHRvIHdhbGwtanVtcCBcdTIwMjIgUmVhY2ggdGhlIFNocmluZSEnO1xuICB9IGVsc2Uge1xuICAgIGhpbnRCYW5uZXJFbC50ZXh0Q29udGVudCA9ICdBL0Qgb3IgQXJyb3dzIE1vdmUgXHUyMDIyIFcgLyBVcCAvIFNwYWNlIEp1bXAgJiBXYWxsLUp1bXAgXHUyMDIyIFIgZm9yIENoZWNrcG9pbnQnO1xuICB9XG5cbiAgY29uc3QgcmVmcmVzaEJlc3RMYWJlbHMgPSAoKTogdm9pZCA9PiB7XG4gICAgY29uc3QgY2xlYXJlZENvdW50ID0gc2F2ZURhdGEuY29tcGxldGVkTGV2ZWxzLmxlbmd0aDtcbiAgICBjb25zdCB0b3RhbEJlc3RCYW5hbmFzID0gT2JqZWN0LnZhbHVlcyhzYXZlRGF0YS5sZXZlbFJlY29yZHMpLnJlZHVjZShcbiAgICAgIChzdW0sIHIpID0+IHN1bSArIChyLmJlc3RCYW5hbmFzIHx8IDApLFxuICAgICAgMCxcbiAgICApO1xuICAgIGNvbnN0IHRvdGFsUG9zc2libGVCYW5hbmFzID0gTEVWRUxfTUVUQV9MSVNULnJlZHVjZSgoc3VtLCBtKSA9PiBzdW0gKyBtLnRvdGFsQmFuYW5hcywgMCk7XG4gICAgaWYgKGNsZWFyZWRDb3VudCA+IDAgfHwgdG90YWxCZXN0QmFuYW5hcyA+IDApIHtcbiAgICAgIHRpdGxlQmVzdEVsLnRleHRDb250ZW50ID0gYExldmVscyBDbGVhcmVkOiAke2NsZWFyZWRDb3VudH0vJHtUT1RBTF9MRVZFTFN9IFx1MjAyMiBCZXN0IEJhbmFuYXM6ICR7dG90YWxCZXN0QmFuYW5hc30vJHt0b3RhbFBvc3NpYmxlQmFuYW5hc31gO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aXRsZUJlc3RFbC50ZXh0Q29udGVudCA9IGA1IEhhbmQtQ3JhZnRlZCBKdW5nbGUgTGV2ZWxzIFx1MjAyMiBMZXZlbCAxIFJlYWR5YDtcbiAgICB9XG4gIH07XG5cbiAgLy8gVG9hc3QgaGVscGVyXG4gIGxldCB0b2FzdFRpbWVyOiBudW1iZXIgfCBudWxsID0gbnVsbDtcbiAgY29uc3Qgc2hvd1RvYXN0ID0gKG1zZzogc3RyaW5nKTogdm9pZCA9PiB7XG4gICAgdG9hc3RFbC50ZXh0Q29udGVudCA9IG1zZztcbiAgICB0b2FzdEVsLmNsYXNzTGlzdC5hZGQoJ3Nob3cnKTtcbiAgICBpZiAodG9hc3RUaW1lciAhPT0gbnVsbCkgd2luZG93LmNsZWFyVGltZW91dCh0b2FzdFRpbWVyKTtcbiAgICB0b2FzdFRpbWVyID0gd2luZG93LnNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgdG9hc3RFbC5jbGFzc0xpc3QucmVtb3ZlKCdzaG93Jyk7XG4gICAgfSwgMjIwMCk7XG4gIH07XG5cbiAgbGV0IGhpbnRUaW1lcjogbnVtYmVyIHwgbnVsbCA9IG51bGw7XG4gIGNvbnN0IHNob3dCcmllZkhpbnQgPSAoKTogdm9pZCA9PiB7XG4gICAgaGludEJhbm5lckVsLmNsYXNzTGlzdC5yZW1vdmUoJ2ZhZGluZycpO1xuICAgIGhpbnRCYW5uZXJFbC5jbGFzc0xpc3QuYWRkKCd2aXNpYmxlJyk7XG4gICAgaWYgKGhpbnRUaW1lciAhPT0gbnVsbCkgd2luZG93LmNsZWFyVGltZW91dChoaW50VGltZXIpO1xuICAgIGhpbnRUaW1lciA9IHdpbmRvdy5zZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIGhpbnRCYW5uZXJFbC5jbGFzc0xpc3QuYWRkKCdmYWRpbmcnKTtcbiAgICAgIHdpbmRvdy5zZXRUaW1lb3V0KCgpID0+IGhpbnRCYW5uZXJFbC5jbGFzc0xpc3QucmVtb3ZlKCd2aXNpYmxlJyksIDQ1MCk7XG4gICAgfSwgNjUwMCk7XG4gIH07XG5cbiAgY29uc3QgcmVuZGVyTGV2ZWxTZWxlY3QgPSAoKTogdm9pZCA9PiB7XG4gICAgbGV2ZWxMaXN0RWwuaW5uZXJIVE1MID0gJyc7XG4gICAgZm9yIChjb25zdCBtZXRhIG9mIExFVkVMX01FVEFfTElTVCkge1xuICAgICAgY29uc3QgaXNVbmxvY2tlZCA9IG1ldGEuaWQgPD0gc2F2ZURhdGEudW5sb2NrZWRMZXZlbDtcbiAgICAgIGNvbnN0IHJlYyA9IHNhdmVEYXRhLmxldmVsUmVjb3Jkc1ttZXRhLmlkXTtcbiAgICAgIGNvbnN0IGlzQ29tcGxldGVkID0gQm9vbGVhbihyZWM/LmNvbXBsZXRlZCkgfHwgc2F2ZURhdGEuY29tcGxldGVkTGV2ZWxzLmluY2x1ZGVzKG1ldGEuaWQpO1xuXG4gICAgICBjb25zdCBjYXJkID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7XG4gICAgICBjYXJkLnR5cGUgPSAnYnV0dG9uJztcbiAgICAgIGNhcmQuY2xhc3NOYW1lID0gYGxldmVsLWNhcmQke2lzQ29tcGxldGVkID8gJyBjb21wbGV0ZWQnIDogJyd9JHshaXNVbmxvY2tlZCA/ICcgbG9ja2VkJyA6ICcnfWA7XG4gICAgICBjYXJkLmRhdGFzZXQubGV2ZWxJZCA9IFN0cmluZyhtZXRhLmlkKTtcbiAgICAgIGNhcmQuc2V0QXR0cmlidXRlKCdhcmlhLWRpc2FibGVkJywgU3RyaW5nKCFpc1VubG9ja2VkKSk7XG5cbiAgICAgIGNvbnN0IHN0YXRzVGV4dCA9ICFpc1VubG9ja2VkXG4gICAgICAgID8gYENvbXBsZXRlIExldmVsICR7bWV0YS5pZCAtIDF9IHRvIHVubG9jayBcdTIwMjIgJHttZXRhLm1heEhlaWdodE1ldGVyc31tIGNsaW1iYFxuICAgICAgICA6IGlzQ29tcGxldGVkXG4gICAgICAgICAgPyBgQ2xlYXJlZCBcdTIwMjIgQmVzdCBCYW5hbmFzOiAke3JlYz8uYmVzdEJhbmFuYXMgPz8gMH0vJHttZXRhLnRvdGFsQmFuYW5hc30ke3JlYz8uYmVzdFRpbWVTZWMgIT0gbnVsbCA/IGAgXHUyMDIyIEJlc3Q6ICR7Zm9ybWF0VGltZShyZWMuYmVzdFRpbWVTZWMpfWAgOiAnJ31gXG4gICAgICAgICAgOiBgJHttZXRhLm1heEhlaWdodE1ldGVyc31tIGNsaW1iIFx1MjAyMiAke21ldGEudG90YWxCYW5hbmFzfSBCYW5hbmFzYDtcblxuICAgICAgY29uc3QgYWN0aW9uTGFiZWwgPSAhaXNVbmxvY2tlZCA/ICdMT0NLRUQnIDogaXNDb21wbGV0ZWQgPyAnUkVQTEFZJyA6ICdQTEFZJztcblxuICAgICAgY2FyZC5pbm5lckhUTUwgPSBgXG4gICAgICAgIDxkaXYgY2xhc3M9XCJsZXZlbC1udW1cIj4ke2lzVW5sb2NrZWQgPyBtZXRhLmlkIDogJ1x1RDgzRFx1REQxMid9PC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJsZXZlbC1pbmZvXCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImxldmVsLXRpdGxlLXJvd1wiPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJsZXZlbC1uYW1lXCI+TGV2ZWwgJHttZXRhLmlkfTogJHttZXRhLm5hbWV9PC9zcGFuPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJsZXZlbC1kZXNjXCI+JHttZXRhLnN1YnRpdGxlfTwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJsZXZlbC1zdGF0c1wiPiR7c3RhdHNUZXh0fTwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImxldmVsLWFjdGlvbi1waWxsXCI+JHthY3Rpb25MYWJlbH08L2Rpdj5cbiAgICAgIGA7XG5cbiAgICAgIGNhcmQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIGlmICghaXNVbmxvY2tlZCkge1xuICAgICAgICAgIGF1ZGlvLnBsYXlDbGljaygpO1xuICAgICAgICAgIHNob3dUb2FzdChgQ29tcGxldGUgTGV2ZWwgJHttZXRhLmlkIC0gMX0gdG8gdW5sb2NrIWApO1xuICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICBzdGFydExldmVsQnlJZChtZXRhLmlkKTtcbiAgICAgIH0pO1xuXG4gICAgICBsZXZlbExpc3RFbC5hcHBlbmRDaGlsZChjYXJkKTtcbiAgICB9XG4gIH07XG5cbiAgcmVmcmVzaEJlc3RMYWJlbHMoKTtcbiAgcmVuZGVyTGV2ZWxTZWxlY3QoKTtcblxuICAvLyBEaXNhYmxlIFN0YXJ0IGJ1dHRvbnMgdW50aWwgUGhhc2VyIHNjZW5lIGZpbmlzaGVzIGNyZWF0ZSgpXG4gIGJ0blBsYXkuZGlzYWJsZWQgPSB0cnVlO1xuICBidG5QbGF5LnN0eWxlLm9wYWNpdHkgPSAnMC43JztcbiAgYnRuT3BlbkxldmVscy5kaXNhYmxlZCA9IHRydWU7XG4gIGJ0bk9wZW5MZXZlbHMuc3R5bGUub3BhY2l0eSA9ICcwLjcnO1xuXG4gIC8vIEJvb3QgUGhhc2VyIDQgR2FtZVxuICBjb25zdCBnYW1lID0gbmV3IFBoYXNlci5HYW1lKHtcbiAgICB0eXBlOiBQaGFzZXIuQVVUTyxcbiAgICBwYXJlbnQ6ICdnYW1lLWNvbnRhaW5lcicsXG4gICAgd2lkdGg6IHdpbmRvdy5pbm5lcldpZHRoLFxuICAgIGhlaWdodDogd2luZG93LmlubmVySGVpZ2h0LFxuICAgIGJhY2tncm91bmRDb2xvcjogJyMxYjJmMWUnLFxuICAgIHNjYWxlOiB7XG4gICAgICBtb2RlOiBQaGFzZXIuU2NhbGUuUkVTSVpFLFxuICAgICAgYXV0b0NlbnRlcjogUGhhc2VyLlNjYWxlLk5PX0NFTlRFUixcbiAgICB9LFxuICAgIHJlbmRlcjoge1xuICAgICAgYW50aWFsaWFzOiB0cnVlLFxuICAgICAgbWlwbWFwRmlsdGVyOiAnTElORUFSX01JUE1BUF9MSU5FQVInLFxuICAgIH0sXG4gICAgc2NlbmU6IFtzY2VuZV0sXG4gIH0pO1xuXG4gIC8vIEhhbmRsZSBXZWJHTCBjb250ZXh0IGxvc3MgZ3JhY2VmdWxseVxuICBnYW1lLmNhbnZhcz8uYWRkRXZlbnRMaXN0ZW5lcignd2ViZ2xjb250ZXh0bG9zdCcsIChlKSA9PiB7XG4gICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgIHNjZW5lLnNldFBhdXNlZCh0cnVlKTtcbiAgfSk7XG4gIGdhbWUuY2FudmFzPy5hZGRFdmVudExpc3RlbmVyKCd3ZWJnbGNvbnRleHRyZXN0b3JlZCcsICgpID0+IHtcbiAgICBzY2VuZS5zZXRQYXVzZWQoZmFsc2UpO1xuICB9KTtcblxuICBjb25zdCBzdGFydExldmVsQnlJZCA9IChsZXZlbElkOiBudW1iZXIpOiBib29sZWFuID0+IHtcbiAgICBpZiAobGV2ZWxJZCA8IDEgfHwgbGV2ZWxJZCA+IFRPVEFMX0xFVkVMUyB8fCBsZXZlbElkID4gc2F2ZURhdGEudW5sb2NrZWRMZXZlbCkge1xuICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cbiAgICBzYXZlRGF0YS5sYXN0UGxheWVkTGV2ZWwgPSBsZXZlbElkO1xuICAgIHBlcnNpc3RTYXZlKCk7XG4gICAgdGl0bGVPdmVybGF5LmNsYXNzTGlzdC5yZW1vdmUoJ3Zpc2libGUnKTtcbiAgICBsZXZlbFNlbGVjdE92ZXJsYXkuY2xhc3NMaXN0LnJlbW92ZSgndmlzaWJsZScpO1xuICAgIHZpY3RvcnlPdmVybGF5LmNsYXNzTGlzdC5yZW1vdmUoJ3Zpc2libGUnKTtcbiAgICBzY2VuZS5sb2FkTGV2ZWwobGV2ZWxJZCwgdHJ1ZSk7XG4gICAgYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICBhdWRpby5wbGF5Q2xpY2soKTtcbiAgICBzaG93QnJpZWZIaW50KCk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH07XG5cbiAgY29uc3Qgb3BlbkxldmVsU2VsZWN0U2NyZWVuID0gKHJldHVybk1vZGU6IFNjcmVlbk1vZGUpOiB2b2lkID0+IHtcbiAgICBsZXZlbFNlbGVjdFJldHVybk1vZGUgPSByZXR1cm5Nb2RlO1xuICAgIHJlbmRlckxldmVsU2VsZWN0KCk7XG4gICAgc2NlbmUuc2V0U2NyZWVuTW9kZSgnbGV2ZWxfc2VsZWN0Jyk7XG4gICAgYXVkaW8ucGxheUNsaWNrKCk7XG4gIH07XG5cbiAgLy8gU3luYyB3aW5kb3cuZ2FtZSBoYW5kbGVcbiAgY29uc3Qgc3luY1dpbmRvd0dhbWUgPSAoc25hcDogSHVkU25hcHNob3QpOiB2b2lkID0+IHtcbiAgICBpZiAoIXdpbmRvdy5nYW1lKSByZXR1cm47XG4gICAgd2luZG93LmdhbWUuc3RhdGUuc2NyZWVuID0gc25hcC5zY3JlZW4gPT09ICd2aWN0b3J5JyA/ICdnYW1lb3ZlcicgOiBzbmFwLnNjcmVlbjtcbiAgICB3aW5kb3cuZ2FtZS5zdGF0ZS5jdXJyZW50TGV2ZWwgPSBzbmFwLmxldmVsSWQ7XG4gICAgd2luZG93LmdhbWUuc3RhdGUubGV2ZWxOYW1lID0gc25hcC5sZXZlbE5hbWU7XG4gICAgd2luZG93LmdhbWUuc3RhdGUudW5sb2NrZWRMZXZlbCA9IHNhdmVEYXRhLnVubG9ja2VkTGV2ZWw7XG4gICAgd2luZG93LmdhbWUuc3RhdGUuY29tcGxldGVkTGV2ZWxzID0gWy4uLnNhdmVEYXRhLmNvbXBsZXRlZExldmVsc107XG4gICAgd2luZG93LmdhbWUuc3RhdGUuc2NvcmUgPSBzbmFwLnNjb3JlO1xuICAgIHdpbmRvdy5nYW1lLnN0YXRlLmhlaWdodE1ldGVycyA9IHNuYXAuaGVpZ2h0TWV0ZXJzO1xuICAgIHdpbmRvdy5nYW1lLnN0YXRlLmJhbmFuYXMgPSBzbmFwLmJhbmFuYXM7XG4gICAgd2luZG93LmdhbWUuc3RhdGUudG90YWxCYW5hbmFzID0gc25hcC50b3RhbEJhbmFuYXM7XG4gICAgd2luZG93LmdhbWUuc3RhdGUucGxheWVyID0gc2NlbmUuZ2V0UGxheWVyRGVidWcoKTtcbiAgfTtcblxuICB3aW5kb3cuZ2FtZSA9IHtcbiAgICBzdGF0ZToge1xuICAgICAgc2NyZWVuOiAndGl0bGUnLFxuICAgICAgY3VycmVudExldmVsOiBzYXZlRGF0YS5sYXN0UGxheWVkTGV2ZWwsXG4gICAgICBsZXZlbE5hbWU6IExFVkVMX01FVEFfTElTVFswXS5uYW1lLFxuICAgICAgdW5sb2NrZWRMZXZlbDogc2F2ZURhdGEudW5sb2NrZWRMZXZlbCxcbiAgICAgIGNvbXBsZXRlZExldmVsczogWy4uLnNhdmVEYXRhLmNvbXBsZXRlZExldmVsc10sXG4gICAgICBzY29yZTogMCxcbiAgICAgIGxpdmVzOiAxLFxuICAgICAgaGVpZ2h0TWV0ZXJzOiAwLFxuICAgICAgYmFuYW5hczogMCxcbiAgICAgIHRvdGFsQmFuYW5hczogTEVWRUxfTUVUQV9MSVNUWzBdLnRvdGFsQmFuYW5hcyxcbiAgICAgIHBsYXllcjogeyB4OiAxODAsIHk6IDAsIHZ4OiAwLCB2eTogMCwgb25Hcm91bmQ6IGZhbHNlLCB3YWxsU2xpZGluZzogZmFsc2UsIHdhbGxEaXI6IDAgfSxcbiAgICB9LFxuICAgIHNpbTogKHNlY29uZHM6IG51bWJlcikgPT4gc2NlbmUuc2ltU3RlcChzZWNvbmRzKSxcbiAgICBwYXVzZTogKCkgPT4gc2NlbmUuc2V0UGF1c2VkKHRydWUpLFxuICAgIHJlc3VtZTogKCkgPT4gc2NlbmUuc2V0UGF1c2VkKGZhbHNlKSxcbiAgICBzdGFydDogKCkgPT4ge1xuICAgICAgY29uc3QgdGFyZ2V0TGV2ZWwgPSBNYXRoLm1pbihzYXZlRGF0YS51bmxvY2tlZExldmVsLCBzYXZlRGF0YS5sYXN0UGxheWVkTGV2ZWwgfHwgMSk7XG4gICAgICBzdGFydExldmVsQnlJZCh0YXJnZXRMZXZlbCk7XG4gICAgfSxcbiAgICByZXN0YXJ0OiAoKSA9PiB7XG4gICAgICB0aXRsZU92ZXJsYXkuY2xhc3NMaXN0LnJlbW92ZSgndmlzaWJsZScpO1xuICAgICAgbGV2ZWxTZWxlY3RPdmVybGF5LmNsYXNzTGlzdC5yZW1vdmUoJ3Zpc2libGUnKTtcbiAgICAgIHZpY3RvcnlPdmVybGF5LmNsYXNzTGlzdC5yZW1vdmUoJ3Zpc2libGUnKTtcbiAgICAgIHNjZW5lLnJlc3RhcnRHYW1lKCk7XG4gICAgICBzaG93QnJpZWZIaW50KCk7XG4gICAgfSxcbiAgICByZXNwYXduQXRDaGVja3BvaW50OiAoKSA9PiBzY2VuZS5yZXNwYXduQXRDaGVja3BvaW50KCksXG4gICAgc2VsZWN0TGV2ZWw6IChsZXZlbElkOiBudW1iZXIpID0+IHN0YXJ0TGV2ZWxCeUlkKGxldmVsSWQpLFxuICAgIG9wZW5MZXZlbFNlbGVjdDogKCkgPT4gb3BlbkxldmVsU2VsZWN0U2NyZWVuKCd0aXRsZScpLFxuICB9O1xuXG4gIHNjZW5lLmJ1cy5vbigncmVhZHknLCAoKSA9PiB7XG4gICAgYnRuUGxheS5kaXNhYmxlZCA9IGZhbHNlO1xuICAgIGJ0blBsYXkuc3R5bGUub3BhY2l0eSA9ICcxJztcbiAgICBidG5PcGVuTGV2ZWxzLmRpc2FibGVkID0gZmFsc2U7XG4gICAgYnRuT3BlbkxldmVscy5zdHlsZS5vcGFjaXR5ID0gJzEnO1xuICB9KTtcblxuICBsZXQgbGFzdEJhbmFuYUNvdW50ID0gMDtcbiAgbGV0IGJhbmFuYVBvcFRpbWVyOiBudW1iZXIgfCBudWxsID0gbnVsbDtcblxuICBzY2VuZS5idXMub24oJ2h1ZCcsIChzbmFwKSA9PiB7XG4gICAgY29uc3QgaXNQbGF5aW5nID0gc25hcC5zY3JlZW4gPT09ICdwbGF5aW5nJztcbiAgICBodWRFbC5jbGFzc0xpc3QudG9nZ2xlKCd2aXNpYmxlJywgaXNQbGF5aW5nKTtcbiAgICB0b3VjaENvbnRyb2xzRWwuY2xhc3NMaXN0LnRvZ2dsZSgndmlzaWJsZScsIGlzUGxheWluZyAmJiBpc1RvdWNoRGV2aWNlKTtcbiAgICB0aXRsZU92ZXJsYXkuY2xhc3NMaXN0LnRvZ2dsZSgndmlzaWJsZScsIHNuYXAuc2NyZWVuID09PSAndGl0bGUnKTtcbiAgICBsZXZlbFNlbGVjdE92ZXJsYXkuY2xhc3NMaXN0LnRvZ2dsZSgndmlzaWJsZScsIHNuYXAuc2NyZWVuID09PSAnbGV2ZWxfc2VsZWN0Jyk7XG4gICAgdmljdG9yeU92ZXJsYXkuY2xhc3NMaXN0LnRvZ2dsZSgndmlzaWJsZScsIHNuYXAuc2NyZWVuID09PSAndmljdG9yeScpO1xuXG4gICAgaHVkTGV2ZWxCYWRnZUVsLnRleHRDb250ZW50ID0gYExWTCAke3NuYXAubGV2ZWxJZH1gO1xuICAgIGh1ZExldmVsTmFtZUVsLnRleHRDb250ZW50ID0gc25hcC5sZXZlbE5hbWU7XG4gICAgcHJvZ3Jlc3NGaWxsRWwuc3R5bGUud2lkdGggPSBgJHtzbmFwLnByb2dyZXNzUGN0LnRvRml4ZWQoMSl9JWA7XG4gICAgaGVpZ2h0RWwudGV4dENvbnRlbnQgPSBgJHtzbmFwLmhlaWdodE1ldGVyc31tYDtcbiAgICBiYW5hbmFzRWwudGV4dENvbnRlbnQgPSBgJHtzbmFwLmJhbmFuYXN9LyR7c25hcC50b3RhbEJhbmFuYXN9YDtcbiAgICBidG5NdXRlLnRleHRDb250ZW50ID0gc25hcC5tdXRlZCA/ICdNdXRlZCcgOiAnU291bmQnO1xuXG4gICAgaWYgKHNuYXAuYmFuYW5hcyA+IGxhc3RCYW5hbmFDb3VudCkge1xuICAgICAgYmFuYW5hUGlsbEVsLmNsYXNzTGlzdC5yZW1vdmUoJ3BvcCcpO1xuICAgICAgdm9pZCBiYW5hbmFQaWxsRWwub2Zmc2V0V2lkdGg7XG4gICAgICBiYW5hbmFQaWxsRWwuY2xhc3NMaXN0LmFkZCgncG9wJyk7XG4gICAgICBpZiAoYmFuYW5hUG9wVGltZXIgIT09IG51bGwpIHdpbmRvdy5jbGVhclRpbWVvdXQoYmFuYW5hUG9wVGltZXIpO1xuICAgICAgYmFuYW5hUG9wVGltZXIgPSB3aW5kb3cuc2V0VGltZW91dCgoKSA9PiBiYW5hbmFQaWxsRWwuY2xhc3NMaXN0LnJlbW92ZSgncG9wJyksIDI2MCk7XG4gICAgfVxuICAgIGxhc3RCYW5hbmFDb3VudCA9IHNuYXAuYmFuYW5hcztcblxuICAgIGlmIChzbmFwLmhlaWdodE1ldGVycyA+IHNhdmVEYXRhLmJlc3RIZWlnaHRNZXRlcnMpIHtcbiAgICAgIHNhdmVEYXRhLmJlc3RIZWlnaHRNZXRlcnMgPSBzbmFwLmhlaWdodE1ldGVycztcbiAgICB9XG5cbiAgICBzeW5jV2luZG93R2FtZShzbmFwKTtcbiAgfSk7XG5cbiAgc2NlbmUuYnVzLm9uKCd0b2FzdCcsICh0ZXh0KSA9PiB7XG4gICAgc2hvd1RvYXN0KHRleHQpO1xuICAgIHBlcnNpc3RTYXZlKCk7XG4gIH0pO1xuXG4gIHNjZW5lLmJ1cy5vbigndmljdG9yeScsIChzdGF0cykgPT4ge1xuICAgIGNvbnN0IHsgbGV2ZWxJZCwgbGV2ZWxOYW1lLCBlbGFwc2VkU2VjLCBiYW5hbmFzLCB0b3RhbEJhbmFuYXMsIHNjb3JlIH0gPSBzdGF0cztcblxuICAgIC8vIFVwZGF0ZSBsZXZlbCByZWNvcmQgJiB1bmxvY2sgbmV4dCBsZXZlbFxuICAgIGNvbnN0IHByZXZSZWMgPSBzYXZlRGF0YS5sZXZlbFJlY29yZHNbbGV2ZWxJZF07XG4gICAgY29uc3QgaXNOZXdCZXN0VGltZSA9ICFwcmV2UmVjIHx8IHByZXZSZWMuYmVzdFRpbWVTZWMgPT09IG51bGwgfHwgZWxhcHNlZFNlYyA8IHByZXZSZWMuYmVzdFRpbWVTZWM7XG4gICAgc2F2ZURhdGEubGV2ZWxSZWNvcmRzW2xldmVsSWRdID0ge1xuICAgICAgY29tcGxldGVkOiB0cnVlLFxuICAgICAgYmVzdEJhbmFuYXM6IE1hdGgubWF4KHByZXZSZWM/LmJlc3RCYW5hbmFzID8/IDAsIGJhbmFuYXMpLFxuICAgICAgYmVzdFNjb3JlOiBNYXRoLm1heChwcmV2UmVjPy5iZXN0U2NvcmUgPz8gMCwgc2NvcmUpLFxuICAgICAgYmVzdFRpbWVTZWM6IGlzTmV3QmVzdFRpbWVcbiAgICAgICAgPyBNYXRoLnJvdW5kKGVsYXBzZWRTZWMgKiAxMCkgLyAxMFxuICAgICAgICA6IHByZXZSZWMhLmJlc3RUaW1lU2VjLFxuICAgIH07XG5cbiAgICBpZiAoIXNhdmVEYXRhLmNvbXBsZXRlZExldmVscy5pbmNsdWRlcyhsZXZlbElkKSkge1xuICAgICAgc2F2ZURhdGEuY29tcGxldGVkTGV2ZWxzLnB1c2gobGV2ZWxJZCk7XG4gICAgICBzYXZlRGF0YS5jb21wbGV0ZWRMZXZlbHMuc29ydCgoYSwgYikgPT4gYSAtIGIpO1xuICAgIH1cblxuICAgIGNvbnN0IG5ld2x5VW5sb2NrZWQgPSBsZXZlbElkIDwgVE9UQUxfTEVWRUxTICYmIHNhdmVEYXRhLnVubG9ja2VkTGV2ZWwgPD0gbGV2ZWxJZDtcbiAgICBpZiAobGV2ZWxJZCA8IFRPVEFMX0xFVkVMUykge1xuICAgICAgc2F2ZURhdGEudW5sb2NrZWRMZXZlbCA9IE1hdGgubWF4KHNhdmVEYXRhLnVubG9ja2VkTGV2ZWwsIGxldmVsSWQgKyAxKTtcbiAgICAgIHNhdmVEYXRhLmxhc3RQbGF5ZWRMZXZlbCA9IGxldmVsSWQgKyAxO1xuICAgIH0gZWxzZSB7XG4gICAgICBzYXZlRGF0YS5sYXN0UGxheWVkTGV2ZWwgPSBsZXZlbElkO1xuICAgIH1cblxuICAgIGlmIChzYXZlRGF0YS5iZXN0VGltZVNlYyA9PT0gbnVsbCB8fCBlbGFwc2VkU2VjIDwgc2F2ZURhdGEuYmVzdFRpbWVTZWMpIHtcbiAgICAgIHNhdmVEYXRhLmJlc3RUaW1lU2VjID0gTWF0aC5yb3VuZChlbGFwc2VkU2VjICogMTApIC8gMTA7XG4gICAgfVxuICAgIHNhdmVEYXRhLmJlc3RTY29yZSA9IE1hdGgubWF4KHNhdmVEYXRhLmJlc3RTY29yZSwgc2NvcmUpO1xuICAgIHBlcnNpc3RTYXZlKCk7XG4gICAgcmVmcmVzaEJlc3RMYWJlbHMoKTtcbiAgICByZW5kZXJMZXZlbFNlbGVjdCgpO1xuXG4gICAgLy8gVXBkYXRlIFZpY3RvcnkgU2NyZWVuIGNvcHkgJiBidXR0b25zXG4gICAgaWYgKGxldmVsSWQgPT09IFRPVEFMX0xFVkVMUykge1xuICAgICAgdmljVGl0bGVFbC50ZXh0Q29udGVudCA9ICdURU1QTEUgU1VNTUlUIFJFQUNIRUQhJztcbiAgICAgIHZpY1N1YnRpdGxlRWwudGV4dENvbnRlbnQgPSAnWW91IGNsYWltZWQgdGhlIEdvbGRlbiBCYW5hbmEgUmV3YXJkIGFuZCBjb25xdWVyZWQgYWxsIDUgbGV2ZWxzIG9mIEp1bmdsZSBDbGltYiEnO1xuICAgICAgYnRuTmV4dExldmVsLnN0eWxlLmRpc3BsYXkgPSAnbm9uZSc7XG4gICAgfSBlbHNlIHtcbiAgICAgIHZpY1RpdGxlRWwudGV4dENvbnRlbnQgPSBgTEVWRUwgJHtsZXZlbElkfSBDT01QTEVURSFgO1xuICAgICAgdmljU3VidGl0bGVFbC50ZXh0Q29udGVudCA9IG5ld2x5VW5sb2NrZWRcbiAgICAgICAgPyBgJHtsZXZlbE5hbWV9IGNvbnF1ZXJlZCEgTGV2ZWwgJHtsZXZlbElkICsgMX0gaXMgbm93IHVubG9ja2VkIWBcbiAgICAgICAgOiBgJHtsZXZlbE5hbWV9IGNvbnF1ZXJlZCEgUmVhZHkgZm9yIHRoZSBuZXh0IGNsaW1iP2A7XG4gICAgICBidG5OZXh0TGV2ZWwuc3R5bGUuZGlzcGxheSA9ICdpbmxpbmUtZmxleCc7XG4gICAgICBidG5OZXh0TGV2ZWwudGV4dENvbnRlbnQgPSBgTkVYVDogTFZMICR7bGV2ZWxJZCArIDF9YDtcbiAgICB9XG5cbiAgICB2aWNUaW1lRWwudGV4dENvbnRlbnQgPSBmb3JtYXRUaW1lKGVsYXBzZWRTZWMpO1xuICAgIHZpY0JhbmFuYXNFbC50ZXh0Q29udGVudCA9IGAke2JhbmFuYXN9LyR7dG90YWxCYW5hbmFzfWA7XG4gICAgdmljU2NvcmVFbC50ZXh0Q29udGVudCA9IFN0cmluZyhzY29yZSk7XG5cbiAgICBjb25zdCBiZXN0VGltZSA9IHNhdmVEYXRhLmxldmVsUmVjb3Jkc1tsZXZlbElkXS5iZXN0VGltZVNlYztcbiAgICB2aWNCZXN0RWwudGV4dENvbnRlbnQgPSBpc05ld0Jlc3RUaW1lXG4gICAgICA/IGBOZXcgTGV2ZWwgUmVjb3JkOiAke2Zvcm1hdFRpbWUoYmVzdFRpbWUhKX0gXHUyMDIyIEJlc3QgQmFuYW5hczogJHtzYXZlRGF0YS5sZXZlbFJlY29yZHNbbGV2ZWxJZF0uYmVzdEJhbmFuYXN9LyR7dG90YWxCYW5hbmFzfWBcbiAgICAgIDogYEJlc3QgVGltZTogJHtmb3JtYXRUaW1lKGJlc3RUaW1lISl9IFx1MjAyMiBCZXN0IEJhbmFuYXM6ICR7c2F2ZURhdGEubGV2ZWxSZWNvcmRzW2xldmVsSWRdLmJlc3RCYW5hbmFzfS8ke3RvdGFsQmFuYW5hc31gO1xuXG4gICAgc3luY1dpbmRvd0dhbWUoc2NlbmUuZ2V0U25hcHNob3QoKSk7XG4gIH0pO1xuXG4gIC8vIFVJIEJ1dHRvbiBCaW5kaW5nc1xuICBidG5QbGF5LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgIHdpbmRvdy5nYW1lPy5zdGFydCgpO1xuICB9KTtcblxuICBidG5PcGVuTGV2ZWxzLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgIG9wZW5MZXZlbFNlbGVjdFNjcmVlbigndGl0bGUnKTtcbiAgfSk7XG5cbiAgYnRuSHVkTGV2ZWxzLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgIG9wZW5MZXZlbFNlbGVjdFNjcmVlbigncGxheWluZycpO1xuICB9KTtcblxuICBidG5MZXZlbHNCYWNrLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgIGF1ZGlvLnBsYXlDbGljaygpO1xuICAgIHNjZW5lLnNldFNjcmVlbk1vZGUobGV2ZWxTZWxlY3RSZXR1cm5Nb2RlKTtcbiAgfSk7XG5cbiAgYnRuTmV4dExldmVsLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgIGNvbnN0IG5leHRJZCA9IE1hdGgubWluKFRPVEFMX0xFVkVMUywgc2NlbmUuZ2V0Q3VycmVudExldmVsSWQoKSArIDEpO1xuICAgIHN0YXJ0TGV2ZWxCeUlkKG5leHRJZCk7XG4gIH0pO1xuXG4gIGJ0blBsYXlBZ2Fpbi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICB3aW5kb3cuZ2FtZT8ucmVzdGFydCgpO1xuICB9KTtcblxuICBidG5WaWNMZXZlbHMuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgb3BlbkxldmVsU2VsZWN0U2NyZWVuKCd2aWN0b3J5Jyk7XG4gIH0pO1xuXG4gIGJ0bkNoZWNrcG9pbnQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgc2NlbmUucmVzcGF3bkF0Q2hlY2twb2ludCgpO1xuICB9KTtcblxuICBidG5SZXN0YXJ0LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgIHdpbmRvdy5nYW1lPy5yZXN0YXJ0KCk7XG4gIH0pO1xuXG4gIGJ0bk11dGUuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgY29uc3QgbXV0ZWQgPSBhdWRpby50b2dnbGVNdXRlKCk7XG4gICAgYnRuTXV0ZS50ZXh0Q29udGVudCA9IG11dGVkID8gJ011dGVkJyA6ICdTb3VuZCc7XG4gIH0pO1xuXG4gIC8vIEFsbG93IEVudGVyIG9yIFNwYWNlIG9uIHRpdGxlIHNjcmVlbiB0byBzdGFydCBxdWlja2x5XG4gIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgKGUpID0+IHtcbiAgICBpZiAod2luZG93LmdhbWU/LnN0YXRlLnNjcmVlbiA9PT0gJ3RpdGxlJyAmJiAoZS5jb2RlID09PSAnRW50ZXInIHx8IGUuY29kZSA9PT0gJ1NwYWNlJykpIHtcbiAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgIHdpbmRvdy5nYW1lLnN0YXJ0KCk7XG4gICAgfVxuICB9KTtcblxuICAvLyBUb3VjaCBidXR0b24gYmluZGluZ3MgKHBvaW50ZXIgZXZlbnRzIHNvIG11bHRpLXRvdWNoIHdvcmtzIHNtb290aGx5KVxuICBjb25zdCBiaW5kVG91Y2hIb2xkID0gKGJ0bjogSFRNTEJ1dHRvbkVsZW1lbnQsIGRpcjogbnVtYmVyKTogdm9pZCA9PiB7XG4gICAgY29uc3QgZG93biA9IChlOiBQb2ludGVyRXZlbnQpID0+IHtcbiAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgIGUuc3RvcFByb3BhZ2F0aW9uKCk7XG4gICAgICBidG4uY2xhc3NMaXN0LmFkZCgnYWN0aXZlJyk7XG4gICAgICBzY2VuZS50b3VjaE1vdmVYID0gZGlyO1xuICAgIH07XG4gICAgY29uc3QgdXAgPSAoZTogUG9pbnRlckV2ZW50KSA9PiB7XG4gICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICBlLnN0b3BQcm9wYWdhdGlvbigpO1xuICAgICAgYnRuLmNsYXNzTGlzdC5yZW1vdmUoJ2FjdGl2ZScpO1xuICAgICAgaWYgKHNjZW5lLnRvdWNoTW92ZVggPT09IGRpcikgc2NlbmUudG91Y2hNb3ZlWCA9IDA7XG4gICAgfTtcbiAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLCBkb3duKTtcbiAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcnVwJywgdXApO1xuICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyY2FuY2VsJywgdXApO1xuICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVybGVhdmUnLCB1cCk7XG4gIH07XG5cbiAgYmluZFRvdWNoSG9sZCh0b3VjaExlZnRCdG4sIC0xKTtcbiAgYmluZFRvdWNoSG9sZCh0b3VjaFJpZ2h0QnRuLCAxKTtcblxuICB0b3VjaEp1bXBCdG4uYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLCAoZSkgPT4ge1xuICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICBlLnN0b3BQcm9wYWdhdGlvbigpO1xuICAgIHRvdWNoSnVtcEJ0bi5jbGFzc0xpc3QuYWRkKCdhY3RpdmUnKTtcbiAgICBzY2VuZS50cmlnZ2VyVG91Y2hKdW1wRG93bigpO1xuICB9KTtcbiAgY29uc3QgZW5kSnVtcCA9IChlOiBQb2ludGVyRXZlbnQpID0+IHtcbiAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgZS5zdG9wUHJvcGFnYXRpb24oKTtcbiAgICB0b3VjaEp1bXBCdG4uY2xhc3NMaXN0LnJlbW92ZSgnYWN0aXZlJyk7XG4gICAgc2NlbmUudHJpZ2dlclRvdWNoSnVtcFVwKCk7XG4gIH07XG4gIHRvdWNoSnVtcEJ0bi5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVydXAnLCBlbmRKdW1wKTtcbiAgdG91Y2hKdW1wQnRuLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJjYW5jZWwnLCBlbmRKdW1wKTtcbiAgdG91Y2hKdW1wQnRuLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJsZWF2ZScsIGVuZEp1bXApO1xufVxuXG5ib290KCk7XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IFBsYXRmb3JtIHN0b3JhZ2UsIGF1dG8tc2F2ZSwgYW5kIHRvdWNoLWdhbWVwYWQgaGVscGVycyBmb3JcbiAqIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIFdyYXBzIGB3aW5kb3cucGlsbG93Zm9ydD8uc3RvcmFnZWAgKHdpdGggYSBzYWZlIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrIGZvclxuICogbG9jYWwgcGxheXRlc3RzIGFuZCBzdGFuZGFsb25lIHByZXZpZXdzKSBhbmQgYHdpbmRvdy5waWxsb3dmb3J0Py5nYW1lcGFkYFxuICogc28gZ2FtZXMgZG8gbm90IG5lZWQgdG8gcmUtaW1wbGVtZW50IHBlcnNpc3RlbmNlIHBsdW1iaW5nIG9yIHJlYWQgU0RLIGAuZC50c2BcbiAqIGZpbGVzIG9uIGV2ZXJ5IGJ1aWxkLlxuICovXG5cbi8qKiBBIHRvdWNoLWdhbWVwYWQgYnV0dG9uIHNwZWMgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCB0eXBlIEdhbWVwYWRCdXR0b24gPSB0cnVlIHwgc3RyaW5nIHwge2xhYmVsOiBzdHJpbmc7IGtleTogc3RyaW5nfTtcblxuLyoqIFRvdWNoLWdhbWVwYWQgY29udHJvbCBsYXlvdXQgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgR2FtZXBhZENvbnRyb2xzIHtcbiAgZHBhZD86IHRydWUgfCAnYXJyb3dzJyB8ICd3YXNkJztcbiAgYT86IEdhbWVwYWRCdXR0b247XG4gIGI/OiBHYW1lcGFkQnV0dG9uO1xuICB4PzogR2FtZXBhZEJ1dHRvbjtcbiAgeT86IEdhbWVwYWRCdXR0b247XG4gIGxvb2s/OiAoZHg6IG51bWJlciwgZHk6IG51bWJlcikgPT4gdm9pZDtcbiAgem9vbT86IHRydWU7XG59XG5cbi8qKiBPcHRpb25zIGZvciByZWdpc3RlckF1dG9TYXZlKCksIG1hdGNoaW5nIGBwaWxsb3dmb3J0L3N0b3JhZ2UuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1dG9TYXZlT3B0aW9ucyB7XG4gIC8qKiBQZXJpb2RpYyBzYXZlIGludGVydmFsIGluIG1zIChkZWZhdWx0IDEwMDAwLCBtaW4gMTAwMDsgMCBkaXNhYmxlcykuICovXG4gIGludGVydmFsTXM/OiBudW1iZXI7XG4gIC8qKiBXaGVuIHNldCwgcGVyc2lzdHMgdGhlIGNhbGxiYWNrJ3MgcmV0dXJuIHZhbHVlIHVuZGVyIHRoaXMgc2luZ2xlIGtleS4gKi9cbiAga2V5Pzogc3RyaW5nO1xufVxuXG4vKiogQ2FsbGJhY2sgcGFzc2VkIHRvIHJlZ2lzdGVyQXV0b1NhdmUoKS4gKi9cbmV4cG9ydCB0eXBlIEF1dG9TYXZlQ2FsbGJhY2sgPSAoXG4gIHJlYXNvbjogc3RyaW5nLFxuKSA9PlxuICB8IFJlY29yZDxzdHJpbmcsIHVua25vd24+XG4gIHwgdW5rbm93blxuICB8IHZvaWRcbiAgfCBQcm9taXNlPFJlY29yZDxzdHJpbmcsIHVua25vd24+IHwgdW5rbm93biB8IHZvaWQ+O1xuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydFN0b3JhZ2Uge1xuICBnZXQ8VCA9IHVua25vd24+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU/OiBUKTogUHJvbWlzZTxUIHwgbnVsbD47XG4gIHNldDxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+O1xuICBkZWxldGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+O1xuICBvbkF1dG9TYXZlKGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLCBvcHRpb25zPzogQXV0b1NhdmVPcHRpb25zKTogKCkgPT4gdm9pZDtcbn1cblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRHbG9iYWwge1xuICBzdG9yYWdlPzogUGlsbG93Zm9ydFN0b3JhZ2U7XG4gIGdhbWVwYWQ/OiB7XG4gICAgc2V0Q29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkO1xuICB9O1xufVxuXG4vKipcbiAqIE1heCB0aW1lIChtcykgdG8gd2FpdCBmb3IgdGhlIHBhcmVudC1mcmFtZSBzdG9yYWdlIGJyaWRnZSBiZWZvcmUgZmFsbGluZyBiYWNrXG4gKiB0byBgbG9jYWxTdG9yYWdlYC4gUHJldmVudHMgMTVzIGZyZWV6ZXMgd2hlbiBhIGdhbWUgaXMgZW1iZWRkZWQgaW4gYW4gaWZyYW1lXG4gKiB3aXRob3V0IFBpbGxvd2ZvcnQncyBzdG9yYWdlIGhvc3QgKGUuZy4gWmlwbGluZSBTeFMgb3IgQ3Jvd2RQaXgpLlxuICovXG5jb25zdCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyA9IDIwMDA7XG5cbi8qKiBTdG9yYWdlIGluc3RhbmNlcyB0aGF0IHRpbWVkIG91dCB3aXRoIG5vIGhvc3QgcmVzcG9uZGVyIChjaXJjdWl0IGJyZWFrZXIpLiAqL1xuY29uc3QgdGltZWRPdXRTdG9yYWdlcyA9IG5ldyBXZWFrU2V0PFBpbGxvd2ZvcnRTdG9yYWdlPigpO1xuXG5mdW5jdGlvbiBnZXRQaWxsb3dmb3J0KCk6IFBpbGxvd2ZvcnRHbG9iYWwgfCB1bmRlZmluZWQge1xuICByZXR1cm4gKGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfSkucGlsbG93Zm9ydDtcbn1cblxuZnVuY3Rpb24gY2FsbEhvc3RTdG9yYWdlPFQ+KFxuICBzdG9yYWdlOiBQaWxsb3dmb3J0U3RvcmFnZSxcbiAgZm46ICgpID0+IFByb21pc2U8VD4sXG4pOiBQcm9taXNlPFQ+IHtcbiAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIFByb21pc2UucmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgfVxuICByZXR1cm4gbmV3IFByb21pc2U8VD4oKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuICAgIGxldCBzZXR0bGVkID0gZmFsc2U7XG4gICAgY29uc3QgdGltZXIgPSBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIGlmIChzZXR0bGVkKSByZXR1cm47XG4gICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgIHRpbWVkT3V0U3RvcmFnZXMuYWRkKHN0b3JhZ2UpO1xuICAgICAgY29uc29sZS53YXJuKFxuICAgICAgICAnW3dlYi1raXRdIGhvc3Qgc3RvcmFnZSB0aW1lZCBvdXQ7IGZhbGxpbmcgYmFjayB0byBsb2NhbFN0b3JhZ2UgZm9yIHRoaXMgc2Vzc2lvbi4nLFxuICAgICAgKTtcbiAgICAgIHJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gICAgfSwgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMpO1xuXG4gICAgUHJvbWlzZS5yZXNvbHZlKClcbiAgICAgIC50aGVuKGZuKVxuICAgICAgLnRoZW4oXG4gICAgICAgICh2YWx1ZSkgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlc29sdmUodmFsdWUpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICAgKGVycikgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlamVjdChlcnIpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICk7XG4gIH0pO1xufVxuXG5mdW5jdGlvbiByZWFkTG9jYWxTdG9yYWdlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBUIHtcbiAgdHJ5IHtcbiAgICBjb25zdCByYXcgPSBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uZ2V0SXRlbShrZXkpO1xuICAgIGlmIChyYXcgPT09IG51bGwgfHwgcmF3ID09PSB1bmRlZmluZWQpIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gICAgcmV0dXJuIEpTT04ucGFyc2UocmF3KSBhcyBUO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICB9XG59XG5cbmZ1bmN0aW9uIHdyaXRlTG9jYWxTdG9yYWdlKGtleTogc3RyaW5nLCB2YWx1ZTogdW5rbm93bik6IHZvaWQge1xuICB0cnkge1xuICAgIGlmICh2YWx1ZSA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCBzZXJpYWxpemVkID0gSlNPTi5zdHJpbmdpZnkodmFsdWUpO1xuICAgIGlmIChzZXJpYWxpemVkICE9PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5zZXRJdGVtKGtleSwgc2VyaWFsaXplZCk7XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBPcGFxdWUgYmxvYjogaWZyYW1lcyBhbmQgcXVvdGEgZXJyb3JzIHRocm93OyBpZ25vcmUgc2FmZWx5LlxuICB9XG59XG5cbi8qKlxuICogUmVhZHMgcGVyc2lzdGVkIEpTT04gZm9yIGBrZXlgLCBmYWxsaW5nIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAgYW5kIHRoZW5cbiAqIGBkZWZhdWx0VmFsdWVgIHdoZW4gbWlzc2luZyBvciB1bnJlYWRhYmxlLlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gbG9hZFN0YXRlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmdldCkge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCB2YWx1ZSA9IGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PlxuICAgICAgICBzdG9yYWdlLmdldDxUPihrZXksIGRlZmF1bHRWYWx1ZSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHZhbHVlID09PSBudWxsIHx8IHZhbHVlID09PSB1bmRlZmluZWQgPyBkZWZhdWx0VmFsdWUgOiB2YWx1ZTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHJldHVybiByZWFkTG9jYWxTdG9yYWdlKGtleSwgZGVmYXVsdFZhbHVlKTtcbn1cblxuLyoqXG4gKiBQZXJzaXN0cyBKU09OLXNlcmlhbGl6YWJsZSBgdmFsdWVgIHVuZGVyIGBrZXlgIHZpYSBwbGF0Zm9ybSBzdG9yYWdlLCBmYWxsaW5nXG4gKiBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgLiBOZXZlciB0aHJvd3Mgb24gc3RvcmFnZSB1bmF2YWlsYWJpbGl0eS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHNhdmVTdGF0ZTxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LnNldCkge1xuICAgIHRyeSB7XG4gICAgICByZXR1cm4gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2Uuc2V0KGtleSwgdmFsdWUpKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHdyaXRlTG9jYWxTdG9yYWdlKGtleSwgdmFsdWUpO1xuICByZXR1cm4gdmFsdWU7XG59XG5cbi8qKiBEZWxldGVzIGBrZXlgIGZyb20gcGxhdGZvcm0gc3RvcmFnZSAob3IgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2spLiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGRlbGV0ZVN0YXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5kZWxldGUpIHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2UuZGVsZXRlKGtleSkpO1xuICAgICAgcmV0dXJuO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgdHJ5IHtcbiAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaW4gb3BhcXVlIGlmcmFtZXMuXG4gIH1cbn1cblxuZnVuY3Rpb24gbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogdm9pZCB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICB3cml0ZUxvY2FsU3RvcmFnZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgZm9yIChjb25zdCBbaywgdl0gb2YgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPikpIHtcbiAgICAgIGlmICh2ICE9PSB1bmRlZmluZWQpIHdyaXRlTG9jYWxTdG9yYWdlKGssIHYpO1xuICAgIH1cbiAgfVxufVxuXG5hc3luYyBmdW5jdGlvbiBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IFByb21pc2U8dm9pZD4ge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgYXdhaXQgc2F2ZVN0YXRlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pXG4gICAgICAgIC5maWx0ZXIoKFssIHZdKSA9PiB2ICE9PSB1bmRlZmluZWQpXG4gICAgICAgIC5tYXAoKFtrLCB2XSkgPT4gc2F2ZVN0YXRlKGssIHYpKSxcbiAgICApO1xuICB9XG59XG5cbi8qKlxuICogUmVnaXN0ZXJzIGFuIGF1dG8tc2F2ZSBjYWxsYmFjayB1c2luZyBgcGlsbG93Zm9ydC5zdG9yYWdlLm9uQXV0b1NhdmVgIHdoZW5cbiAqIGF2YWlsYWJsZSwgb3IgZmFsbHMgYmFjayB0byBgdmlzaWJpbGl0eWNoYW5nZWAsIGBwYWdlaGlkZWAsIGFuZCBhIHBlcmlvZGljXG4gKiB0aW1lciB3cml0aW5nIHRocm91Z2ggYHNhdmVTdGF0ZWAuIFJldHVybnMgYHVuc3Vic2NyaWJlKClgLlxuICovXG5leHBvcnQgZnVuY3Rpb24gcmVnaXN0ZXJBdXRvU2F2ZShcbiAgY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyA9IHt9LFxuKTogKCkgPT4gdm9pZCB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5vbkF1dG9TYXZlICYmICF0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBzdG9yYWdlLm9uQXV0b1NhdmUoYXN5bmMgKHJlYXNvbikgPT4ge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgICAgICByZXR1cm4gdW5kZWZpbmVkO1xuICAgICAgfVxuICAgICAgLy8gTWlycm9yIHRvIGxvY2FsU3RvcmFnZSAoY2F1Z2h0IG5vLW9wIGluIHJlYWwgUGlsbG93Zm9ydCBnYW1lIGlmcmFtZXMpXG4gICAgICAvLyBzbyBob3N0bGVzcyBpZnJhbWVzIHN0aWxsIHBlcnNpc3QgaWYgbm8gZWFybGllciByZWFkIHRpbWVkIG91dCwgd2hpbGVcbiAgICAgIC8vIHJldHVybmluZyBgZGF0YWAgcHJlc2VydmVzIHN0b3JhZ2UuanMncyBzZXRCYXRjaCArIGZsdXNoSW1tZWRpYXRlLlxuICAgICAgbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShkYXRhLCBvcHRpb25zKTtcbiAgICAgIHJldHVybiBkYXRhO1xuICAgIH0sIG9wdGlvbnMpO1xuICB9XG5cbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGNvbnN0IHJ1biA9IGFzeW5jIChyZWFzb246IHN0cmluZykgPT4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgY29uc29sZS5lcnJvcignW3dlYi1raXRdIGF1dG8tc2F2ZTonLCBlcnJvcik7XG4gICAgfVxuICB9O1xuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCBsaXN0ZW5lck9wdHMgPSB7c2lnbmFsOiBhYm9ydC5zaWduYWx9O1xuICBjb25zdCBkb2MgPSAoZ2xvYmFsVGhpcyBhcyB7ZG9jdW1lbnQ/OiBEb2N1bWVudH0pLmRvY3VtZW50O1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBkb2M/LmFkZEV2ZW50TGlzdGVuZXIoXG4gICAgJ3Zpc2liaWxpdHljaGFuZ2UnLFxuICAgICgpID0+IHtcbiAgICAgIGlmIChkb2M/LnZpc2liaWxpdHlTdGF0ZSA9PT0gJ2hpZGRlbicpIHZvaWQgcnVuKCd2aXNpYmlsaXR5Y2hhbmdlJyk7XG4gICAgfSxcbiAgICBsaXN0ZW5lck9wdHMsXG4gICk7XG4gIHdpbj8uYWRkRXZlbnRMaXN0ZW5lcigncGFnZWhpZGUnLCAoKSA9PiB2b2lkIHJ1bigncGFnZWhpZGUnKSwgbGlzdGVuZXJPcHRzKTtcblxuICBjb25zdCByYXdJbnRlcnZhbCA9IG9wdGlvbnMuaW50ZXJ2YWxNcyA/PyAxMDAwMDtcbiAgbGV0IHRpbWVyOiBSZXR1cm5UeXBlPHR5cGVvZiBzZXRJbnRlcnZhbD4gfCBudWxsID0gbnVsbDtcbiAgaWYgKE51bWJlci5pc0Zpbml0ZShyYXdJbnRlcnZhbCkgJiYgcmF3SW50ZXJ2YWwgPiAwKSB7XG4gICAgY29uc3QgY2xhbXBlZE1zID0gTWF0aC5tYXgoMTAwMCwgcmF3SW50ZXJ2YWwpO1xuICAgIHRpbWVyID0gc2V0SW50ZXJ2YWwoKCkgPT4gdm9pZCBydW4oJ2ludGVydmFsJyksIGNsYW1wZWRNcyk7XG4gIH1cblxuICByZXR1cm4gKCkgPT4ge1xuICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICBhYm9ydC5hYm9ydCgpO1xuICAgIGlmICh0aW1lciAhPT0gbnVsbCkgY2xlYXJJbnRlcnZhbCh0aW1lcik7XG4gIH07XG59XG5cbi8qKlxuICogU2hvd3Mgb3IgdXBkYXRlcyB0b3VjaCBjb250cm9scyBvbiBwaG9uZXMsIG9yIGhpZGVzIHRoZW0gd2hlbiBgbnVsbGAuXG4gKiBTYWZlIG5vLW9wIHdoZW4gdGhlIHRvdWNoLWdhbWVwYWQgc2NyaXB0IGlzIG5vdCBsb2FkZWQuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBzZXRUb3VjaENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgKFxuICAgICAgZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9XG4gICAgKS5waWxsb3dmb3J0Py5nYW1lcGFkPy5zZXRDb250cm9scyhjb250cm9scyk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpZiB0b3VjaC1nYW1lcGFkIGhvc3Qgc2NyaXB0IGlzIHVuYXZhaWxhYmxlLlxuICB9XG59XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IEVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gcGx1bWJpbmcgZm9yIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIEhhbmRsZXMgZmlyc3QtZ2VzdHVyZSBBdWRpb0NvbnRleHQgdW5sb2NrLCBpZnJhbWUtc2FmZSBgZmV0Y2goc3RyaW5nKWAgYXVkaW9cbiAqIGxvYWRpbmcsIGxvb3BpbmcgQkdNIHdpdGggY3Jvc3NmYWRlL3N0b3AsIHJhdGUtbGltaXRlZCBvbmUtc2hvdCBTRlgsIHZvbHVtZVxuICogYnVzZXMsIGFuZCBvcHRpb25hbCBtdXRlIHBlcnNpc3RlbmNlLiBDb250YWlucyBubyBwcmVzZXQgc291bmRzOyBleHBvc2VzXG4gKiBgY29udGV4dGAgYW5kIGBzZnhHYWluYC9gYmdtR2FpbmAgc28gZ2FtZXMgd2l0aCBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocyBjYW5cbiAqIGNvbm5lY3QgaW50byB0aGUgc2FtZSB1bmxvY2tlZCwgbXV0ZS1hd2FyZSBidXMuXG4gKi9cblxuaW1wb3J0IHtsb2FkU3RhdGUsIHNhdmVTdGF0ZX0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybSc7XG5cbi8qKiBPcHRpb25zIGZvciBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb09wdGlvbnMge1xuICAvKiogSW5pdGlhbCBCR00gYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuNS4gKi9cbiAgYmdtVm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBTRlggYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuOC4gKi9cbiAgc2Z4Vm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBtdXRlIHN0YXRlIChvdmVycmlkZGVuIGlmIGBtdXRlU3RvcmFnZUtleWAgaGFzIGEgc2F2ZWQgdmFsdWUpLiAqL1xuICBtdXRlZD86IGJvb2xlYW47XG4gIC8qKiBXaGVuIHNldCwgbG9hZHMgYW5kIHBlcnNpc3RzIHRoZSBtdXRlIGJvb2xlYW4gdW5kZXIgdGhpcyBzdG9yYWdlIGtleS4gKi9cbiAgbXV0ZVN0b3JhZ2VLZXk/OiBzdHJpbmc7XG4gIC8qKiBEZWZhdWx0IG1pbmltdW0gbXMgYmV0d2VlbiBpZGVudGljYWwgU0ZYIHBsYXlzLiBEZWZhdWx0IDQwLiAqL1xuICBkZWZhdWx0U2Z4TWluR2FwTXM/OiBudW1iZXI7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHN1cHBseWluZyBhIGZha2UgQXVkaW9Db250ZXh0LiAqL1xuICBjcmVhdGVDb250ZXh0PzogKCkgPT4gQXVkaW9Db250ZXh0O1xuICAvKiogVGVzdCBob29rIGZvciB0aGUgbW9ub3RvbmljIGNsb2NrIChtcykuIERlZmF1bHRzIHRvIGBwZXJmb3JtYW5jZS5ub3dgLiAqL1xuICBub3c/OiAoKSA9PiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5QmdtKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEJnbVBsYXlPcHRpb25zIHtcbiAgbG9vcD86IGJvb2xlYW47XG4gIC8qKiBQZXItdHJhY2sgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBPcHRpb25hbCBmYWRlLWluL291dCBkdXJhdGlvbiBpbiBtcy4gRGVmYXVsdCAwLiAqL1xuICBmYWRlTXM/OiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5U2Z4KCkuICovXG5leHBvcnQgaW50ZXJmYWNlIFNmeFBsYXlPcHRpb25zIHtcbiAgLyoqIFBlci1wbGF5IGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogQmFzZSBwbGF5YmFjayByYXRlLiBEZWZhdWx0IDEuICovXG4gIHJhdGU/OiBudW1iZXI7XG4gIC8qKiBSYW5kb20gXHUwMEIxIHBsYXliYWNrIHJhdGUgc3ByZWFkIChlLmcuIDAuMDggXHUyMTkyIFtyYXRlLTAuMDgsIHJhdGUrMC4wOF0pLiAqL1xuICBqaXR0ZXI/OiBudW1iZXI7XG4gIC8qKiBNaW5pbXVtIG1zIGJldHdlZW4gcGxheXMgb2YgdGhlIHNhbWUga2V5LiBEZWZhdWx0cyB0byBgZGVmYXVsdFNmeE1pbkdhcE1zYC4gKi9cbiAgbWluR2FwTXM/OiBudW1iZXI7XG59XG5cbi8qKiBIYW5kbGUgcmV0dXJuZWQgYnkgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9NYW5hZ2VyIHtcbiAgLyoqIFVubG9ja2VkIEF1ZGlvQ29udGV4dCAobnVsbCBiZWZvcmUgZmlyc3QgdW5sb2NrIG9yIHdoZW4gdW5zdXBwb3J0ZWQpLiAqL1xuICByZWFkb25seSBjb250ZXh0OiBBdWRpb0NvbnRleHQgfCBudWxsO1xuICAvKiogQkdNIGdhaW4gYnVzIGZvciBjdXN0b20gcm91dGluZy4gKi9cbiAgcmVhZG9ubHkgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogU0ZYIGdhaW4gYnVzIGZvciBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocy4gKi9cbiAgcmVhZG9ubHkgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogTGF6aWx5IGNyZWF0ZXMgYW5kIHJlc3VtZXMgdGhlIEF1ZGlvQ29udGV4dDsgc2FmZSB0byBjYWxsIHJlcGVhdGVkbHkuICovXG4gIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+O1xuICAvKiogUHJlbG9hZHMgbmFtZWQgYXVkaW8gVVJMcyBpbiBwYXJhbGxlbDsgbmV2ZXIgcmVqZWN0cyBvbiBtaXNzaW5nIGZpbGVzLiAqL1xuICBsb2FkKFxuICAgIHRyYWNrczogUmVjb3JkPHN0cmluZywgc3RyaW5nIHwgVVJMPixcbiAgKTogUHJvbWlzZTx7bG9hZGVkOiBzdHJpbmdbXTsgZmFpbGVkOiBzdHJpbmdbXX0+O1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBsb29waW5nIEJHTS4gKi9cbiAgcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogQmdtUGxheU9wdGlvbnMpOiB2b2lkO1xuICAvKiogU3RvcHMgYWN0aXZlIEJHTSAod2l0aCBvcHRpb25hbCBmYWRlLW91dCBpbiBtcykuICovXG4gIHN0b3BCZ20oZmFkZU1zPzogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgYSBvbmUtc2hvdCBTRlguICovXG4gIHBsYXlTZngoa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IFNmeFBsYXlPcHRpb25zKTogdm9pZDtcbiAgc2V0TXV0ZWQobXV0ZWQ6IGJvb2xlYW4pOiB2b2lkO1xuICB0b2dnbGVNdXRlKCk6IGJvb2xlYW47XG4gIGlzTXV0ZWQoKTogYm9vbGVhbjtcbiAgc2V0QmdtVm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgc2V0U2Z4Vm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFN0b3BzIGF1ZGlvLCByZW1vdmVzIGdlc3R1cmUgbGlzdGVuZXJzLCBhbmQgY2xvc2VzIHRoZSBBdWRpb0NvbnRleHQuICovXG4gIGRpc3Bvc2UoKTogdm9pZDtcbn1cblxuZnVuY3Rpb24gY2xhbXAwMSh2OiBudW1iZXIpOiBudW1iZXIge1xuICByZXR1cm4gTnVtYmVyLmlzRmluaXRlKHYpID8gTWF0aC5taW4oMSwgTWF0aC5tYXgoMCwgdikpIDogMDtcbn1cblxuYXN5bmMgZnVuY3Rpb24gcmVhZFNhdmVkTXV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8Ym9vbGVhbiB8IG51bGw+IHtcbiAgY29uc3QgdmFsID0gYXdhaXQgbG9hZFN0YXRlPGJvb2xlYW4gfCBudWxsPihrZXksIG51bGwpO1xuICByZXR1cm4gdHlwZW9mIHZhbCA9PT0gJ2Jvb2xlYW4nID8gdmFsIDogbnVsbDtcbn1cblxuZnVuY3Rpb24gd3JpdGVTYXZlZE11dGUoa2V5OiBzdHJpbmcsIG11dGVkOiBib29sZWFuKTogdm9pZCB7XG4gIHZvaWQgc2F2ZVN0YXRlKGtleSwgbXV0ZWQpO1xufVxuXG4vKiogQ3JlYXRlcyBhbiBlbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIG1hbmFnZXIgd2l0aCBhdXRvbWF0aWMgZ2VzdHVyZSB1bmxvY2suICovXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlQXVkaW8ob3B0aW9uczogQXVkaW9PcHRpb25zID0ge30pOiBBdWRpb01hbmFnZXIge1xuICBsZXQgYmdtVm9sdW1lID0gY2xhbXAwMShvcHRpb25zLmJnbVZvbHVtZSA/PyAwLjUpO1xuICBsZXQgc2Z4Vm9sdW1lID0gY2xhbXAwMShvcHRpb25zLnNmeFZvbHVtZSA/PyAwLjgpO1xuICBsZXQgbXV0ZWQgPSBCb29sZWFuKG9wdGlvbnMubXV0ZWQgPz8gZmFsc2UpO1xuICBjb25zdCBtdXRlU3RvcmFnZUtleSA9IG9wdGlvbnMubXV0ZVN0b3JhZ2VLZXk7XG4gIGNvbnN0IGRlZmF1bHRTZnhNaW5HYXBNcyA9IE1hdGgubWF4KDAsIG9wdGlvbnMuZGVmYXVsdFNmeE1pbkdhcE1zID8/IDQwKTtcbiAgY29uc3Qgbm93ID0gb3B0aW9ucy5ub3cgPz8gKCgpID0+IHBlcmZvcm1hbmNlLm5vdygpKTtcblxuICBsZXQgY3R4OiBBdWRpb0NvbnRleHQgfCBudWxsID0gbnVsbDtcbiAgbGV0IG1hc3RlckdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGxldCBtdXRlRXhwbGljaXRseVNldCA9IGZhbHNlO1xuXG4gIGNvbnN0IHJhd0J5dGVzID0gbmV3IE1hcDxzdHJpbmcsIEFycmF5QnVmZmVyPigpO1xuICBjb25zdCBkZWNvZGVkID0gbmV3IE1hcDxzdHJpbmcsIEF1ZGlvQnVmZmVyPigpO1xuICBjb25zdCBwZW5kaW5nTG9hZHMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTx2b2lkPj4oKTtcbiAgY29uc3QgcmVnaXN0ZXJlZEtleXMgPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgY29uc3QgcGVuZGluZ0RlY29kZXMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+PigpO1xuICBjb25zdCBsYXN0U2Z4QXQgPSBuZXcgTWFwPHN0cmluZywgbnVtYmVyPigpO1xuXG4gIGxldCBjdXJyZW50QmdtOiB7XG4gICAga2V5OiBzdHJpbmc7XG4gICAgc291cmNlOiBBdWRpb0J1ZmZlclNvdXJjZU5vZGU7XG4gICAgZ2FpbjogR2Fpbk5vZGU7XG4gIH0gfCBudWxsID0gbnVsbDtcbiAgbGV0IHBlbmRpbmdCZ206IHtrZXk6IHN0cmluZzsgb3B0czogQmdtUGxheU9wdGlvbnN9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBsb2FkaW5nQmdtS2V5OiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdlbmVyYXRpb24gPSAwO1xuXG4gIGlmIChtdXRlU3RvcmFnZUtleSkge1xuICAgIHZvaWQgcmVhZFNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSkudGhlbigoc2F2ZWQpID0+IHtcbiAgICAgIGlmICghZGlzcG9zZWQgJiYgIW11dGVFeHBsaWNpdGx5U2V0ICYmIHNhdmVkICE9PSBudWxsKSB7XG4gICAgICAgIG11dGVkID0gc2F2ZWQ7XG4gICAgICAgIHN5bmNHYWlucygpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gc3luY0dhaW5zKCk6IHZvaWQge1xuICAgIGlmIChtYXN0ZXJHYWluKSBtYXN0ZXJHYWluLmdhaW4udmFsdWUgPSBtdXRlZCA/IDAgOiAxO1xuICAgIGlmIChiZ21HYWluKSBiZ21HYWluLmdhaW4udmFsdWUgPSBiZ21Wb2x1bWU7XG4gICAgaWYgKHNmeEdhaW4pIHNmeEdhaW4uZ2Fpbi52YWx1ZSA9IHNmeFZvbHVtZTtcbiAgfVxuXG4gIGZ1bmN0aW9uIGVuc3VyZUNvbnRleHQoKTogQXVkaW9Db250ZXh0IHwgbnVsbCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBpZiAoY3R4KSByZXR1cm4gY3R4O1xuICAgIGNvbnN0IGN0b3IgPVxuICAgICAgb3B0aW9ucy5jcmVhdGVDb250ZXh0ID8/XG4gICAgICAoKCkgPT4ge1xuICAgICAgICBjb25zdCBBdWRpb0N0eCA9XG4gICAgICAgICAgZ2xvYmFsVGhpcy5BdWRpb0NvbnRleHQgPz9cbiAgICAgICAgICAoZ2xvYmFsVGhpcyBhcyB7d2Via2l0QXVkaW9Db250ZXh0PzogdHlwZW9mIEF1ZGlvQ29udGV4dH0pXG4gICAgICAgICAgICAud2Via2l0QXVkaW9Db250ZXh0O1xuICAgICAgICBpZiAoIUF1ZGlvQ3R4KSB0aHJvdyBuZXcgRXJyb3IoJ0F1ZGlvQ29udGV4dCB1bmF2YWlsYWJsZScpO1xuICAgICAgICByZXR1cm4gbmV3IEF1ZGlvQ3R4KCk7XG4gICAgICB9KTtcbiAgICB0cnkge1xuICAgICAgY3R4ID0gY3RvcigpO1xuICAgICAgbWFzdGVyR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIHNmeEdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgc2Z4R2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgbWFzdGVyR2Fpbi5jb25uZWN0KGN0eC5kZXN0aW5hdGlvbik7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSBjYXRjaCB7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gZmV0Y2hCeXRlcyh1cmw6IHN0cmluZyB8IFVSTCk6IFByb21pc2U8QXJyYXlCdWZmZXIgfCBudWxsPiB7XG4gICAgdHJ5IHtcbiAgICAgIC8vIFBsYWluIHN0cmluZyBmZXRjaCgpIHdvcmtzIGluc2lkZSB0aGUgYmxvYjogcHJldmlldyBpZnJhbWUgYnJpZGdlLlxuICAgICAgY29uc3QgcmVzID0gYXdhaXQgZmV0Y2goU3RyaW5nKHVybCkpO1xuICAgICAgaWYgKCFyZXMub2spIHJldHVybiBudWxsO1xuICAgICAgcmV0dXJuIGF3YWl0IHJlcy5hcnJheUJ1ZmZlcigpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gcmVzb2x2ZUJ1ZmZlcihrZXlPclVybDogc3RyaW5nKTogUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGNvbnN0IGNhY2hlZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoY2FjaGVkKSByZXR1cm4gY2FjaGVkO1xuICAgIGNvbnN0IGluZmxpZ2h0ID0gcGVuZGluZ0RlY29kZXMuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoaW5mbGlnaHQpIHJldHVybiBpbmZsaWdodDtcblxuICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgcGVuZGluZ0xvYWQgPSBwZW5kaW5nTG9hZHMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKHBlbmRpbmdMb2FkKSB7XG4gICAgICAgICAgYXdhaXQgcGVuZGluZ0xvYWQ7XG4gICAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBhZnRlckxvYWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgICAgICAgaWYgKGFmdGVyTG9hZCkgcmV0dXJuIGFmdGVyTG9hZDtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuIG51bGw7XG4gICAgICAgIGxldCBieXRlcyA9IHJhd0J5dGVzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmICghYnl0ZXMpIHtcbiAgICAgICAgICBpZiAocmVnaXN0ZXJlZEtleXMuaGFzKGtleU9yVXJsKSkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgZmV0Y2hlZCA9IGF3YWl0IGZldGNoQnl0ZXMoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmICghZmV0Y2hlZCB8fCBkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgYnl0ZXMgPSBmZXRjaGVkO1xuICAgICAgICB9XG4gICAgICAgIC8vIFNsaWNlIHNvIGRlY29kZUF1ZGlvRGF0YSBkZXRhY2hpbmcgdGhlIGJ1ZmZlciBkb2VzIG5vdCBjb3JydXB0IGNhY2hlLlxuICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBhdWRpb0N0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICBkZWNvZGVkLnNldChrZXlPclVybCwgYnVmKTtcbiAgICAgICAgcmV0dXJuIGJ1ZjtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgIH0gZmluYWxseSB7XG4gICAgICAgIHBlbmRpbmdEZWNvZGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICB9XG4gICAgfSkoKTtcbiAgICBwZW5kaW5nRGVjb2Rlcy5zZXQoa2V5T3JVcmwsIHRhc2spO1xuICAgIHJldHVybiB0YXNrO1xuICB9XG5cbiAgZnVuY3Rpb24gc3RvcEJnbShmYWRlTXMgPSAwKTogdm9pZCB7XG4gICAgYmdtR2VuZXJhdGlvbisrO1xuICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgIGlmICghY3VycmVudEJnbSkgcmV0dXJuO1xuICAgIGNvbnN0IGFjdGl2ZSA9IGN1cnJlbnRCZ207XG4gICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgdHJ5IHtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGN0eCAmJiBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uY2FuY2VsU2NoZWR1bGVkVmFsdWVzPy4odCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LihhY3RpdmUuZ2Fpbi5nYWluLnZhbHVlLCB0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSgwLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCh0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AoKTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIFNvdXJjZSBtYXkgYWxyZWFkeSBoYXZlIGVuZGVkLlxuICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIHN0YXJ0QmdtTm93KGtleTogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucywgZ2VuOiBudW1iZXIpOiB2b2lkIHtcbiAgICBsb2FkaW5nQmdtS2V5ID0ga2V5O1xuICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXkpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgaWYgKGdlbiA9PT0gYmdtR2VuZXJhdGlvbiAmJiBsb2FkaW5nQmdtS2V5ID09PSBrZXkpIHtcbiAgICAgICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgICB9XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgZ2VuICE9PSBiZ21HZW5lcmF0aW9uIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhYmdtR2Fpbikge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoY3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgICBwZW5kaW5nQmdtID0ge2tleSwgb3B0c307XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgY29uc3QgdGFyZ2V0Vm9sID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICBzb3VyY2UubG9vcCA9IG9wdHMubG9vcCA/PyB0cnVlO1xuICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICBnYWluLmNvbm5lY3QoYmdtR2Fpbik7XG4gICAgICBjb25zdCBmYWRlTXMgPSBNYXRoLm1heCgwLCBvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LigwLCB0KTtcbiAgICAgICAgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKHRhcmdldFZvbCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gdGFyZ2V0Vm9sO1xuICAgICAgfVxuICAgICAgc291cmNlLm9uZW5kZWQgPSAoKSA9PiB7XG4gICAgICAgIGlmIChjdXJyZW50QmdtPy5zb3VyY2UgPT09IHNvdXJjZSkge1xuICAgICAgICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgICAgICB9XG4gICAgICB9O1xuICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICBjdXJyZW50QmdtID0ge2tleSwgc291cmNlLCBnYWlufTtcbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMgPSB7fSk6IHZvaWQge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGlmIChjdXJyZW50QmdtPy5rZXkgPT09IGtleU9yVXJsIHx8IGxvYWRpbmdCZ21LZXkgPT09IGtleU9yVXJsKSByZXR1cm47XG4gICAgc3RvcEJnbShvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICBjb25zdCBnZW4gPSArK2JnbUdlbmVyYXRpb247XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHBlbmRpbmdCZ20gPSB7a2V5OiBrZXlPclVybCwgb3B0c307XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHN0YXJ0QmdtTm93KGtleU9yVXJsLCBvcHRzLCBnZW4pO1xuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gdW5sb2NrKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHgpIHJldHVybjtcbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICB0cnkge1xuICAgICAgICBhd2FpdCBhdWRpb0N0eC5yZXN1bWUoKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgfVxuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3J1bm5pbmcnKSB7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgaWYgKHBlbmRpbmdCZ20gJiYgIWRpc3Bvc2VkKSB7XG4gICAgICAgIGNvbnN0IHtrZXksIG9wdHN9ID0gcGVuZGluZ0JnbTtcbiAgICAgICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgICAgIHN0YXJ0QmdtTm93KGtleSwgb3B0cywgYmdtR2VuZXJhdGlvbik7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGlmICh3aW4/LmFkZEV2ZW50TGlzdGVuZXIpIHtcbiAgICBjb25zdCBvbkdlc3R1cmUgPSAoKSA9PiB7XG4gICAgICB2b2lkIHVubG9jaygpO1xuICAgIH07XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gIH1cblxuICByZXR1cm4ge1xuICAgIGdldCBjb250ZXh0KCkge1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9LFxuICAgIGdldCBiZ21HYWluKCkge1xuICAgICAgcmV0dXJuIGJnbUdhaW47XG4gICAgfSxcbiAgICBnZXQgc2Z4R2FpbigpIHtcbiAgICAgIHJldHVybiBzZnhHYWluO1xuICAgIH0sXG4gICAgdW5sb2NrLFxuICAgIGFzeW5jIGxvYWQodHJhY2tzKSB7XG4gICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiB7bG9hZGVkOiBbXSwgZmFpbGVkOiBPYmplY3Qua2V5cyh0cmFja3MpfTtcbiAgICAgIGNvbnN0IGxvYWRlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGNvbnN0IGZhaWxlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgICBPYmplY3QuZW50cmllcyh0cmFja3MpLm1hcCgoW2tleSwgdXJsXSkgPT4ge1xuICAgICAgICAgIHJlZ2lzdGVyZWRLZXlzLmFkZChrZXkpO1xuICAgICAgICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgICAgICAgY29uc3QgYnl0ZXMgPSBhd2FpdCBmZXRjaEJ5dGVzKHVybCk7XG4gICAgICAgICAgICBpZiAoIWJ5dGVzIHx8IGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmIChjdHgpIHtcbiAgICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBjdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgICAgICAgICBpZiAoZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGRlY29kZWQuc2V0KGtleSwgYnVmKTtcbiAgICAgICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJhd0J5dGVzLnNldChrZXksIGJ5dGVzKTtcbiAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgfSkoKTtcbiAgICAgICAgICBjb25zdCB0cmFja2VkID0gdGFzay5maW5hbGx5KCgpID0+IHtcbiAgICAgICAgICAgIGlmIChwZW5kaW5nTG9hZHMuZ2V0KGtleSkgPT09IHRyYWNrZWQpIHtcbiAgICAgICAgICAgICAgcGVuZGluZ0xvYWRzLmRlbGV0ZShrZXkpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0pO1xuICAgICAgICAgIHBlbmRpbmdMb2Fkcy5zZXQoa2V5LCB0cmFja2VkKTtcbiAgICAgICAgICByZXR1cm4gdHJhY2tlZDtcbiAgICAgICAgfSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHtsb2FkZWQsIGZhaWxlZH07XG4gICAgfSxcbiAgICBwbGF5QmdtLFxuICAgIHN0b3BCZ20sXG4gICAgcGxheVNmeChrZXlPclVybCwgb3B0cyA9IHt9KSB7XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQpIHJldHVybjtcbiAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcgfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgIGNvbnN0IG1pbkdhcCA9IG9wdHMubWluR2FwTXMgPz8gZGVmYXVsdFNmeE1pbkdhcE1zO1xuICAgICAgY29uc3QgdCA9IG5vdygpO1xuICAgICAgY29uc3QgcHJldiA9IGxhc3RTZnhBdC5nZXQoa2V5T3JVcmwpO1xuICAgICAgaWYgKG1pbkdhcCA+IDAgJiYgcHJldiAhPT0gdW5kZWZpbmVkICYmIHQgLSBwcmV2IDwgbWluR2FwKSByZXR1cm47XG4gICAgICBsYXN0U2Z4QXQuc2V0KGtleU9yVXJsLCB0KTtcblxuICAgICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleU9yVXJsKS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgICBjb25zdCBiYXNlUmF0ZSA9IG9wdHMucmF0ZSA/PyAxO1xuICAgICAgICBjb25zdCBqaXR0ZXIgPSBvcHRzLmppdHRlciA/PyAwO1xuICAgICAgICBpZiAoc291cmNlLnBsYXliYWNrUmF0ZSkge1xuICAgICAgICAgIHNvdXJjZS5wbGF5YmFja1JhdGUudmFsdWUgPVxuICAgICAgICAgICAgaml0dGVyID4gMFxuICAgICAgICAgICAgICA/IE1hdGgubWF4KDAuMjUsIGJhc2VSYXRlICsgKE1hdGgucmFuZG9tKCkgKiAyIC0gMSkgKiBqaXR0ZXIpXG4gICAgICAgICAgICAgIDogYmFzZVJhdGU7XG4gICAgICAgIH1cbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICAgIGdhaW4uY29ubmVjdChzZnhHYWluKTtcbiAgICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICB9KTtcbiAgICB9LFxuICAgIHNldE11dGVkKG5leHQpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gQm9vbGVhbihuZXh0KTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgIH0sXG4gICAgdG9nZ2xlTXV0ZSgpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gIW11dGVkO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgICByZXR1cm4gbXV0ZWQ7XG4gICAgfSxcbiAgICBpc011dGVkOiAoKSA9PiBtdXRlZCxcbiAgICBzZXRCZ21Wb2x1bWUodm9sdW1lKSB7XG4gICAgICBiZ21Wb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIHNldFNmeFZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIHNmeFZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgZGlzcG9zZSgpIHtcbiAgICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICAgIHN0b3BCZ20oKTtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBjb25zdCB0b0Nsb3NlID0gY3R4O1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIG1hc3RlckdhaW4gPSBudWxsO1xuICAgICAgYmdtR2FpbiA9IG51bGw7XG4gICAgICBzZnhHYWluID0gbnVsbDtcbiAgICAgIHZvaWQgdG9DbG9zZT8uY2xvc2U/LigpLmNhdGNoKCgpID0+IHt9KTtcbiAgICB9LFxuICB9O1xufVxuIiwgImltcG9ydCB7IGNyZWF0ZUF1ZGlvLCB0eXBlIEF1ZGlvTWFuYWdlciB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvYXVkaW8nO1xuXG5jb25zdCBTRlhfVFJBQ0tTOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+ID0ge1xuICBiZ206ICdhc3NldHMvYXVkaW8vanVuZ2xlX2JnbS5tcDMnLFxuICB3aG9vc2g6ICdhc3NldHMvYXVkaW8vd2hvb3NoLndhdicsXG4gIHRodWRfbGlnaHQ6ICdhc3NldHMvYXVkaW8vdGh1ZF9saWdodC53YXYnLFxuICB0aHVkX2hlYXZ5OiAnYXNzZXRzL2F1ZGlvL3RodWRfaGVhdnkud2F2JyxcbiAgcm9ja19jcmFjazogJ2Fzc2V0cy9hdWRpby9yb2NrX2NyYWNrLndhdicsXG4gIG1vbmtleV9jaGlycDogJ2Fzc2V0cy9hdWRpby9tb25rZXlfY2hpcnAud2F2JyxcbiAgYmFuYW5hX3BpY2t1cDogJ2Fzc2V0cy9hdWRpby9iYW5hbmFfcGlja3VwLndhdicsXG4gIGNoZWNrcG9pbnQ6ICdhc3NldHMvYXVkaW8vY2hlY2twb2ludC53YXYnLFxuICB2aWN0b3J5OiAnYXNzZXRzL2F1ZGlvL3ZpY3Rvcnkud2F2JyxcbiAgdWlfY2xpY2s6ICdhc3NldHMvYXVkaW8vdWlfY2xpY2sud2F2Jyxcbn07XG5cbmV4cG9ydCBjbGFzcyBHYW1lQXVkaW8ge1xuICBwcml2YXRlIG1hbmFnZXI6IEF1ZGlvTWFuYWdlcjtcbiAgcHJpdmF0ZSBsb2FkZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBsb2FkaW5nUHJvbWlzZTogUHJvbWlzZTx2b2lkPiB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGJnbVN0YXJ0ZWQgPSBmYWxzZTtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICB0aGlzLm1hbmFnZXIgPSBjcmVhdGVBdWRpbyh7XG4gICAgICBiZ21Wb2x1bWU6IDAuMzQsXG4gICAgICBzZnhWb2x1bWU6IDAuNzgsXG4gICAgICBtdXRlU3RvcmFnZUtleTogJ2p1bmdsZV9jbGltYl9tdXRlZCcsXG4gICAgICBkZWZhdWx0U2Z4TWluR2FwTXM6IDUwLFxuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIHVubG9ja0FuZFN0YXJ0QmdtKCk6IHZvaWQge1xuICAgIHRoaXMubWFuYWdlci51bmxvY2soKTtcbiAgICBpZiAoIXRoaXMubG9hZGluZ1Byb21pc2UpIHtcbiAgICAgIHRoaXMubG9hZGluZ1Byb21pc2UgPSB0aGlzLm1hbmFnZXJcbiAgICAgICAgLmxvYWQoU0ZYX1RSQUNLUylcbiAgICAgICAgLnRoZW4oKCkgPT4ge1xuICAgICAgICAgIHRoaXMubG9hZGVkID0gdHJ1ZTtcbiAgICAgICAgICBpZiAoIXRoaXMuYmdtU3RhcnRlZCkge1xuICAgICAgICAgICAgdGhpcy5iZ21TdGFydGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHRoaXMubWFuYWdlci5wbGF5QmdtKCdiZ20nLCB7IGxvb3A6IHRydWUsIHZvbHVtZTogMC4zNCwgZmFkZU1zOiA1MDAgfSk7XG4gICAgICAgICAgfVxuICAgICAgICB9KVxuICAgICAgICAuY2F0Y2goKCkgPT4ge1xuICAgICAgICAgIC8vIEdyYWNlZnVsIGZhbGxiYWNrIGlmIGF1ZGlvIGRlY29kZSBmYWlscyBpbiBoZWFkbGVzcyBicm93c2VyXG4gICAgICAgIH0pO1xuICAgIH0gZWxzZSBpZiAodGhpcy5sb2FkZWQgJiYgIXRoaXMuYmdtU3RhcnRlZCkge1xuICAgICAgdGhpcy5iZ21TdGFydGVkID0gdHJ1ZTtcbiAgICAgIHRoaXMubWFuYWdlci5wbGF5QmdtKCdiZ20nLCB7IGxvb3A6IHRydWUsIHZvbHVtZTogMC4zNCwgZmFkZU1zOiA0MDAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHRvZ2dsZU11dGUoKTogYm9vbGVhbiB7XG4gICAgdGhpcy5tYW5hZ2VyLnVubG9jaygpO1xuICAgIHJldHVybiB0aGlzLm1hbmFnZXIudG9nZ2xlTXV0ZSgpO1xuICB9XG5cbiAgcHVibGljIGlzTXV0ZWQoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMubWFuYWdlci5pc011dGVkKCk7XG4gIH1cblxuICBwcml2YXRlIHBsYXkoa2V5OiBzdHJpbmcsIHZvbHVtZSA9IDAuOCwgaml0dGVyID0gMC4wOCwgbWluR2FwTXMgPSA2MCwgcmF0ZSA9IDEpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMubG9hZGVkKSByZXR1cm47XG4gICAgdGhpcy5tYW5hZ2VyLnBsYXlTZngoa2V5LCB7IHZvbHVtZSwgaml0dGVyLCBtaW5HYXBNcywgcmF0ZSB9KTtcbiAgfVxuXG4gIHB1YmxpYyBwbGF5SnVtcCgpOiB2b2lkIHtcbiAgICB0aGlzLnBsYXkoJ21vbmtleV9jaGlycCcsIDAuNTIsIDAuMTIsIDE2MCwgMS4wMik7XG4gIH1cblxuICBwdWJsaWMgcGxheVdhbGxKdW1wKCk6IHZvaWQge1xuICAgIHRoaXMucGxheSgnd2hvb3NoJywgMC40OCwgMC4xLCAxMDAsIDEuMTgpO1xuICAgIHRoaXMucGxheSgnbW9ua2V5X2NoaXJwJywgMC41NiwgMC4xLCAxNTAsIDEuMTYpO1xuICB9XG5cbiAgcHVibGljIHBsYXlMYW5kKCk6IHZvaWQge1xuICAgIHRoaXMucGxheSgndGh1ZF9saWdodCcsIDAuNSwgMC4xMiwgOTUpO1xuICB9XG5cbiAgcHVibGljIHBsYXlIYXphcmRIaXQoKTogdm9pZCB7XG4gICAgdGhpcy5wbGF5KCd0aHVkX2hlYXZ5JywgMC43MiwgMC4wNiwgMTgwLCAwLjkyKTtcbiAgICB0aGlzLnBsYXkoJ3JvY2tfY3JhY2snLCAwLjU1LCAwLjA4LCAxODAsIDEuMCk7XG4gIH1cblxuICBwdWJsaWMgcGxheUJhbmFuYShpc0J1bmNoID0gZmFsc2UpOiB2b2lkIHtcbiAgICBpZiAoaXNCdW5jaCkge1xuICAgICAgdGhpcy5wbGF5KCdiYW5hbmFfcGlja3VwJywgMC45LCAwLjAzLCA0MCwgMS4xOCk7XG4gICAgICB0aGlzLnBsYXkoJ2NoZWNrcG9pbnQnLCAwLjM1LCAwLjAzLCAxMjAsIDEuMzUpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnBsYXkoJ2JhbmFuYV9waWNrdXAnLCAwLjc4LCAwLjA2LCA0NSwgMS4wKTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgcGxheUNoZWNrcG9pbnQoKTogdm9pZCB7XG4gICAgdGhpcy5wbGF5KCdjaGVja3BvaW50JywgMC44NSwgMC4wMywgMjUwKTtcbiAgfVxuXG4gIHB1YmxpYyBwbGF5VmljdG9yeSgpOiB2b2lkIHtcbiAgICB0aGlzLnBsYXkoJ3ZpY3RvcnknLCAwLjksIDAuMCwgNTAwKTtcbiAgfVxuXG4gIHB1YmxpYyBwbGF5Q2xpY2soKTogdm9pZCB7XG4gICAgdGhpcy5wbGF5KCd1aV9jbGljaycsIDAuNjUsIDAuMDQsIDQwKTtcbiAgfVxufVxuIiwgImltcG9ydCB0eXBlIHsgTGV2ZWxEYXRhLCBMZXZlbE1ldGEgfSBmcm9tICcuL3R5cGVzJztcblxuLyoqXG4gKiA1LUxldmVsIFByb2dyZXNzaW9uIGZvciBKdW5nbGUgQ2xpbWIuXG4gKlxuICogUGh5c2ljcyByZWZlcmVuY2U6XG4gKiAtIE1vbmtleSBtYXgganVtcCBoZWlnaHQ6IH4xODUgcHggKEpVTVBfVkVMID0gLTcxNSwgR1JBVklUWSA9IDEzODApXG4gKiAtIE1vbmtleSBob3Jpem9udGFsIHJlYWNoIGF0IGR5PTEzMCBweDogfjI2NSBweCAoTUFYX1JVTl9TUEVFRCA9IDM0NSlcbiAqIC0gTW9ua2V5IGhvcml6b250YWwgcmVhY2ggYXQgZHk9MTQ1IHB4OiB+MjQ1IHB4XG4gKiAtIE1vbmtleSBoaXRib3g6IHdpZHRoIDM2IHB4LCBoZWlnaHQgNTYgcHhcbiAqIC0gUGxheWFibGUgd29ybGQgaW50ZXJpb3I6IHggPSAzNiAuLiAxMTY0XG4gKlxuICogRXZlcnkgY29uc2VjdXRpdmUganVtcCBhY3Jvc3MgYWxsIDUgbGV2ZWxzIHN0YXlzIHN0cmljdGx5IHdpdGhpblxuICogY29tZm9ydGFibGUgcmVhY2hhYmlsaXR5IChkeSA8PSAxNDggcHgsIHN0YXRpYyBnYXAgPD0gMTY1IHB4LCBvclxuICogYnJpZGdlZCBieSBtb3ZpbmcgdmluZXMvcGxhdGZvcm1zKS5cbiAqL1xuXG5mdW5jdGlvbiBjcmVhdGVMZXZlbDEoKTogTGV2ZWxEYXRhIHtcbiAgLy8gTEVWRUwgMTogSnVuZ2xlIEJlZ2lubmluZyBcdTIwMTMgRWFzeSBwbGF0Zm9ybXMgYW5kIHNpbXBsZSBqdW1wcyAoNTBtLCB5ID0gMCAtPiAtMTYwMClcbiAgcmV0dXJuIHtcbiAgICBpZDogMSxcbiAgICBuYW1lOiAnSnVuZ2xlIEJlZ2lubmluZycsXG4gICAgc3VidGl0bGU6ICdFYXN5IG1vc3N5IHBsYXRmb3JtcyBhbmQgZ2VudGxlIGp1bXBzIHRvIGxlYXJuIHRoZSBjbGltYi4nLFxuICAgIHdvcmxkV2lkdGg6IDEyMDAsXG4gICAgYmFzZVk6IDAsXG4gICAgc3VtbWl0WTogLTE2MDAsXG4gICAgbWF4SGVpZ2h0TWV0ZXJzOiA1MCxcbiAgICBiZ1RpbnQ6IDB4ZmZmZmZmLFxuICAgIHNwYXduOiB7IHg6IDE4MCwgeTogMCB9LFxuICAgIHNocmluZTogeyB4OiA2MDAsIHk6IC0xNjAwIH0sXG4gICAgcGxhdGZvcm1zOiBbXG4gICAgICB7IGlkOiAnbDFfd2wnLCB4OiAtNjAsIHk6IC0yMDAwLCB3OiA5NiwgaDogMjE1MCwgaXNXYWxsOiB0cnVlIH0sXG4gICAgICB7IGlkOiAnbDFfd3InLCB4OiAxMTY0LCB5OiAtMjAwMCwgdzogOTYsIGg6IDIxNTAsIGlzV2FsbDogdHJ1ZSB9LFxuICAgICAgeyBpZDogJ2wxX2Zsb29yJywgeDogMzYsIHk6IDAsIHc6IDExMjgsIGg6IDEyMCB9LFxuXG4gICAgICAvLyBTd2VlcCAxIChMZWZ0IC0+IFJpZ2h0LCBlYXN5IDEyMHB4IHJpc2UsIDYwcHggZ2FwcylcbiAgICAgIHsgaWQ6ICdsMV9wMScsIHg6IDM0MCwgeTogLTEyMCwgdzogMjU1LCBoOiA1MiB9LFxuICAgICAgeyBpZDogJ2wxX3AyJywgeDogNjU1LCB5OiAtMjQwLCB3OiAyNTAsIGg6IDUyIH0sXG4gICAgICB7IGlkOiAnbDFfcDMnLCB4OiA5MjUsIHk6IC0zNjUsIHc6IDIzMCwgaDogNTQgfSxcblxuICAgICAgLy8gU3dlZXAgMiAoUmlnaHQgLT4gTGVmdClcbiAgICAgIHsgaWQ6ICdsMV9wNCcsIHg6IDYzNSwgeTogLTQ5MCwgdzogMjQ1LCBoOiA1MiB9LFxuICAgICAgeyBpZDogJ2wxX3A1JywgeDogMzQ1LCB5OiAtNjE1LCB3OiAyNDUsIGg6IDUyIH0sXG5cbiAgICAgIC8vIENoZWNrcG9pbnQgMSB0ZXJyYWNlICgyNW0pXG4gICAgICB7IGlkOiAnbDFfY3AxJywgeDogNTAsIHk6IC03NDAsIHc6IDI2NSwgaDogNjAgfSxcblxuICAgICAgLy8gU3dlZXAgMyAoTGVmdCAtPiBSaWdodClcbiAgICAgIHsgaWQ6ICdsMV9wNicsIHg6IDM2NSwgeTogLTg2NSwgdzogMjQwLCBoOiA1MiB9LFxuICAgICAgeyBpZDogJ2wxX3A3JywgeDogNjYwLCB5OiAtOTkwLCB3OiAyNDAsIGg6IDUyIH0sXG4gICAgICB7IGlkOiAnbDFfcDgnLCB4OiA5MjUsIHk6IC0xMTE1LCB3OiAyMzAsIGg6IDU0IH0sXG5cbiAgICAgIC8vIFN3ZWVwIDQgKFJpZ2h0IC0+IExlZnQpXG4gICAgICB7IGlkOiAnbDFfcDknLCB4OiA2MzUsIHk6IC0xMjQwLCB3OiAyNDAsIGg6IDUyIH0sXG4gICAgICB7IGlkOiAnbDFfcDEwJywgeDogMzQ1LCB5OiAtMTM2NSwgdzogMjQwLCBoOiA1MiB9LFxuICAgICAgeyBpZDogJ2wxX3AxMScsIHg6IDYwLCB5OiAtMTQ4NSwgdzogMjQ1LCBoOiA1NCB9LFxuXG4gICAgICAvLyBMZXZlbCAxIFN1bW1pdCBTaHJpbmUgVGVycmFjZVxuICAgICAgeyBpZDogJ2wxX3N1bW1pdCcsIHg6IDM1MCwgeTogLTE2MDAsIHc6IDUwMCwgaDogNjQgfSxcbiAgICBdLFxuICAgIGhhemFyZHM6IFtdLFxuICAgIGNoZWNrcG9pbnRzOiBbXG4gICAgICB7IGlkOiAnbDFfY2hrMScsIHg6IDE1NSwgeTogLTc0MCwgbGFiZWw6ICdNb3NzeSBDbGVhcmluZycsIGhlaWdodE1ldGVyczogMjMgfSxcbiAgICBdLFxuICAgIC8vIDE0IHNpbmdsZXMgKyAyIGJ1bmNoZXMgPSAyMCBiYW5hbmFzXG4gICAgYmFuYW5hczogW1xuICAgICAgeyBpZDogJ2wxX2IxJywgeDogMzAwLCB5OiAtNzUsIHZhbHVlOiAxIH0sXG4gICAgICB7IGlkOiAnbDFfYjInLCB4OiA0NjUsIHk6IC0xODAsIHZhbHVlOiAxIH0sXG4gICAgICB7IGlkOiAnbDFfYjMnLCB4OiA2MjUsIHk6IC0yNzUsIHZhbHVlOiAxIH0sXG4gICAgICB7IGlkOiAnbDFfYjQnLCB4OiA3ODAsIHk6IC0zMDAsIHZhbHVlOiAxIH0sXG4gICAgICB7IGlkOiAnbDFfYjUnLCB4OiAxMDQ1LCB5OiAtNDMwLCB2YWx1ZTogMywgaXNCdW5jaDogdHJ1ZSB9LFxuICAgICAgeyBpZDogJ2wxX2I2JywgeDogNzU1LCB5OiAtNTUwLCB2YWx1ZTogMSB9LFxuICAgICAgeyBpZDogJ2wxX2I3JywgeDogNDY1LCB5OiAtNjc1LCB2YWx1ZTogMSB9LFxuICAgICAgeyBpZDogJ2wxX2I4JywgeDogMjUwLCB5OiAtODAwLCB2YWx1ZTogMSB9LFxuICAgICAgeyBpZDogJ2wxX2I5JywgeDogNDg1LCB5OiAtOTI1LCB2YWx1ZTogMSB9LFxuICAgICAgeyBpZDogJ2wxX2IxMCcsIHg6IDc4MCwgeTogLTEwNTAsIHZhbHVlOiAxIH0sXG4gICAgICB7IGlkOiAnbDFfYjExJywgeDogMTA0NSwgeTogLTExODAsIHZhbHVlOiAzLCBpc0J1bmNoOiB0cnVlIH0sXG4gICAgICB7IGlkOiAnbDFfYjEyJywgeDogNzU1LCB5OiAtMTMwMCwgdmFsdWU6IDEgfSxcbiAgICAgIHsgaWQ6ICdsMV9iMTMnLCB4OiA0NjUsIHk6IC0xNDI1LCB2YWx1ZTogMSB9LFxuICAgICAgeyBpZDogJ2wxX2IxNCcsIHg6IDE4MCwgeTogLTE1NDUsIHZhbHVlOiAxIH0sXG4gICAgICB7IGlkOiAnbDFfYjE1JywgeDogNDU1LCB5OiAtMTY2MCwgdmFsdWU6IDEgfSxcbiAgICAgIHsgaWQ6ICdsMV9iMTYnLCB4OiA3NDUsIHk6IC0xNjYwLCB2YWx1ZTogMSB9LFxuICAgIF0sXG4gIH07XG59XG5cbmZ1bmN0aW9uIGNyZWF0ZUxldmVsMigpOiBMZXZlbERhdGEge1xuICAvLyBMRVZFTCAyOiBWaW5lIEFkdmVudHVyZSBcdTIwMTMgSGlnaGVyIHBsYXRmb3JtcywgbW92aW5nIHZpbmVzLCBzbGlnaHRseSBoYXJkZXIganVtcHMgKDcwbSwgeSA9IDAgLT4gLTIyNDApXG4gIHJldHVybiB7XG4gICAgaWQ6IDIsXG4gICAgbmFtZTogJ1ZpbmUgQWR2ZW50dXJlJyxcbiAgICBzdWJ0aXRsZTogJ1JpZGUgc3dheWluZyBqdW5nbGUgdmluZXMgYWNyb3NzIGhpZ2hlciBjYW5vcHkgdGVycmFjZXMuJyxcbiAgICB3b3JsZFdpZHRoOiAxMjAwLFxuICAgIGJhc2VZOiAwLFxuICAgIHN1bW1pdFk6IC0yMjQwLFxuICAgIG1heEhlaWdodE1ldGVyczogNzAsXG4gICAgYmdUaW50OiAweGU2ZmZlOCxcbiAgICBzcGF3bjogeyB4OiAxNjUsIHk6IDAgfSxcbiAgICBzaHJpbmU6IHsgeDogNjAwLCB5OiAtMjI0MCB9LFxuICAgIHBsYXRmb3JtczogW1xuICAgICAgeyBpZDogJ2wyX3dsJywgeDogLTYwLCB5OiAtMjY1MCwgdzogOTYsIGg6IDI4MDAsIGlzV2FsbDogdHJ1ZSB9LFxuICAgICAgeyBpZDogJ2wyX3dyJywgeDogMTE2NCwgeTogLTI2NTAsIHc6IDk2LCBoOiAyODAwLCBpc1dhbGw6IHRydWUgfSxcbiAgICAgIHsgaWQ6ICdsMl9mbG9vcicsIHg6IDM2LCB5OiAwLCB3OiAxMTI4LCBoOiAxMjAgfSxcblxuICAgICAgLy8gWm9uZSAxOiBDYW5vcHkgU3RhcnQgKyBGaXJzdCBNb3ZpbmcgVmluZSAoTGVmdCAtPiBSaWdodClcbiAgICAgIHsgaWQ6ICdsMl9wMScsIHg6IDMyMCwgeTogLTEzMCwgdzogMjAwLCBoOiA1MCB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2wyX3YxJyxcbiAgICAgICAgeDogNjQwLFxuICAgICAgICB5OiAtMjYwLFxuICAgICAgICB3OiAxNzAsXG4gICAgICAgIGg6IDM0LFxuICAgICAgICBzdHlsZTogJ3ZpbmUnLFxuICAgICAgICBtb3ZlOiB7IGF4aXM6ICd4JywgcmFuZ2U6IDk1LCBzcGVlZDogMS41NSwgcGhhc2U6IDAgfSxcbiAgICAgICAgdmluZUFuY2hvclk6IC01NDAsXG4gICAgICB9LFxuICAgICAgeyBpZDogJ2wyX3AyJywgeDogOTQwLCB5OiAtMzkwLCB3OiAyMTUsIGg6IDU0IH0sXG5cbiAgICAgIC8vIFpvbmUgMSBTd2VlcCBCYWNrIChSaWdodCAtPiBMZWZ0KSB3aXRoIHZlcnRpY2FsIGxpZnRpbmcgdmluZVxuICAgICAge1xuICAgICAgICBpZDogJ2wyX3YyJyxcbiAgICAgICAgeDogNjQwLFxuICAgICAgICB5OiAtNTM1LFxuICAgICAgICB3OiAxNjUsXG4gICAgICAgIGg6IDM0LFxuICAgICAgICBzdHlsZTogJ3ZpbmUnLFxuICAgICAgICBtb3ZlOiB7IGF4aXM6ICd5JywgcmFuZ2U6IDYwLCBzcGVlZDogMS42NSwgcGhhc2U6IDAuNSB9LFxuICAgICAgICB2aW5lQW5jaG9yWTogLTgzMCxcbiAgICAgIH0sXG4gICAgICB7IGlkOiAnbDJfcDMnLCB4OiAzNTAsIHk6IC02NDAsIHc6IDIwMCwgaDogNTAgfSxcblxuICAgICAgLy8gQ2hlY2twb2ludCAxICgyNG0pXG4gICAgICB7IGlkOiAnbDJfY3AxJywgeDogNTAsIHk6IC03NzAsIHc6IDIzNSwgaDogNTggfSxcblxuICAgICAgLy8gWm9uZSAyOiBUd2luIFN3YXlpbmcgVmluZXMgKExlZnQgLT4gUmlnaHQpXG4gICAgICB7XG4gICAgICAgIGlkOiAnbDJfdjMnLFxuICAgICAgICB4OiAzOTAsXG4gICAgICAgIHk6IC05MDAsXG4gICAgICAgIHc6IDE2NSxcbiAgICAgICAgaDogMzQsXG4gICAgICAgIHN0eWxlOiAndmluZScsXG4gICAgICAgIG1vdmU6IHsgYXhpczogJ3gnLCByYW5nZTogODUsIHNwZWVkOiAxLjc1LCBwaGFzZTogMC4yIH0sXG4gICAgICAgIHZpbmVBbmNob3JZOiAtMTE5MCxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnbDJfdjQnLFxuICAgICAgICB4OiA2ODUsXG4gICAgICAgIHk6IC0xMDM1LFxuICAgICAgICB3OiAxNjUsXG4gICAgICAgIGg6IDM0LFxuICAgICAgICBzdHlsZTogJ3ZpbmUnLFxuICAgICAgICBtb3ZlOiB7IGF4aXM6ICd4JywgcmFuZ2U6IDg1LCBzcGVlZDogMS43NSwgcGhhc2U6IDMuMTQgfSxcbiAgICAgICAgdmluZUFuY2hvclk6IC0xMzMwLFxuICAgICAgfSxcbiAgICAgIHsgaWQ6ICdsMl9wNCcsIHg6IDk0NSwgeTogLTExNjUsIHc6IDIxMCwgaDogNTQgfSxcblxuICAgICAgLy8gWm9uZSAyIFJldHVybiAoUmlnaHQgLT4gTGVmdClcbiAgICAgIHsgaWQ6ICdsMl9wNScsIHg6IDY1NSwgeTogLTEyOTUsIHc6IDE5MCwgaDogNTAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdsMl92NScsXG4gICAgICAgIHg6IDM3NSxcbiAgICAgICAgeTogLTE0MzAsXG4gICAgICAgIHc6IDE2MCxcbiAgICAgICAgaDogMzQsXG4gICAgICAgIHN0eWxlOiAndmluZScsXG4gICAgICAgIG1vdmU6IHsgYXhpczogJ3knLCByYW5nZTogNjUsIHNwZWVkOiAxLjgsIHBoYXNlOiAxLjIgfSxcbiAgICAgICAgdmluZUFuY2hvclk6IC0xNzIwLFxuICAgICAgfSxcblxuICAgICAgLy8gQ2hlY2twb2ludCAyICg0OG0pXG4gICAgICB7IGlkOiAnbDJfY3AyJywgeDogNTAsIHk6IC0xNTQwLCB3OiAyMzUsIGg6IDU4IH0sXG5cbiAgICAgIC8vIFpvbmUgMzogSGlnaCBWaW5lIEdhdW50bGV0IC0+IFN1bW1pdFxuICAgICAgeyBpZDogJ2wyX3A2JywgeDogMzUwLCB5OiAtMTY3MCwgdzogMTkwLCBoOiA1MCB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2wyX3Y2JyxcbiAgICAgICAgeDogNjU1LFxuICAgICAgICB5OiAtMTgwMCxcbiAgICAgICAgdzogMTYwLFxuICAgICAgICBoOiAzNCxcbiAgICAgICAgc3R5bGU6ICd2aW5lJyxcbiAgICAgICAgbW92ZTogeyBheGlzOiAneCcsIHJhbmdlOiAxMDUsIHNwZWVkOiAxLjksIHBoYXNlOiAwIH0sXG4gICAgICAgIHZpbmVBbmNob3JZOiAtMjA4MCxcbiAgICAgIH0sXG4gICAgICB7IGlkOiAnbDJfcDcnLCB4OiA5NDUsIHk6IC0xOTMwLCB3OiAyMTAsIGg6IDU0IH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnbDJfdjcnLFxuICAgICAgICB4OiA2NzUsXG4gICAgICAgIHk6IC0yMDY1LFxuICAgICAgICB3OiAxNjAsXG4gICAgICAgIGg6IDM0LFxuICAgICAgICBzdHlsZTogJ3ZpbmUnLFxuICAgICAgICBtb3ZlOiB7IGF4aXM6ICd4JywgcmFuZ2U6IDk1LCBzcGVlZDogMS44NSwgcGhhc2U6IDEuNiB9LFxuICAgICAgICB2aW5lQW5jaG9yWTogLTIzMjAsXG4gICAgICB9LFxuICAgICAgeyBpZDogJ2wyX3A4JywgeDogMzQ1LCB5OiAtMjEyNSwgdzogMTg1LCBoOiA1MCB9LFxuXG4gICAgICAvLyBMZXZlbCAyIFN1bW1pdCBUZXJyYWNlXG4gICAgICB7IGlkOiAnbDJfc3VtbWl0JywgeDogNDYwLCB5OiAtMjI0MCwgdzogNDMwLCBoOiA2NCB9LFxuICAgIF0sXG4gICAgaGF6YXJkczogW10sXG4gICAgY2hlY2twb2ludHM6IFtcbiAgICAgIHsgaWQ6ICdsMl9jaGsxJywgeDogMTQ1LCB5OiAtNzcwLCBsYWJlbDogJ1ZpbmUgQ2Fub3B5JywgaGVpZ2h0TWV0ZXJzOiAyNCB9LFxuICAgICAgeyBpZDogJ2wyX2NoazInLCB4OiAxNDUsIHk6IC0xNTQwLCBsYWJlbDogJ0hhbmdpbmcgR2FyZGVucycsIGhlaWdodE1ldGVyczogNDggfSxcbiAgICBdLFxuICAgIC8vIDE2IHNpbmdsZXMgKyA0IGJ1bmNoZXMgPSAyOCBiYW5hbmFzXG4gICAgYmFuYW5hczogW1xuICAgICAgeyBpZDogJ2wyX2IxJywgeDogNDIwLCB5OiAtMTkwLCB2YWx1ZTogMSB9LFxuICAgICAgeyBpZDogJ2wyX2IyJywgeDogNjQwLCB5OiAtMzIwLCB2YWx1ZTogMSB9LFxuICAgICAgeyBpZDogJ2wyX2IzJywgeDogNzg1LCB5OiAtMzIwLCB2YWx1ZTogMSB9LFxuICAgICAgeyBpZDogJ2wyX2I0JywgeDogMTA1MCwgeTogLTQ1NSwgdmFsdWU6IDMsIGlzQnVuY2g6IHRydWUgfSxcbiAgICAgIHsgaWQ6ICdsMl9iNScsIHg6IDcyMCwgeTogLTYxMCwgdmFsdWU6IDEgfSxcbiAgICAgIHsgaWQ6ICdsMl9iNicsIHg6IDQ1MCwgeTogLTcwMCwgdmFsdWU6IDEgfSxcbiAgICAgIHsgaWQ6ICdsMl9iNycsIHg6IDI0MCwgeTogLTgzMCwgdmFsdWU6IDEgfSxcblxuICAgICAgeyBpZDogJ2wyX2I4JywgeDogNDcwLCB5OiAtOTYwLCB2YWx1ZTogMSB9LFxuICAgICAgeyBpZDogJ2wyX2I5JywgeDogNzY1LCB5OiAtMTA5NSwgdmFsdWU6IDEgfSxcbiAgICAgIHsgaWQ6ICdsMl9iMTAnLCB4OiAxMDUwLCB5OiAtMTIzMCwgdmFsdWU6IDMsIGlzQnVuY2g6IHRydWUgfSxcbiAgICAgIHsgaWQ6ICdsMl9iMTEnLCB4OiA3NTAsIHk6IC0xMzU1LCB2YWx1ZTogMSB9LFxuICAgICAgeyBpZDogJ2wyX2IxMicsIHg6IDQ1NSwgeTogLTE1MTAsIHZhbHVlOiAxIH0sXG4gICAgICB7IGlkOiAnbDJfYjEzJywgeDogMjM1LCB5OiAtMTYwMCwgdmFsdWU6IDEgfSxcblxuICAgICAgeyBpZDogJ2wyX2IxNCcsIHg6IDQ0NSwgeTogLTE3MzAsIHZhbHVlOiAxIH0sXG4gICAgICB7IGlkOiAnbDJfYjE1JywgeDogNzM1LCB5OiAtMTg2NSwgdmFsdWU6IDMsIGlzQnVuY2g6IHRydWUgfSxcbiAgICAgIHsgaWQ6ICdsMl9iMTYnLCB4OiAxMDUwLCB5OiAtMTk5MCwgdmFsdWU6IDEgfSxcbiAgICAgIHsgaWQ6ICdsMl9iMTcnLCB4OiA3NTUsIHk6IC0yMTI1LCB2YWx1ZTogMSB9LFxuICAgICAgeyBpZDogJ2wyX2IxOCcsIHg6IDQzNSwgeTogLTIxODUsIHZhbHVlOiAxIH0sXG4gICAgICB7IGlkOiAnbDJfYjE5JywgeDogNTI1LCB5OiAtMjMwMCwgdmFsdWU6IDEgfSxcbiAgICAgIHsgaWQ6ICdsMl9iMjAnLCB4OiA3NjUsIHk6IC0yMzA1LCB2YWx1ZTogMywgaXNCdW5jaDogdHJ1ZSB9LFxuICAgIF0sXG4gIH07XG59XG5cbmZ1bmN0aW9uIGNyZWF0ZUxldmVsMygpOiBMZXZlbERhdGEge1xuICAvLyBMRVZFTCAzOiBBbmNpZW50IFJ1aW5zIFx1MjAxMyBOYXJyb3cgcGlsbGFycywgYmlnZ2VyIGdhcHMsIGFuZCBoaWRkZW4gYmFuYW5hcyAoODVtLCB5ID0gMCAtPiAtMjcyMClcbiAgcmV0dXJuIHtcbiAgICBpZDogMyxcbiAgICBuYW1lOiAnQW5jaWVudCBSdWlucycsXG4gICAgc3VidGl0bGU6ICdMZWFwIGFjcm9zcyBuYXJyb3cgc3RvbmUgcGlsbGFycyBhbmQgdW5jb3ZlciBoaWRkZW4gYmFuYW5hIGFsY292ZXMuJyxcbiAgICB3b3JsZFdpZHRoOiAxMjAwLFxuICAgIGJhc2VZOiAwLFxuICAgIHN1bW1pdFk6IC0yNzIwLFxuICAgIG1heEhlaWdodE1ldGVyczogODUsXG4gICAgYmdUaW50OiAweGZmZWNjZixcbiAgICBzcGF3bjogeyB4OiAxNDUsIHk6IDAgfSxcbiAgICBzaHJpbmU6IHsgeDogNjAwLCB5OiAtMjcyMCB9LFxuICAgIHBsYXRmb3JtczogW1xuICAgICAgeyBpZDogJ2wzX3dsJywgeDogLTYwLCB5OiAtMzE1MCwgdzogOTYsIGg6IDMzMDAsIGlzV2FsbDogdHJ1ZSB9LFxuICAgICAgeyBpZDogJ2wzX3dyJywgeDogMTE2NCwgeTogLTMxNTAsIHc6IDk2LCBoOiAzMzAwLCBpc1dhbGw6IHRydWUgfSxcbiAgICAgIHsgaWQ6ICdsM19mbG9vcicsIHg6IDM2LCB5OiAwLCB3OiAxMTI4LCBoOiAxMjAgfSxcblxuICAgICAgLy8gWm9uZSAxOiBOYXJyb3cgUnVpbiBQaWxsYXJzIChiaWdnZXIgZ2FwcyAxMTUuLjE0NXB4LCBuYXJyb3cgMTI1Li4xNDVweCB0b3BzKVxuICAgICAgeyBpZDogJ2wzX3AxJywgeDogMjgwLCB5OiAtMTM1LCB3OiAxNDUsIGg6IDEzNSwgc3R5bGU6ICdwaWxsYXInIH0sXG4gICAgICB7IGlkOiAnbDNfcDInLCB4OiA1NTAsIHk6IC0yNzAsIHc6IDEzNSwgaDogMjcwLCBzdHlsZTogJ3BpbGxhcicgfSxcbiAgICAgIHsgaWQ6ICdsM19wMycsIHg6IDgxMCwgeTogLTQwNSwgdzogMTM1LCBoOiAxNTAsIHN0eWxlOiAncGlsbGFyJyB9LFxuICAgICAgeyBpZDogJ2wzX3A0JywgeDogMTAyMCwgeTogLTU0MCwgdzogMTQwLCBoOiA1NiB9LFxuXG4gICAgICAvLyBIaWRkZW4gQWxjb3ZlIDEgKHR1Y2tlZCBoaWdoIHJpZ2h0IGFnYWluc3Qgd2FsbF9yaWdodCwgd2FsbC1qdW1wYWJsZSEpXG4gICAgICB7IGlkOiAnbDNfc2VjMScsIHg6IDEwNDAsIHk6IC03OTAsIHc6IDEyMCwgaDogNDIgfSxcblxuICAgICAgLy8gU3dlZXAgQmFjayAoUmlnaHQgLT4gTGVmdClcbiAgICAgIHsgaWQ6ICdsM19wNScsIHg6IDc2MCwgeTogLTY3NSwgdzogMTM1LCBoOiA1Miwgc3R5bGU6ICdwaWxsYXInIH0sXG4gICAgICB7IGlkOiAnbDNfcDYnLCB4OiA0ODUsIHk6IC04MTAsIHc6IDEzMCwgaDogNTIsIHN0eWxlOiAncGlsbGFyJyB9LFxuXG4gICAgICAvLyBDaGVja3BvaW50IDEgKDI5bSlcbiAgICAgIHsgaWQ6ICdsM19jcDEnLCB4OiA1MCwgeTogLTkzNSwgdzogMjIwLCBoOiA1OCB9LFxuICAgICAgLy8gU3RlcHBpbmcgc3RvbmUgdG8gQ1AxXG4gICAgICB7IGlkOiAnbDNfcDZiJywgeDogMzE1LCB5OiAtOTM1LCB3OiAxMDUsIGg6IDQ4LCBzdHlsZTogJ3BpbGxhcicgfSxcblxuICAgICAgLy8gWm9uZSAyOiBCcm9rZW4gQXF1ZWR1Y3QgUGlsbGFycyAoTGVmdCAtPiBSaWdodClcbiAgICAgIHsgaWQ6ICdsM19wNycsIHg6IDM5MCwgeTogLTEwNzUsIHc6IDEzMCwgaDogNTIsIHN0eWxlOiAncGlsbGFyJyB9LFxuICAgICAgeyBpZDogJ2wzX3A4JywgeDogNjQ1LCB5OiAtMTIxNSwgdzogMTI1LCBoOiA1Miwgc3R5bGU6ICdwaWxsYXInIH0sXG4gICAgICB7IGlkOiAnbDNfcDknLCB4OiA5MDUsIHk6IC0xMzUwLCB3OiAxMzAsIGg6IDUyLCBzdHlsZTogJ3BpbGxhcicgfSxcbiAgICAgIC8vIFdhbGwtanVtcCBjb2x1bW4gb24gcmlnaHQgc2lkZVxuICAgICAgeyBpZDogJ2wzX3AxMCcsIHg6IDEwMTUsIHk6IC0xNDkwLCB3OiAxNDUsIGg6IDU2IH0sXG5cbiAgICAgIC8vIFN3ZWVwIEJhY2sgKFJpZ2h0IC0+IExlZnQpXG4gICAgICB7IGlkOiAnbDNfcDExJywgeDogNzQ1LCB5OiAtMTYyNSwgdzogMTI1LCBoOiA1Miwgc3R5bGU6ICdwaWxsYXInIH0sXG4gICAgICB7IGlkOiAnbDNfcDEyJywgeDogNDc1LCB5OiAtMTc2MCwgdzogMTI1LCBoOiA1Miwgc3R5bGU6ICdwaWxsYXInIH0sXG4gICAgICAvLyBIaWRkZW4gQWxjb3ZlIDIgKHR1Y2tlZCBmYXIgbGVmdCBhYm92ZSBDUDIpXG4gICAgICB7IGlkOiAnbDNfc2VjMicsIHg6IDQyLCB5OiAtMjExNSwgdzogMTI1LCBoOiA0MiB9LFxuXG4gICAgICAvLyBDaGVja3BvaW50IDIgKDU5bSlcbiAgICAgIHsgaWQ6ICdsM19jcDInLCB4OiA1MCwgeTogLTE4OTAsIHc6IDIyNSwgaDogNTggfSxcbiAgICAgIHsgaWQ6ICdsM19wMTJiJywgeDogMzEwLCB5OiAtMTg5MCwgdzogMTA1LCBoOiA0OCwgc3R5bGU6ICdwaWxsYXInIH0sXG5cbiAgICAgIC8vIFpvbmUgMzogUnVpbmVkIFNwaXJlIFN0ZXBzIC0+IFN1bW1pdFxuICAgICAgeyBpZDogJ2wzX3AxMycsIHg6IDM5NSwgeTogLTIwMzAsIHc6IDEyNSwgaDogNTIsIHN0eWxlOiAncGlsbGFyJyB9LFxuICAgICAgeyBpZDogJ2wzX3AxNCcsIHg6IDY1MCwgeTogLTIxNzAsIHc6IDEyNSwgaDogNTIsIHN0eWxlOiAncGlsbGFyJyB9LFxuICAgICAgeyBpZDogJ2wzX3AxNScsIHg6IDkxMCwgeTogLTIzMDUsIHc6IDEzNSwgaDogNTIsIHN0eWxlOiAncGlsbGFyJyB9LFxuICAgICAgeyBpZDogJ2wzX3AxNicsIHg6IDY1NSwgeTogLTI0NDUsIHc6IDEzMCwgaDogNTIsIHN0eWxlOiAncGlsbGFyJyB9LFxuICAgICAgeyBpZDogJ2wzX3AxNycsIHg6IDM4MCwgeTogLTI1ODUsIHc6IDEzNSwgaDogNTIsIHN0eWxlOiAncGlsbGFyJyB9LFxuICAgICAgLy8gSGlkZGVuIEFsY292ZSAzIChmYXIgcmlnaHQgbmVhciB0b3ApXG4gICAgICB7IGlkOiAnbDNfc2VjMycsIHg6IDEwMzAsIHk6IC0yNTY1LCB3OiAxMjgsIGg6IDQyIH0sXG5cbiAgICAgIC8vIExldmVsIDMgU3VtbWl0IFRlcnJhY2VcbiAgICAgIHsgaWQ6ICdsM19zdW1taXQnLCB4OiA0MzAsIHk6IC0yNzIwLCB3OiA0MTAsIGg6IDY0IH0sXG4gICAgXSxcbiAgICBoYXphcmRzOiBbXSxcbiAgICBjaGVja3BvaW50czogW1xuICAgICAgeyBpZDogJ2wzX2NoazEnLCB4OiAxNDUsIHk6IC05MzUsIGxhYmVsOiAnUGlsbGFyIENvdXJ0eWFyZCcsIGhlaWdodE1ldGVyczogMjkgfSxcbiAgICAgIHsgaWQ6ICdsM19jaGsyJywgeDogMTQ1LCB5OiAtMTg5MCwgbGFiZWw6ICdTdW5rZW4gVmF1bHRzJywgaGVpZ2h0TWV0ZXJzOiA1OSB9LFxuICAgIF0sXG4gICAgLy8gMTggc2luZ2xlcyArIDYgYnVuY2hlcyAoMyBoaWRkZW4hKSA9IDM2IGJhbmFuYXNcbiAgICBiYW5hbmFzOiBbXG4gICAgICB7IGlkOiAnbDNfYjEnLCB4OiAzNTIsIHk6IC0xOTUsIHZhbHVlOiAxIH0sXG4gICAgICB7IGlkOiAnbDNfYjInLCB4OiA2MTgsIHk6IC0zMzAsIHZhbHVlOiAxIH0sXG4gICAgICB7IGlkOiAnbDNfYjMnLCB4OiA4NzgsIHk6IC00NjUsIHZhbHVlOiAxIH0sXG4gICAgICB7IGlkOiAnbDNfYjQnLCB4OiAxMDkwLCB5OiAtNjAwLCB2YWx1ZTogMSB9LFxuICAgICAgLy8gSGlkZGVuIEJhbmFuYSBCdW5jaCAxIVxuICAgICAgeyBpZDogJ2wzX2gxJywgeDogMTEwMCwgeTogLTg1NSwgdmFsdWU6IDMsIGlzQnVuY2g6IHRydWUsIGlzSGlkZGVuOiB0cnVlIH0sXG5cbiAgICAgIHsgaWQ6ICdsM19iNScsIHg6IDgyOCwgeTogLTczNSwgdmFsdWU6IDEgfSxcbiAgICAgIHsgaWQ6ICdsM19iNicsIHg6IDU1MCwgeTogLTg3MCwgdmFsdWU6IDEgfSxcbiAgICAgIHsgaWQ6ICdsM19iNycsIHg6IDM2OCwgeTogLTk5NSwgdmFsdWU6IDEgfSxcbiAgICAgIHsgaWQ6ICdsM19iOCcsIHg6IDQ1NSwgeTogLTExMzUsIHZhbHVlOiAxIH0sXG4gICAgICB7IGlkOiAnbDNfYjknLCB4OiA3MDgsIHk6IC0xMjc1LCB2YWx1ZTogMSB9LFxuICAgICAgeyBpZDogJ2wzX2IxMCcsIHg6IDk3MCwgeTogLTE0MTAsIHZhbHVlOiAzLCBpc0J1bmNoOiB0cnVlIH0sXG4gICAgICB7IGlkOiAnbDNfYjExJywgeDogMTA4NSwgeTogLTE1NTAsIHZhbHVlOiAxIH0sXG4gICAgICB7IGlkOiAnbDNfYjEyJywgeDogODA4LCB5OiAtMTY4NSwgdmFsdWU6IDEgfSxcbiAgICAgIHsgaWQ6ICdsM19iMTMnLCB4OiA1MzgsIHk6IC0xODIwLCB2YWx1ZTogMSB9LFxuICAgICAgeyBpZDogJ2wzX2IxNCcsIHg6IDM2MiwgeTogLTE5NTAsIHZhbHVlOiAxIH0sXG5cbiAgICAgIC8vIEhpZGRlbiBCYW5hbmEgQnVuY2ggMiFcbiAgICAgIHsgaWQ6ICdsM19oMicsIHg6IDEwMiwgeTogLTIxODAsIHZhbHVlOiAzLCBpc0J1bmNoOiB0cnVlLCBpc0hpZGRlbjogdHJ1ZSB9LFxuXG4gICAgICB7IGlkOiAnbDNfYjE1JywgeDogNDU4LCB5OiAtMjA5MCwgdmFsdWU6IDEgfSxcbiAgICAgIHsgaWQ6ICdsM19iMTYnLCB4OiA3MTIsIHk6IC0yMjMwLCB2YWx1ZTogMywgaXNCdW5jaDogdHJ1ZSB9LFxuICAgICAgeyBpZDogJ2wzX2IxNycsIHg6IDk3NSwgeTogLTIzNjUsIHZhbHVlOiAxIH0sXG4gICAgICB7IGlkOiAnbDNfYjE4JywgeDogNzIwLCB5OiAtMjUwNSwgdmFsdWU6IDEgfSxcbiAgICAgIC8vIEhpZGRlbiBCYW5hbmEgQnVuY2ggMyFcbiAgICAgIHsgaWQ6ICdsM19oMycsIHg6IDEwOTQsIHk6IC0yNjMwLCB2YWx1ZTogMywgaXNCdW5jaDogdHJ1ZSwgaXNIaWRkZW46IHRydWUgfSxcblxuICAgICAgeyBpZDogJ2wzX2IxOScsIHg6IDQ0OCwgeTogLTI2NDUsIHZhbHVlOiAxIH0sXG4gICAgICB7IGlkOiAnbDNfYjIwJywgeDogNTE1LCB5OiAtMjc4MCwgdmFsdWU6IDEgfSxcbiAgICAgIHsgaWQ6ICdsM19iMjEnLCB4OiA3MjUsIHk6IC0yNzg1LCB2YWx1ZTogMywgaXNCdW5jaDogdHJ1ZSB9LFxuICAgIF0sXG4gIH07XG59XG5cbmZ1bmN0aW9uIGNyZWF0ZUxldmVsNCgpOiBMZXZlbERhdGEge1xuICAvLyBMRVZFTCA0OiBTa3kgQ2xpbWJlciBcdTIwMTMgVmVyeSBoaWdoIHBsYXRmb3JtcywgbW92aW5nIG9ic3RhY2xlcywgY2hhbGxlbmdpbmcganVtcHMgKDEwMG0sIHkgPSAwIC0+IC0zMjAwKVxuICByZXR1cm4ge1xuICAgIGlkOiA0LFxuICAgIG5hbWU6ICdTa3kgQ2xpbWJlcicsXG4gICAgc3VidGl0bGU6ICdTY2FsZSBkaXp6eWluZyBza3kgbGVkZ2VzIHdoaWxlIGRvZGdpbmcgcGF0cm9sbGluZyBzdG9uZSB0cmFwcy4nLFxuICAgIHdvcmxkV2lkdGg6IDEyMDAsXG4gICAgYmFzZVk6IDAsXG4gICAgc3VtbWl0WTogLTMyMDAsXG4gICAgbWF4SGVpZ2h0TWV0ZXJzOiAxMDAsXG4gICAgYmdUaW50OiAweGRjZjRmZixcbiAgICBzcGF3bjogeyB4OiAxNTAsIHk6IDAgfSxcbiAgICBzaHJpbmU6IHsgeDogNjAwLCB5OiAtMzIwMCB9LFxuICAgIHBsYXRmb3JtczogW1xuICAgICAgeyBpZDogJ2w0X3dsJywgeDogLTYwLCB5OiAtMzY1MCwgdzogOTYsIGg6IDM4MDAsIGlzV2FsbDogdHJ1ZSB9LFxuICAgICAgeyBpZDogJ2w0X3dyJywgeDogMTE2NCwgeTogLTM2NTAsIHc6IDk2LCBoOiAzODAwLCBpc1dhbGw6IHRydWUgfSxcbiAgICAgIHsgaWQ6ICdsNF9mbG9vcicsIHg6IDM2LCB5OiAwLCB3OiAxMTI4LCBoOiAxMjAgfSxcblxuICAgICAgLy8gWm9uZSAxOiBDbG91ZCBTdGVwcyAoMG0gLSAyNW0pXG4gICAgICB7IGlkOiAnbDRfcDEnLCB4OiAzMTUsIHk6IC0xNDAsIHc6IDE2MCwgaDogNDggfSxcbiAgICAgIHsgaWQ6ICdsNF9wMicsIHg6IDYwNSwgeTogLTI4MCwgdzogMTU1LCBoOiA0OCB9LFxuICAgICAgeyBpZDogJ2w0X3AzJywgeDogOTEwLCB5OiAtNDIwLCB3OiAxNzUsIGg6IDUyIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnbDRfbTEnLFxuICAgICAgICB4OiA2MTUsXG4gICAgICAgIHk6IC01NjAsXG4gICAgICAgIHc6IDE1MCxcbiAgICAgICAgaDogMzYsXG4gICAgICAgIHN0eWxlOiAndmluZScsXG4gICAgICAgIG1vdmU6IHsgYXhpczogJ3gnLCByYW5nZTogMTAwLCBzcGVlZDogMi4wLCBwaGFzZTogMCB9LFxuICAgICAgICB2aW5lQW5jaG9yWTogLTg2MCxcbiAgICAgIH0sXG4gICAgICB7IGlkOiAnbDRfcDQnLCB4OiAzMzAsIHk6IC02OTUsIHc6IDE1NSwgaDogNDggfSxcblxuICAgICAgLy8gQ2hlY2twb2ludCAxICgyNm0pXG4gICAgICB7IGlkOiAnbDRfY3AxJywgeDogNTAsIHk6IC04MjUsIHc6IDIxNSwgaDogNTYgfSxcblxuICAgICAgLy8gWm9uZSAyOiBHdWFyZGlhbiBDb3JyaWRvciAoMjZtIC0gNTFtKVxuICAgICAgeyBpZDogJ2w0X3A1JywgeDogMzUwLCB5OiAtOTY1LCB3OiAxNTUsIGg6IDQ4IH0sXG4gICAgICB7IGlkOiAnbDRfcDYnLCB4OiA2MjUsIHk6IC0xMTA1LCB3OiAxNjUsIGg6IDQ4IH0sXG4gICAgICB7IGlkOiAnbDRfcDcnLCB4OiA5MjUsIHk6IC0xMjQ1LCB3OiAxOTUsIGg6IDUyIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnbDRfbTInLFxuICAgICAgICB4OiA2MzUsXG4gICAgICAgIHk6IC0xMzg1LFxuICAgICAgICB3OiAxNDUsXG4gICAgICAgIGg6IDM2LFxuICAgICAgICBzdHlsZTogJ3ZpbmUnLFxuICAgICAgICBtb3ZlOiB7IGF4aXM6ICd5JywgcmFuZ2U6IDY1LCBzcGVlZDogMS45LCBwaGFzZTogMC40IH0sXG4gICAgICAgIHZpbmVBbmNob3JZOiAtMTcwMCxcbiAgICAgIH0sXG4gICAgICB7IGlkOiAnbDRfcDgnLCB4OiAzNDUsIHk6IC0xNTA1LCB3OiAxNTAsIGg6IDQ4IH0sXG5cbiAgICAgIC8vIENoZWNrcG9pbnQgMiAoNTFtKVxuICAgICAgeyBpZDogJ2w0X2NwMicsIHg6IDUwLCB5OiAtMTYzNSwgdzogMjE1LCBoOiA1NiB9LFxuXG4gICAgICAvLyBab25lIDM6IFNreSBCcmlkZ2VzICYgTW92aW5nIE9ic3RhY2xlcyAoNTFtIC0gNzZtKVxuICAgICAgeyBpZDogJ2w0X3A5JywgeDogMzQ1LCB5OiAtMTc3NSwgdzogMTQ1LCBoOiA0OCB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2w0X20zJyxcbiAgICAgICAgeDogNjE1LFxuICAgICAgICB5OiAtMTkxNSxcbiAgICAgICAgdzogMTUwLFxuICAgICAgICBoOiAzNixcbiAgICAgICAgc3R5bGU6ICd2aW5lJyxcbiAgICAgICAgbW92ZTogeyBheGlzOiAneCcsIHJhbmdlOiAxMDUsIHNwZWVkOiAyLjE1LCBwaGFzZTogMS4wIH0sXG4gICAgICAgIHZpbmVBbmNob3JZOiAtMjIyMCxcbiAgICAgIH0sXG4gICAgICB7IGlkOiAnbDRfcDEwJywgeDogOTMwLCB5OiAtMjA1NSwgdzogMTkwLCBoOiA1MiB9LFxuICAgICAgeyBpZDogJ2w0X3AxMScsIHg6IDY0NSwgeTogLTIxOTUsIHc6IDE1MCwgaDogNDggfSxcbiAgICAgIHsgaWQ6ICdsNF9wMTInLCB4OiAzNTAsIHk6IC0yMzMwLCB3OiAxNTAsIGg6IDQ4IH0sXG5cbiAgICAgIC8vIENoZWNrcG9pbnQgMyAoNzdtKVxuICAgICAgeyBpZDogJ2w0X2NwMycsIHg6IDUwLCB5OiAtMjQ2MCwgdzogMjE1LCBoOiA1NiB9LFxuXG4gICAgICAvLyBab25lIDQ6IFVwcGVyIFNreSBTcGlyZSAoNzdtIC0gMTAwbSlcbiAgICAgIHsgaWQ6ICdsNF9wMTMnLCB4OiAzNTUsIHk6IC0yNjAwLCB3OiAxNDUsIGg6IDQ4IH0sXG4gICAgICB7IGlkOiAnbDRfcDE0JywgeDogNjM1LCB5OiAtMjc0MCwgdzogMTUwLCBoOiA0OCB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2w0X200JyxcbiAgICAgICAgeDogOTI1LFxuICAgICAgICB5OiAtMjg4MCxcbiAgICAgICAgdzogMTQ1LFxuICAgICAgICBoOiAzNixcbiAgICAgICAgc3R5bGU6ICd2aW5lJyxcbiAgICAgICAgbW92ZTogeyBheGlzOiAneScsIHJhbmdlOiA1NSwgc3BlZWQ6IDIuMDUsIHBoYXNlOiAwIH0sXG4gICAgICAgIHZpbmVBbmNob3JZOiAtMzE2MCxcbiAgICAgIH0sXG4gICAgICB7IGlkOiAnbDRfcDE1JywgeDogNjUwLCB5OiAtMzAxMCwgdzogMTQ1LCBoOiA0OCB9LFxuICAgICAgeyBpZDogJ2w0X3AxNicsIHg6IDM2MCwgeTogLTMxMDAsIHc6IDE0NSwgaDogNDggfSxcblxuICAgICAgLy8gTGV2ZWwgNCBTdW1taXQgVGVycmFjZVxuICAgICAgeyBpZDogJ2w0X3N1bW1pdCcsIHg6IDQ2NSwgeTogLTMyMDAsIHc6IDQyMCwgaDogNjQgfSxcbiAgICBdLFxuICAgIC8vIFBhdHJvbGxpbmcgU3RvbmUgR3VhcmRpYW4gT2JzdGFjbGVzIChjbGVhcmx5IHRlbGVncmFwaGVkIHdpdGggcmFpbCB0cmFja3MpXG4gICAgaGF6YXJkczogW1xuICAgICAge1xuICAgICAgICBpZDogJ2w0X2h6MScsXG4gICAgICAgIHg6IDY4NSxcbiAgICAgICAgeTogLTM2NSxcbiAgICAgICAgdzogNDQsXG4gICAgICAgIGg6IDQ0LFxuICAgICAgICBtb3ZlOiB7IGF4aXM6ICd4JywgcmFuZ2U6IDExNSwgc3BlZWQ6IDEuOSwgcGhhc2U6IDAgfSxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnbDRfaHoyJyxcbiAgICAgICAgeDogNjgwLFxuICAgICAgICB5OiAtMTE4NSxcbiAgICAgICAgdzogNDYsXG4gICAgICAgIGg6IDQ2LFxuICAgICAgICBtb3ZlOiB7IGF4aXM6ICd4JywgcmFuZ2U6IDEzNSwgc3BlZWQ6IDIuMSwgcGhhc2U6IDEuMiB9LFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdsNF9oejMnLFxuICAgICAgICB4OiA1MjUsXG4gICAgICAgIHk6IC0yMjc1LFxuICAgICAgICB3OiA0NixcbiAgICAgICAgaDogNDYsXG4gICAgICAgIG1vdmU6IHsgYXhpczogJ3gnLCByYW5nZTogMTQwLCBzcGVlZDogMi4yLCBwaGFzZTogMC41IH0sXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2w0X2h6NCcsXG4gICAgICAgIHg6IDY4NSxcbiAgICAgICAgeTogLTI4MjUsXG4gICAgICAgIHc6IDQ2LFxuICAgICAgICBoOiA0NixcbiAgICAgICAgbW92ZTogeyBheGlzOiAneCcsIHJhbmdlOiAxMjUsIHNwZWVkOiAyLjM1LCBwaGFzZTogMi4wIH0sXG4gICAgICB9LFxuICAgIF0sXG4gICAgY2hlY2twb2ludHM6IFtcbiAgICAgIHsgaWQ6ICdsNF9jaGsxJywgeDogMTQwLCB5OiAtODI1LCBsYWJlbDogJ1dpbmR5IExlZGdlJywgaGVpZ2h0TWV0ZXJzOiAyNiB9LFxuICAgICAgeyBpZDogJ2w0X2NoazInLCB4OiAxNDAsIHk6IC0xNjM1LCBsYWJlbDogJ0Nsb3VkIFdhdGNoJywgaGVpZ2h0TWV0ZXJzOiA1MSB9LFxuICAgICAgeyBpZDogJ2w0X2NoazMnLCB4OiAxNDAsIHk6IC0yNDYwLCBsYWJlbDogJ1NreSBTcGlyZScsIGhlaWdodE1ldGVyczogNzcgfSxcbiAgICBdLFxuICAgIC8vIDIyIHNpbmdsZXMgKyA2IGJ1bmNoZXMgPSA0MCBiYW5hbmFzXG4gICAgYmFuYW5hczogW1xuICAgICAgeyBpZDogJ2w0X2IxJywgeDogMzk1LCB5OiAtMjAwLCB2YWx1ZTogMSB9LFxuICAgICAgeyBpZDogJ2w0X2IyJywgeDogNjgwLCB5OiAtMzQwLCB2YWx1ZTogMSB9LFxuICAgICAgeyBpZDogJ2w0X2IzJywgeDogOTk1LCB5OiAtNDg1LCB2YWx1ZTogMywgaXNCdW5jaDogdHJ1ZSB9LFxuICAgICAgeyBpZDogJ2w0X2I0JywgeDogNjkwLCB5OiAtNjIwLCB2YWx1ZTogMSB9LFxuICAgICAgeyBpZDogJ2w0X2I1JywgeDogNDA1LCB5OiAtNzU1LCB2YWx1ZTogMSB9LFxuICAgICAgeyBpZDogJ2w0X2I2JywgeDogMjI1LCB5OiAtODg1LCB2YWx1ZTogMSB9LFxuXG4gICAgICB7IGlkOiAnbDRfYjcnLCB4OiA0MjUsIHk6IC0xMDI1LCB2YWx1ZTogMSB9LFxuICAgICAgeyBpZDogJ2w0X2I4JywgeDogNzA1LCB5OiAtMTE2NSwgdmFsdWU6IDEgfSxcbiAgICAgIHsgaWQ6ICdsNF9iOScsIHg6IDEwMjAsIHk6IC0xMzEwLCB2YWx1ZTogMywgaXNCdW5jaDogdHJ1ZSB9LFxuICAgICAgeyBpZDogJ2w0X2IxMCcsIHg6IDcwNSwgeTogLTE0NjAsIHZhbHVlOiAxIH0sXG4gICAgICB7IGlkOiAnbDRfYjExJywgeDogNDIwLCB5OiAtMTU2NSwgdmFsdWU6IDEgfSxcbiAgICAgIHsgaWQ6ICdsNF9iMTInLCB4OiAyMjUsIHk6IC0xNjk1LCB2YWx1ZTogMSB9LFxuXG4gICAgICB7IGlkOiAnbDRfYjEzJywgeDogNDE1LCB5OiAtMTgzNSwgdmFsdWU6IDEgfSxcbiAgICAgIHsgaWQ6ICdsNF9iMTQnLCB4OiA2OTAsIHk6IC0xOTgwLCB2YWx1ZTogMywgaXNCdW5jaDogdHJ1ZSB9LFxuICAgICAgeyBpZDogJ2w0X2IxNScsIHg6IDEwMjUsIHk6IC0yMTE1LCB2YWx1ZTogMSB9LFxuICAgICAgeyBpZDogJ2w0X2IxNicsIHg6IDcyMCwgeTogLTIyNTUsIHZhbHVlOiAxIH0sXG4gICAgICB7IGlkOiAnbDRfYjE3JywgeDogNDI1LCB5OiAtMjM5MCwgdmFsdWU6IDEgfSxcbiAgICAgIHsgaWQ6ICdsNF9iMTgnLCB4OiAyMjUsIHk6IC0yNTIwLCB2YWx1ZTogMSB9LFxuXG4gICAgICB7IGlkOiAnbDRfYjE5JywgeDogNDI1LCB5OiAtMjY2MCwgdmFsdWU6IDEgfSxcbiAgICAgIHsgaWQ6ICdsNF9iMjAnLCB4OiA3MTAsIHk6IC0yODA1LCB2YWx1ZTogMywgaXNCdW5jaDogdHJ1ZSB9LFxuICAgICAgeyBpZDogJ2w0X2IyMScsIHg6IDk5NSwgeTogLTI5NTUsIHZhbHVlOiAxIH0sXG4gICAgICB7IGlkOiAnbDRfYjIyJywgeDogNzIwLCB5OiAtMzA3MCwgdmFsdWU6IDEgfSxcbiAgICAgIHsgaWQ6ICdsNF9iMjMnLCB4OiA0MzAsIHk6IC0zMTYwLCB2YWx1ZTogMSB9LFxuICAgICAgeyBpZDogJ2w0X2IyNCcsIHg6IDUyNSwgeTogLTMyNjAsIHZhbHVlOiAxIH0sXG4gICAgICB7IGlkOiAnbDRfYjI1JywgeDogNzI1LCB5OiAtMzI2NSwgdmFsdWU6IDMsIGlzQnVuY2g6IHRydWUgfSxcbiAgICAgIHsgaWQ6ICdsNF9iMjYnLCB4OiA2MDAsIHk6IC0zMzIwLCB2YWx1ZTogMywgaXNCdW5jaDogdHJ1ZSB9LFxuICAgICAgeyBpZDogJ2w0X2IyNycsIHg6IDM1MCwgeTogLTY1LCB2YWx1ZTogMSB9LFxuICAgICAgeyBpZDogJ2w0X2IyOCcsIHg6IDg1MCwgeTogLTY1LCB2YWx1ZTogMSB9LFxuICAgIF0sXG4gIH07XG59XG5cbmZ1bmN0aW9uIGNyZWF0ZUxldmVsNSgpOiBMZXZlbERhdGEge1xuICAvLyBMRVZFTCA1OiBTdW1taXQgQ2hhbGxlbmdlIFx1MjAxMyBUaGUgaGFyZGVzdCBsZXZlbCwgZW5kaW5nIGF0IHRoZSBBbmNpZW50IEp1bmdsZSBUZW1wbGUgd2l0aCB0aGUgR29sZGVuIEJhbmFuYSBSZXdhcmQgKDEyMG0sIHkgPSAwIC0+IC0zODQwKVxuICByZXR1cm4ge1xuICAgIGlkOiA1LFxuICAgIG5hbWU6ICdTdW1taXQgQ2hhbGxlbmdlJyxcbiAgICBzdWJ0aXRsZTogJ0NvbnF1ZXIgdGhlIHVsdGltYXRlIGFzY2VudCB0byB0aGUgQW5jaWVudCBUZW1wbGUgYW5kIGNsYWltIHRoZSBHb2xkZW4gQmFuYW5hIScsXG4gICAgd29ybGRXaWR0aDogMTIwMCxcbiAgICBiYXNlWTogMCxcbiAgICBzdW1taXRZOiAtMzg0MCxcbiAgICBtYXhIZWlnaHRNZXRlcnM6IDEyMCxcbiAgICBiZ1RpbnQ6IDB4ZmZlMGI4LFxuICAgIGhhc1RlbXBsZTogdHJ1ZSxcbiAgICBzcGF3bjogeyB4OiAxNDUsIHk6IDAgfSxcbiAgICBzaHJpbmU6IHsgeDogNjAwLCB5OiAtMzg0MCB9LFxuICAgIHBsYXRmb3JtczogW1xuICAgICAgeyBpZDogJ2w1X3dsJywgeDogLTYwLCB5OiAtNDM1MCwgdzogOTYsIGg6IDQ1MDAsIGlzV2FsbDogdHJ1ZSB9LFxuICAgICAgeyBpZDogJ2w1X3dyJywgeDogMTE2NCwgeTogLTQzNTAsIHc6IDk2LCBoOiA0NTAwLCBpc1dhbGw6IHRydWUgfSxcbiAgICAgIHsgaWQ6ICdsNV9mbG9vcicsIHg6IDM2LCB5OiAwLCB3OiAxMTI4LCBoOiAxMjAgfSxcblxuICAgICAgLy8gWm9uZSAxOiBUZW1wbGUgRm9vdGhpbGxzICgwbSAtIDMwbSwgeSA9IDAgLT4gLTk2MClcbiAgICAgIHsgaWQ6ICdsNV9wMScsIHg6IDMwMCwgeTogLTE0MCwgdzogMTM1LCBoOiA1Miwgc3R5bGU6ICdwaWxsYXInIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnbDVfdjEnLFxuICAgICAgICB4OiA1NjUsXG4gICAgICAgIHk6IC0yODAsXG4gICAgICAgIHc6IDE0MCxcbiAgICAgICAgaDogMzQsXG4gICAgICAgIHN0eWxlOiAndmluZScsXG4gICAgICAgIG1vdmU6IHsgYXhpczogJ3gnLCByYW5nZTogOTUsIHNwZWVkOiAyLjEsIHBoYXNlOiAwIH0sXG4gICAgICAgIHZpbmVBbmNob3JZOiAtNTkwLFxuICAgICAgfSxcbiAgICAgIHsgaWQ6ICdsNV9wMicsIHg6IDg2NSwgeTogLTQyMCwgdzogMTMwLCBoOiA1Miwgc3R5bGU6ICdwaWxsYXInIH0sXG4gICAgICB7IGlkOiAnbDVfcDMnLCB4OiAxMDIwLCB5OiAtNTYwLCB3OiAxMzUsIGg6IDU0IH0sXG4gICAgICB7IGlkOiAnbDVfcDQnLCB4OiA3NDUsIHk6IC03MDAsIHc6IDEzMCwgaDogNTIsIHN0eWxlOiAncGlsbGFyJyB9LFxuICAgICAgeyBpZDogJ2w1X3A1JywgeDogNDU1LCB5OiAtODM1LCB3OiAxMzAsIGg6IDUyLCBzdHlsZTogJ3BpbGxhcicgfSxcblxuICAgICAgLy8gQ2hlY2twb2ludCAxICgzMG0pXG4gICAgICB7IGlkOiAnbDVfY3AxJywgeDogNTAsIHk6IC05NjAsIHc6IDIxNSwgaDogNTggfSxcbiAgICAgIHsgaWQ6ICdsNV9wNWInLCB4OiAzMDAsIHk6IC05NjAsIHc6IDEwMCwgaDogNDYsIHN0eWxlOiAncGlsbGFyJyB9LFxuXG4gICAgICAvLyBab25lIDI6IFZpbmUgJiBUcmFwIENhbnlvbiAoMzBtIC0gNjBtLCB5ID0gLTk2MCAtPiAtMTkyMClcbiAgICAgIHsgaWQ6ICdsNV9wNicsIHg6IDM1NSwgeTogLTExMDAsIHc6IDEzNSwgaDogNTAsIHN0eWxlOiAncGlsbGFyJyB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2w1X3YyJyxcbiAgICAgICAgeDogNjMwLFxuICAgICAgICB5OiAtMTI0MCxcbiAgICAgICAgdzogMTQwLFxuICAgICAgICBoOiAzNCxcbiAgICAgICAgc3R5bGU6ICd2aW5lJyxcbiAgICAgICAgbW92ZTogeyBheGlzOiAneCcsIHJhbmdlOiAxMDUsIHNwZWVkOiAyLjI1LCBwaGFzZTogMC43IH0sXG4gICAgICAgIHZpbmVBbmNob3JZOiAtMTU1MCxcbiAgICAgIH0sXG4gICAgICB7IGlkOiAnbDVfcDcnLCB4OiA5NDAsIHk6IC0xMzgwLCB3OiAxNjUsIGg6IDUyIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnbDVfdjMnLFxuICAgICAgICB4OiA2NzUsXG4gICAgICAgIHk6IC0xNTI1LFxuICAgICAgICB3OiAxNDAsXG4gICAgICAgIGg6IDM0LFxuICAgICAgICBzdHlsZTogJ3ZpbmUnLFxuICAgICAgICBtb3ZlOiB7IGF4aXM6ICd5JywgcmFuZ2U6IDY1LCBzcGVlZDogMi4xLCBwaGFzZTogMCB9LFxuICAgICAgICB2aW5lQW5jaG9yWTogLTE4MzAsXG4gICAgICB9LFxuICAgICAgeyBpZDogJ2w1X3A4JywgeDogMzgwLCB5OiAtMTY1NSwgdzogMTM1LCBoOiA1MCwgc3R5bGU6ICdwaWxsYXInIH0sXG4gICAgICB7IGlkOiAnbDVfcDknLCB4OiAxODUsIHk6IC0xNzkwLCB3OiAxMzAsIGg6IDUwLCBzdHlsZTogJ3BpbGxhcicgfSxcblxuICAgICAgLy8gQ2hlY2twb2ludCAyICg2MG0pXG4gICAgICB7IGlkOiAnbDVfY3AyJywgeDogNTAsIHk6IC0xOTIwLCB3OiAyMTUsIGg6IDU4IH0sXG5cbiAgICAgIC8vIFpvbmUgMzogQW5jaWVudCBTa3kgUGlsbGFycyAoNjBtIC0gOTBtLCB5ID0gLTE5MjAgLT4gLTI4ODApXG4gICAgICB7IGlkOiAnbDVfcDEwJywgeDogMzQwLCB5OiAtMjA2MCwgdzogMTI1LCBoOiA1MCwgc3R5bGU6ICdwaWxsYXInIH0sXG4gICAgICB7IGlkOiAnbDVfcDExJywgeDogNjA1LCB5OiAtMjIwMCwgdzogMTI1LCBoOiA1MCwgc3R5bGU6ICdwaWxsYXInIH0sXG4gICAgICB7IGlkOiAnbDVfcDEyJywgeDogODc1LCB5OiAtMjM0MCwgdzogMTMwLCBoOiA1MCwgc3R5bGU6ICdwaWxsYXInIH0sXG4gICAgICB7IGlkOiAnbDVfcDEzJywgeDogMTAyMCwgeTogLTI0ODAsIHc6IDEzNSwgaDogNTQgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdsNV92NCcsXG4gICAgICAgIHg6IDcyMCxcbiAgICAgICAgeTogLTI2MjAsXG4gICAgICAgIHc6IDEzNSxcbiAgICAgICAgaDogMzQsXG4gICAgICAgIHN0eWxlOiAndmluZScsXG4gICAgICAgIG1vdmU6IHsgYXhpczogJ3gnLCByYW5nZTogMTEwLCBzcGVlZDogMi4zNSwgcGhhc2U6IDEuNCB9LFxuICAgICAgICB2aW5lQW5jaG9yWTogLTI5MjAsXG4gICAgICB9LFxuICAgICAgeyBpZDogJ2w1X3AxNCcsIHg6IDM3NSwgeTogLTI3NTUsIHc6IDEzMCwgaDogNTAsIHN0eWxlOiAncGlsbGFyJyB9LFxuXG4gICAgICAvLyBDaGVja3BvaW50IDMgKDkwbSlcbiAgICAgIHsgaWQ6ICdsNV9jcDMnLCB4OiA1MCwgeTogLTI4ODAsIHc6IDIxNSwgaDogNTggfSxcblxuICAgICAgLy8gWm9uZSA0OiBGaW5hbCBUZW1wbGUgQXNjZW50ICg5MG0gLSAxMjBtLCB5ID0gLTI4ODAgLT4gLTM4NDApXG4gICAgICB7IGlkOiAnbDVfcDE1JywgeDogMzQ1LCB5OiAtMzAyMCwgdzogMTMwLCBoOiA1MCwgc3R5bGU6ICdwaWxsYXInIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnbDVfdjUnLFxuICAgICAgICB4OiA2MjUsXG4gICAgICAgIHk6IC0zMTYwLFxuICAgICAgICB3OiAxMzUsXG4gICAgICAgIGg6IDM0LFxuICAgICAgICBzdHlsZTogJ3ZpbmUnLFxuICAgICAgICBtb3ZlOiB7IGF4aXM6ICd4JywgcmFuZ2U6IDEwMCwgc3BlZWQ6IDIuNCwgcGhhc2U6IDAgfSxcbiAgICAgICAgdmluZUFuY2hvclk6IC0zNDYwLFxuICAgICAgfSxcbiAgICAgIHsgaWQ6ICdsNV9wMTYnLCB4OiA5MjUsIHk6IC0zMzAwLCB3OiAxNTUsIGg6IDUyIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnbDVfdjYnLFxuICAgICAgICB4OiA2NzUsXG4gICAgICAgIHk6IC0zNDQ1LFxuICAgICAgICB3OiAxMzUsXG4gICAgICAgIGg6IDM0LFxuICAgICAgICBzdHlsZTogJ3ZpbmUnLFxuICAgICAgICBtb3ZlOiB7IGF4aXM6ICd5JywgcmFuZ2U6IDYwLCBzcGVlZDogMi4yLCBwaGFzZTogMC45IH0sXG4gICAgICAgIHZpbmVBbmNob3JZOiAtMzc1MCxcbiAgICAgIH0sXG4gICAgICB7IGlkOiAnbDVfcDE3JywgeDogMzkwLCB5OiAtMzU4MCwgdzogMTM1LCBoOiA1MCwgc3R5bGU6ICdwaWxsYXInIH0sXG4gICAgICB7IGlkOiAnbDVfcDE4JywgeDogMTU1LCB5OiAtMzcxNSwgdzogMTQ1LCBoOiA1Miwgc3R5bGU6ICd0ZW1wbGUnIH0sXG5cbiAgICAgIC8vID09PSBBbmNpZW50IEp1bmdsZSBUZW1wbGUgU3VtbWl0ICgxMjBtLCB5ID0gLTM4NDApID09PVxuICAgICAgeyBpZDogJ2w1X3N1bW1pdCcsIHg6IDMxMCwgeTogLTM4NDAsIHc6IDU4MCwgaDogNzIsIHN0eWxlOiAndGVtcGxlJyB9LFxuICAgIF0sXG4gICAgaGF6YXJkczogW1xuICAgICAge1xuICAgICAgICBpZDogJ2w1X2h6MScsXG4gICAgICAgIHg6IDYyMCxcbiAgICAgICAgeTogLTc3NSxcbiAgICAgICAgdzogNDQsXG4gICAgICAgIGg6IDQ0LFxuICAgICAgICBtb3ZlOiB7IGF4aXM6ICd4JywgcmFuZ2U6IDEzMCwgc3BlZWQ6IDIuMTUsIHBoYXNlOiAwIH0sXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2w1X2h6MicsXG4gICAgICAgIHg6IDUyMCxcbiAgICAgICAgeTogLTE3MzAsXG4gICAgICAgIHc6IDQ2LFxuICAgICAgICBoOiA0NixcbiAgICAgICAgbW92ZTogeyBheGlzOiAneCcsIHJhbmdlOiAxNDUsIHNwZWVkOiAyLjMsIHBoYXNlOiAxLjEgfSxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnbDVfaHozJyxcbiAgICAgICAgeDogNzQ1LFxuICAgICAgICB5OiAtMjI4MCxcbiAgICAgICAgdzogNDYsXG4gICAgICAgIGg6IDQ2LFxuICAgICAgICBtb3ZlOiB7IGF4aXM6ICd4JywgcmFuZ2U6IDEzNSwgc3BlZWQ6IDIuMzUsIHBoYXNlOiAwLjQgfSxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnbDVfaHo0JyxcbiAgICAgICAgeDogNTE1LFxuICAgICAgICB5OiAtMzEwMCxcbiAgICAgICAgdzogNDYsXG4gICAgICAgIGg6IDQ2LFxuICAgICAgICBtb3ZlOiB7IGF4aXM6ICd4JywgcmFuZ2U6IDE0MCwgc3BlZWQ6IDIuNDUsIHBoYXNlOiAyLjIgfSxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnbDVfaHo1JyxcbiAgICAgICAgeDogNTMwLFxuICAgICAgICB5OiAtMzY2MCxcbiAgICAgICAgdzogNDQsXG4gICAgICAgIGg6IDQ0LFxuICAgICAgICBtb3ZlOiB7IGF4aXM6ICd4JywgcmFuZ2U6IDEyMCwgc3BlZWQ6IDIuNSwgcGhhc2U6IDAuOCB9LFxuICAgICAgfSxcbiAgICBdLFxuICAgIGNoZWNrcG9pbnRzOiBbXG4gICAgICB7IGlkOiAnbDVfY2hrMScsIHg6IDE0MCwgeTogLTk2MCwgbGFiZWw6ICdUZW1wbGUgR2F0ZScsIGhlaWdodE1ldGVyczogMzAgfSxcbiAgICAgIHsgaWQ6ICdsNV9jaGsyJywgeDogMTQwLCB5OiAtMTkyMCwgbGFiZWw6ICdHdWFyZGlhbiBCcmlkZ2UnLCBoZWlnaHRNZXRlcnM6IDYwIH0sXG4gICAgICB7IGlkOiAnbDVfY2hrMycsIHg6IDE0MCwgeTogLTI4ODAsIGxhYmVsOiAnR29sZGVuIFN0ZXBzJywgaGVpZ2h0TWV0ZXJzOiA5MCB9LFxuICAgIF0sXG4gICAgLy8gMjYgc2luZ2xlcyArIDggYnVuY2hlcyA9IDUwIGJhbmFuYXMhXG4gICAgYmFuYW5hczogW1xuICAgICAgLy8gWm9uZSAxICg2IHNpbmdsZXMgKyAyIGJ1bmNoZXMgPSAxMilcbiAgICAgIHsgaWQ6ICdsNV9iMScsIHg6IDM2OCwgeTogLTIwMCwgdmFsdWU6IDEgfSxcbiAgICAgIHsgaWQ6ICdsNV9iMicsIHg6IDYzNSwgeTogLTM0MCwgdmFsdWU6IDEgfSxcbiAgICAgIHsgaWQ6ICdsNV9iMycsIHg6IDkzMCwgeTogLTQ4MCwgdmFsdWU6IDEgfSxcbiAgICAgIHsgaWQ6ICdsNV9iNCcsIHg6IDEwODUsIHk6IC02MjUsIHZhbHVlOiAzLCBpc0J1bmNoOiB0cnVlIH0sXG4gICAgICB7IGlkOiAnbDVfYjUnLCB4OiA4MTAsIHk6IC03NjAsIHZhbHVlOiAxIH0sXG4gICAgICB7IGlkOiAnbDVfYjYnLCB4OiA1MjAsIHk6IC04OTUsIHZhbHVlOiAxIH0sXG4gICAgICB7IGlkOiAnbDVfYjcnLCB4OiAzNTAsIHk6IC0xMDIwLCB2YWx1ZTogMSB9LFxuICAgICAgeyBpZDogJ2w1X2I4JywgeDogMjI1LCB5OiAtMTAyNSwgdmFsdWU6IDMsIGlzQnVuY2g6IHRydWUgfSxcblxuICAgICAgLy8gWm9uZSAyICg2IHNpbmdsZXMgKyAyIGJ1bmNoZXMgPSAxMilcbiAgICAgIHsgaWQ6ICdsNV9iOScsIHg6IDQyMiwgeTogLTExNjAsIHZhbHVlOiAxIH0sXG4gICAgICB7IGlkOiAnbDVfYjEwJywgeDogNzAwLCB5OiAtMTMwMCwgdmFsdWU6IDEgfSxcbiAgICAgIHsgaWQ6ICdsNV9iMTEnLCB4OiAxMDIwLCB5OiAtMTQ0NSwgdmFsdWU6IDMsIGlzQnVuY2g6IHRydWUgfSxcbiAgICAgIHsgaWQ6ICdsNV9iMTInLCB4OiA3NDUsIHk6IC0xNjAwLCB2YWx1ZTogMSB9LFxuICAgICAgeyBpZDogJ2w1X2IxMycsIHg6IDQ0OCwgeTogLTE3MTUsIHZhbHVlOiAxIH0sXG4gICAgICB7IGlkOiAnbDVfYjE0JywgeDogMjUwLCB5OiAtMTg1MCwgdmFsdWU6IDEgfSxcbiAgICAgIHsgaWQ6ICdsNV9iMTUnLCB4OiAyMjUsIHk6IC0xOTgwLCB2YWx1ZTogMSB9LFxuICAgICAgeyBpZDogJ2w1X2IxNicsIHg6IDEwNjUsIHk6IC0xNjYwLCB2YWx1ZTogMywgaXNCdW5jaDogdHJ1ZSwgaXNIaWRkZW46IHRydWUgfSxcblxuICAgICAgLy8gWm9uZSAzICg3IHNpbmdsZXMgKyAyIGJ1bmNoZXMgPSAxMylcbiAgICAgIHsgaWQ6ICdsNV9iMTcnLCB4OiA0MDIsIHk6IC0yMTIwLCB2YWx1ZTogMSB9LFxuICAgICAgeyBpZDogJ2w1X2IxOCcsIHg6IDY2OCwgeTogLTIyNjAsIHZhbHVlOiAxIH0sXG4gICAgICB7IGlkOiAnbDVfYjE5JywgeDogOTQwLCB5OiAtMjQwMCwgdmFsdWU6IDEgfSxcbiAgICAgIHsgaWQ6ICdsNV9iMjAnLCB4OiAxMDg1LCB5OiAtMjU0NSwgdmFsdWU6IDMsIGlzQnVuY2g6IHRydWUgfSxcbiAgICAgIHsgaWQ6ICdsNV9iMjEnLCB4OiA3ODUsIHk6IC0yNjgwLCB2YWx1ZTogMSB9LFxuICAgICAgeyBpZDogJ2w1X2IyMicsIHg6IDQ0MCwgeTogLTI4MTUsIHZhbHVlOiAxIH0sXG4gICAgICB7IGlkOiAnbDVfYjIzJywgeDogMjI1LCB5OiAtMjk0MCwgdmFsdWU6IDEgfSxcbiAgICAgIHsgaWQ6ICdsNV9iMjQnLCB4OiA0MTAsIHk6IC0zMDgwLCB2YWx1ZTogMSB9LFxuICAgICAgeyBpZDogJ2w1X2IyNScsIHg6IDY5MCwgeTogLTMyMjUsIHZhbHVlOiAzLCBpc0J1bmNoOiB0cnVlIH0sXG5cbiAgICAgIC8vIFpvbmUgNCArIFRlbXBsZSBTdW1taXQgKDcgc2luZ2xlcyArIDIgYnVuY2hlcyA9IDEzKVxuICAgICAgeyBpZDogJ2w1X2IyNicsIHg6IDEwMDAsIHk6IC0zMzYwLCB2YWx1ZTogMSB9LFxuICAgICAgeyBpZDogJ2w1X2IyNycsIHg6IDc0MiwgeTogLTM1MjAsIHZhbHVlOiAxIH0sXG4gICAgICB7IGlkOiAnbDVfYjI4JywgeDogNDU4LCB5OiAtMzY0MCwgdmFsdWU6IDEgfSxcbiAgICAgIHsgaWQ6ICdsNV9iMjknLCB4OiAyMjgsIHk6IC0zNzc1LCB2YWx1ZTogMSB9LFxuICAgICAgeyBpZDogJ2w1X2IzMCcsIHg6IDM5MCwgeTogLTM5MDUsIHZhbHVlOiAxIH0sXG4gICAgICB7IGlkOiAnbDVfYjMxJywgeDogODEwLCB5OiAtMzkwNSwgdmFsdWU6IDEgfSxcbiAgICAgIHsgaWQ6ICdsNV9iMzInLCB4OiA0NjUsIHk6IC0zOTM1LCB2YWx1ZTogMywgaXNCdW5jaDogdHJ1ZSB9LFxuICAgICAgeyBpZDogJ2w1X2IzMycsIHg6IDczNSwgeTogLTM5MzUsIHZhbHVlOiAzLCBpc0J1bmNoOiB0cnVlIH0sXG4gICAgICB7IGlkOiAnbDVfYjM0JywgeDogNjAwLCB5OiAtMzk5MCwgdmFsdWU6IDEgfSxcbiAgICBdLFxuICB9O1xufVxuXG5jb25zdCBMRVZFTF9CVUlMREVSUzogUmVjb3JkPG51bWJlciwgKCkgPT4gTGV2ZWxEYXRhPiA9IHtcbiAgMTogY3JlYXRlTGV2ZWwxLFxuICAyOiBjcmVhdGVMZXZlbDIsXG4gIDM6IGNyZWF0ZUxldmVsMyxcbiAgNDogY3JlYXRlTGV2ZWw0LFxuICA1OiBjcmVhdGVMZXZlbDUsXG59O1xuXG5leHBvcnQgY29uc3QgVE9UQUxfTEVWRUxTID0gNTtcblxuZXhwb3J0IGZ1bmN0aW9uIGdldExldmVsRGF0YShsZXZlbElkOiBudW1iZXIpOiBMZXZlbERhdGEge1xuICBjb25zdCBjbGFtcGVkID0gTWF0aC5tYXgoMSwgTWF0aC5taW4oVE9UQUxfTEVWRUxTLCBNYXRoLmZsb29yKGxldmVsSWQpKSk7XG4gIHJldHVybiBMRVZFTF9CVUlMREVSU1tjbGFtcGVkXSgpO1xufVxuXG5leHBvcnQgY29uc3QgTEVWRUxfTUVUQV9MSVNUOiBMZXZlbE1ldGFbXSA9IFsxLCAyLCAzLCA0LCA1XS5tYXAoKGlkKSA9PiB7XG4gIGNvbnN0IGRhdGEgPSBnZXRMZXZlbERhdGEoaWQpO1xuICBjb25zdCB0b3RhbEJhbmFuYXMgPSBkYXRhLmJhbmFuYXMucmVkdWNlKChzdW0sIGIpID0+IHN1bSArIChiLnZhbHVlID8/IDEpLCAwKTtcbiAgcmV0dXJuIHtcbiAgICBpZDogZGF0YS5pZCxcbiAgICBuYW1lOiBkYXRhLm5hbWUsXG4gICAgc3VidGl0bGU6IGRhdGEuc3VidGl0bGUsXG4gICAgbWF4SGVpZ2h0TWV0ZXJzOiBkYXRhLm1heEhlaWdodE1ldGVycyxcbiAgICB0b3RhbEJhbmFuYXMsXG4gIH07XG59KTtcblxuLyoqIEJhY2t3YXJkLWNvbXBhdGlibGUgZXhwb3J0ICovXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlSnVuZ2xlUnVpbnNMZXZlbCgpOiBMZXZlbERhdGEge1xuICByZXR1cm4gY3JlYXRlTGV2ZWwxKCk7XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IEV2ZW50RW1pdHRlciBmcm9tICdldmVudGVtaXR0ZXIzJztcbmltcG9ydCB7IGdldExldmVsRGF0YSB9IGZyb20gJy4uL2xldmVsJztcbmltcG9ydCB7XG4gIGJ1aWxkQ29sbGlkZXJzLFxuICBidWlsZEhhemFyZHMsXG4gIGNoZWNrSGF6YXJkQ29sbGlzaW9uLFxuICBjcmVhdGVJbml0aWFsTW9ua2V5U3RhdGUsXG4gIE1PTktFWV9IQUxGX1csXG4gIHN0ZXBQaHlzaWNzLFxuICB1cGRhdGVNb3ZpbmdFbnRpdGllcyxcbiAgdHlwZSBDb2xsaWRlclJlY3QsXG4gIHR5cGUgSGF6YXJkUmVjdCxcbiAgdHlwZSBJbnB1dFN0YXRlLFxuICB0eXBlIE1vbmtleVBoeXNpY3NTdGF0ZSxcbn0gZnJvbSAnLi4vcGh5c2ljcyc7XG5pbXBvcnQgdHlwZSB7IEdhbWVBdWRpbyB9IGZyb20gJy4uL2F1ZGlvJztcbmltcG9ydCB0eXBlIHsgSHVkU25hcHNob3QsIExldmVsRGF0YSwgUGxhdGZvcm1EZWYsIFNjcmVlbk1vZGUgfSBmcm9tICcuLi90eXBlcyc7XG5cbmV4cG9ydCBpbnRlcmZhY2UgU2NlbmVFdmVudHMge1xuICByZWFkeTogKCkgPT4gdm9pZDtcbiAgaHVkOiAoc25hcHNob3Q6IEh1ZFNuYXBzaG90KSA9PiB2b2lkO1xuICB0b2FzdDogKHRleHQ6IHN0cmluZykgPT4gdm9pZDtcbiAgdmljdG9yeTogKHN0YXRzOiB7XG4gICAgbGV2ZWxJZDogbnVtYmVyO1xuICAgIGxldmVsTmFtZTogc3RyaW5nO1xuICAgIGVsYXBzZWRTZWM6IG51bWJlcjtcbiAgICBiYW5hbmFzOiBudW1iZXI7XG4gICAgdG90YWxCYW5hbmFzOiBudW1iZXI7XG4gICAgc2NvcmU6IG51bWJlcjtcbiAgfSkgPT4gdm9pZDtcbn1cblxuY29uc3QgRklYRURfRFQgPSAxIC8gNjA7XG5cbmV4cG9ydCBjbGFzcyBHYW1lU2NlbmUgZXh0ZW5kcyBQaGFzZXIuU2NlbmUge1xuICBwdWJsaWMgYnVzID0gbmV3IEV2ZW50RW1pdHRlcjxTY2VuZUV2ZW50cz4oKTtcbiAgcHJpdmF0ZSBhdWRpbyE6IEdhbWVBdWRpbztcbiAgcHJpdmF0ZSBjdXJyZW50TGV2ZWxJZCA9IDE7XG4gIHByaXZhdGUgbGV2ZWwhOiBMZXZlbERhdGE7XG5cbiAgLy8gU2ltdWxhdGlvbiBzdGF0ZVxuICBwcml2YXRlIHNjcmVlbk1vZGU6IFNjcmVlbk1vZGUgPSAndGl0bGUnO1xuICBwcml2YXRlIHBhdXNlZCA9IGZhbHNlO1xuICBwcml2YXRlIHNpbUFjY3VtID0gMDtcbiAgcHJpdmF0ZSBzaW1UaW1lID0gMDtcbiAgcHJpdmF0ZSBlbGFwc2VkU2VjID0gMDtcbiAgcHJpdmF0ZSBzY29yZSA9IDA7XG4gIHByaXZhdGUgYWN0aXZlQ2hlY2twb2ludElkeCA9IC0xO1xuICBwcml2YXRlIGNvbGxlY3RlZEJhbmFuYUlkcyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBwcml2YXRlIGNvbGxlY3RlZEJhbmFuYUNvdW50ID0gMDtcbiAgcHJpdmF0ZSB0b3RhbEJhbmFuYUNvdW50ID0gMDtcbiAgcHJpdmF0ZSBsaXRDaGVja3BvaW50cyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBwcml2YXRlIG1vbmtleSE6IE1vbmtleVBoeXNpY3NTdGF0ZTtcbiAgcHJpdmF0ZSBjb2xsaWRlcnM6IENvbGxpZGVyUmVjdFtdID0gW107XG4gIHByaXZhdGUgaGF6YXJkczogSGF6YXJkUmVjdFtdID0gW107XG4gIHByaXZhdGUgd2FsbFNsaWRlRHVzdFRpbWVyID0gMDtcbiAgcHJpdmF0ZSBpbnZ1bG5UaW1lciA9IDA7XG5cbiAgLy8gVmlzdWFsIG9iamVjdHNcbiAgcHJpdmF0ZSBiZ0ltYWdlITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIHdvcmxkT2JqZWN0czogUGhhc2VyLkdhbWVPYmplY3RzLkdhbWVPYmplY3RbXSA9IFtdO1xuICBwcml2YXRlIHZpbmVHcmFwaGljcyE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBtb3ZpbmdQbGF0Zm9ybVZpc3VhbHMgPSBuZXcgTWFwPHN0cmluZywgUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcj4oKTtcbiAgcHJpdmF0ZSBtb3ZpbmdQbGF0Zm9ybURlZnMgPSBuZXcgTWFwPHN0cmluZywgUGxhdGZvcm1EZWY+KCk7XG4gIHByaXZhdGUgaGF6YXJkVmlzdWFscyA9IG5ldyBNYXA8c3RyaW5nLCBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyPigpO1xuICBwcml2YXRlIG1vbmtleVNwcml0ZSE6IFBoYXNlci5HYW1lT2JqZWN0cy5TcHJpdGU7XG4gIHByaXZhdGUgY2hlY2twb2ludFNwcml0ZXMgPSBuZXcgTWFwPHN0cmluZywgUGhhc2VyLkdhbWVPYmplY3RzLlNwcml0ZT4oKTtcbiAgcHJpdmF0ZSBiYW5hbmFWaXN1YWxzID0gbmV3IE1hcDxzdHJpbmcsIFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZSB8IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI+KCk7XG4gIHByaXZhdGUgc2hyaW5lU3ByaXRlITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIHNocmluZUdsb3chOiBQaGFzZXIuR2FtZU9iamVjdHMuQXJjO1xuICBwcml2YXRlIHRlbXBsZVJld2FyZEJhbmFuYTogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lciB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGR1c3RFbWl0dGVyITogUGhhc2VyLkdhbWVPYmplY3RzLlBhcnRpY2xlcy5QYXJ0aWNsZUVtaXR0ZXI7XG4gIHByaXZhdGUgZ29sZEVtaXR0ZXIhOiBQaGFzZXIuR2FtZU9iamVjdHMuUGFydGljbGVzLlBhcnRpY2xlRW1pdHRlcjtcblxuICAvLyBJbnB1dCBzdGF0ZVxuICBwcml2YXRlIGtleXMhOiB7XG4gICAgYTogUGhhc2VyLklucHV0LktleWJvYXJkLktleTtcbiAgICBkOiBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5O1xuICAgIHc6IFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXk7XG4gICAgcjogUGhhc2VyLklucHV0LktleWJvYXJkLktleTtcbiAgICBzcGFjZTogUGhhc2VyLklucHV0LktleWJvYXJkLktleTtcbiAgICBsZWZ0OiBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5O1xuICAgIHJpZ2h0OiBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5O1xuICAgIHVwOiBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5O1xuICB9O1xuICBwcml2YXRlIHByZXZHYW1lcGFkSnVtcCA9IGZhbHNlO1xuXG4gIC8vIEV4dGVybmFsIHRvdWNoIGNvbnRyb2xzIChmcm9tIEhUTUwgdG91Y2ggYnV0dG9ucylcbiAgcHVibGljIHRvdWNoTW92ZVggPSAwO1xuICBwcml2YXRlIHRvdWNoSnVtcFF1ZXVlZCA9IGZhbHNlO1xuICBwcml2YXRlIHRvdWNoSnVtcEhlbGQgPSBmYWxzZTtcblxuICAvLyBDYW1lcmEgdHJhY2tpbmdcbiAgcHJpdmF0ZSBjYW1UYXJnZXRYID0gNjAwO1xuICBwcml2YXRlIGNhbVRhcmdldFkgPSAtMTIwO1xuICBwcml2YXRlIGxhc3RIdWRFbWl0ID0gMDtcbiAgcHJpdmF0ZSBib3VuZFJlc2l6ZSE6IChnYW1lU2l6ZTogUGhhc2VyLlN0cnVjdHMuU2l6ZSkgPT4gdm9pZDtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcih7IGtleTogJ0dhbWVTY2VuZScgfSk7XG4gIH1cblxuICBwdWJsaWMgc2V0QXVkaW8oYXVkaW86IEdhbWVBdWRpbyk6IHZvaWQge1xuICAgIHRoaXMuYXVkaW8gPSBhdWRpbztcbiAgfVxuXG4gIHB1YmxpYyBnZXRDdXJyZW50TGV2ZWxJZCgpOiBudW1iZXIge1xuICAgIHJldHVybiB0aGlzLmN1cnJlbnRMZXZlbElkO1xuICB9XG5cbiAgcHVibGljIHByZWxvYWQoKTogdm9pZCB7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdiZ19qdW5nbGUnLCAnYXNzZXRzL2JhY2tncm91bmRzL2p1bmdsZV9jYW5vcHkucG5nJyk7XG4gICAgdGhpcy5sb2FkLnNwcml0ZXNoZWV0KCdtb25rZXknLCAnYXNzZXRzL3Nwcml0ZXMvbW9ua2V5X3NoZWV0XzR4MS5wbmcnLCB7XG4gICAgICBmcmFtZVdpZHRoOiA1MTIsXG4gICAgICBmcmFtZUhlaWdodDogNTEyLFxuICAgIH0pO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnc3RvbmVfbW9zc3knLCAnYXNzZXRzL3Nwcml0ZXMvc3RvbmVfbW9zc3kucG5nJyk7XG4gICAgdGhpcy5sb2FkLnNwcml0ZXNoZWV0KCdzdG9uZV9jcmFja2VkJywgJ2Fzc2V0cy9zcHJpdGVzL3N0b25lX2NyYWNrZWRfc2hlZXRfMngxLnBuZycsIHtcbiAgICAgIGZyYW1lV2lkdGg6IDUxMixcbiAgICAgIGZyYW1lSGVpZ2h0OiA1MTIsXG4gICAgfSk7XG4gICAgdGhpcy5sb2FkLnNwcml0ZXNoZWV0KCdjaGVja3BvaW50JywgJ2Fzc2V0cy9zcHJpdGVzL2NoZWNrcG9pbnRfc2hlZXRfMngxLnBuZycsIHtcbiAgICAgIGZyYW1lV2lkdGg6IDUxMixcbiAgICAgIGZyYW1lSGVpZ2h0OiA1MTIsXG4gICAgfSk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdnb2xkZW5fc2hyaW5lJywgJ2Fzc2V0cy9zcHJpdGVzL2dvbGRlbl9zaHJpbmUucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdiYW5hbmEnLCAnYXNzZXRzL3Nwcml0ZXMvYmFuYW5hLnBuZycpO1xuICB9XG5cbiAgcHVibGljIGNyZWF0ZSgpOiB2b2lkIHtcbiAgICB0aGlzLmxldmVsID0gZ2V0TGV2ZWxEYXRhKHRoaXMuY3VycmVudExldmVsSWQpO1xuICAgIHRoaXMudG90YWxCYW5hbmFDb3VudCA9IHRoaXMubGV2ZWwuYmFuYW5hcy5yZWR1Y2UoKHN1bSwgYikgPT4gc3VtICsgKGIudmFsdWUgPz8gMSksIDApO1xuICAgIHRoaXMucmVzZXRSdW5EYXRhKCk7XG4gICAgdGhpcy5lbnN1cmVQYXJ0aWNsZVRleHR1cmVzKCk7XG5cbiAgICAvLyBGaXhlZCBiYWNrZ3JvdW5kIGxheWVyXG4gICAgdGhpcy5iZ0ltYWdlID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwgJ2JnX2p1bmdsZScpLnNldE9yaWdpbigwLjUsIDAuNSkuc2V0U2Nyb2xsRmFjdG9yKDApLnNldERlcHRoKC0yMCk7XG4gICAgaWYgKHRoaXMubGV2ZWwuYmdUaW50ICYmIHRoaXMubGV2ZWwuYmdUaW50ICE9PSAweGZmZmZmZikge1xuICAgICAgdGhpcy5iZ0ltYWdlLnNldFRpbnQodGhpcy5sZXZlbC5iZ1RpbnQpO1xuICAgIH1cblxuICAgIC8vIER5bmFtaWMgZ3JhcGhpY3MgbGF5ZXIgZm9yIGhhbmdpbmcgdmluZSByb3BlcyBhbmQgaGF6YXJkIHRyYWNrc1xuICAgIHRoaXMudmluZUdyYXBoaWNzID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCg0KTtcblxuICAgIC8vIFBsYXRmb3Jtcywgd2FsbHMsIGNoZWNrcG9pbnRzLCBzaHJpbmUsIGhhemFyZHMsIGFuZCBiYW5hbmFzXG4gICAgdGhpcy5idWlsZFdvcmxkVmlzdWFscygpO1xuXG4gICAgLy8gTW9ua2V5IHNwcml0ZSAoNTEyeDUxMiBjZWxsLCBmZWV0IG5lYXIgYm90dG9tIHk9NTA4IC0+IG9yaWdpbiAwLjUsIDAuOTkpXG4gICAgdGhpcy5tb25rZXlTcHJpdGUgPSB0aGlzLmFkZFxuICAgICAgLnNwcml0ZSh0aGlzLm1vbmtleS54LCB0aGlzLm1vbmtleS55LCAnbW9ua2V5JywgMClcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjk5KVxuICAgICAgLnNldFNjYWxlKDAuMjU1KVxuICAgICAgLnNldERlcHRoKDIwKTtcblxuICAgIC8vIFBhcnRpY2xlIGVtaXR0ZXJzXG4gICAgdGhpcy5kdXN0RW1pdHRlciA9IHRoaXMuYWRkXG4gICAgICAucGFydGljbGVzKDAsIDAsICdweF9kdXN0Jywge1xuICAgICAgICBzcGVlZDogeyBtaW46IDQwLCBtYXg6IDE3MCB9LFxuICAgICAgICBhbmdsZTogeyBtaW46IDAsIG1heDogMzYwIH0sXG4gICAgICAgIHNjYWxlOiB7IHN0YXJ0OiAwLjg1LCBlbmQ6IDAuMSB9LFxuICAgICAgICBhbHBoYTogeyBzdGFydDogMC44MiwgZW5kOiAwIH0sXG4gICAgICAgIGxpZmVzcGFuOiB7IG1pbjogMjQwLCBtYXg6IDQ2MCB9LFxuICAgICAgICBncmF2aXR5WTogMTYwLFxuICAgICAgICBlbWl0dGluZzogZmFsc2UsXG4gICAgICB9KVxuICAgICAgLnNldERlcHRoKDI1KTtcblxuICAgIHRoaXMuZ29sZEVtaXR0ZXIgPSB0aGlzLmFkZFxuICAgICAgLnBhcnRpY2xlcygwLCAwLCAncHhfZ29sZCcsIHtcbiAgICAgICAgc3BlZWQ6IHsgbWluOiA2NSwgbWF4OiAyNjAgfSxcbiAgICAgICAgYW5nbGU6IHsgbWluOiAwLCBtYXg6IDM2MCB9LFxuICAgICAgICBzY2FsZTogeyBzdGFydDogMS4wNSwgZW5kOiAwIH0sXG4gICAgICAgIGFscGhhOiB7IHN0YXJ0OiAxLCBlbmQ6IDAgfSxcbiAgICAgICAgbGlmZXNwYW46IHsgbWluOiAzODAsIG1heDogNzYwIH0sXG4gICAgICAgIGdyYXZpdHlZOiAxMjAsXG4gICAgICAgIGVtaXR0aW5nOiBmYWxzZSxcbiAgICAgIH0pXG4gICAgICAuc2V0RGVwdGgoMjcpO1xuXG4gICAgLy8gSW5wdXQgc2V0dXBcbiAgICB0aGlzLnNldHVwSW5wdXRzKCk7XG5cbiAgICAvLyBDYW1lcmEgc2V0dXBcbiAgICB0aGlzLmNhbVRhcmdldFggPSB0aGlzLm1vbmtleS54O1xuICAgIHRoaXMuY2FtVGFyZ2V0WSA9IHRoaXMubW9ua2V5LnkgLSAxMTA7XG4gICAgdGhpcy5jYW1lcmFzLm1haW4uY2VudGVyT24odGhpcy5jYW1UYXJnZXRYLCB0aGlzLmNhbVRhcmdldFkpO1xuXG4gICAgLy8gUmVzcG9uc2l2ZSByZXNpemUgaGFuZGxlclxuICAgIHRoaXMuYm91bmRSZXNpemUgPSAoc2l6ZTogUGhhc2VyLlN0cnVjdHMuU2l6ZSkgPT4gdGhpcy5oYW5kbGVSZXNpemUoc2l6ZS53aWR0aCwgc2l6ZS5oZWlnaHQpO1xuICAgIHRoaXMuaGFuZGxlUmVzaXplKHRoaXMuc2NhbGUud2lkdGgsIHRoaXMuc2NhbGUuaGVpZ2h0KTtcbiAgICB0aGlzLnNjYWxlLm9uKCdyZXNpemUnLCB0aGlzLmJvdW5kUmVzaXplKTtcblxuICAgIHRoaXMuZXZlbnRzLm9uY2UoJ3NodXRkb3duJywgKCkgPT4ge1xuICAgICAgdGhpcy5zY2FsZS5vZmYoJ3Jlc2l6ZScsIHRoaXMuYm91bmRSZXNpemUpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5zeW5jVmlzdWFscygwKTtcbiAgICB0aGlzLmVtaXRIdWQodHJ1ZSk7XG4gICAgdGhpcy5idXMuZW1pdCgncmVhZHknKTtcbiAgfVxuXG4gIHByaXZhdGUgZW5zdXJlUGFydGljbGVUZXh0dXJlcygpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMudGV4dHVyZXMuZXhpc3RzKCdweF9kdXN0JykpIHtcbiAgICAgIGNvbnN0IGcgPSB0aGlzLm1ha2UuZ3JhcGhpY3MoeyB4OiAwLCB5OiAwIH0pO1xuICAgICAgZy5maWxsU3R5bGUoMHhmNWU1YzQsIDEpO1xuICAgICAgZy5maWxsQ2lyY2xlKDgsIDgsIDgpO1xuICAgICAgZy5nZW5lcmF0ZVRleHR1cmUoJ3B4X2R1c3QnLCAxNiwgMTYpO1xuICAgICAgZy5kZXN0cm95KCk7XG4gICAgfVxuICAgIGlmICghdGhpcy50ZXh0dXJlcy5leGlzdHMoJ3B4X2dvbGQnKSkge1xuICAgICAgY29uc3QgZyA9IHRoaXMubWFrZS5ncmFwaGljcyh7IHg6IDAsIHk6IDAgfSk7XG4gICAgICBnLmZpbGxTdHlsZSgweGZmZTA0YSwgMSk7XG4gICAgICBnLmZpbGxDaXJjbGUoNywgNywgNyk7XG4gICAgICBnLmZpbGxTdHlsZSgweGZmZmZmZiwgMC44NSk7XG4gICAgICBnLmZpbGxDaXJjbGUoNSwgNSwgMi41KTtcbiAgICAgIGcuZ2VuZXJhdGVUZXh0dXJlKCdweF9nb2xkJywgMTQsIDE0KTtcbiAgICAgIGcuZGVzdHJveSgpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgY2xlYXJXb3JsZFZpc3VhbHMoKTogdm9pZCB7XG4gICAgZm9yIChjb25zdCBvYmogb2YgdGhpcy53b3JsZE9iamVjdHMpIHtcbiAgICAgIGlmIChvYmogJiYgb2JqLnNjZW5lKSB7XG4gICAgICAgIG9iai5kZXN0cm95KCk7XG4gICAgICB9XG4gICAgfVxuICAgIHRoaXMud29ybGRPYmplY3RzID0gW107XG4gICAgdGhpcy5jaGVja3BvaW50U3ByaXRlcy5jbGVhcigpO1xuICAgIHRoaXMuYmFuYW5hVmlzdWFscy5jbGVhcigpO1xuICAgIHRoaXMubW92aW5nUGxhdGZvcm1WaXN1YWxzLmNsZWFyKCk7XG4gICAgdGhpcy5tb3ZpbmdQbGF0Zm9ybURlZnMuY2xlYXIoKTtcbiAgICB0aGlzLmhhemFyZFZpc3VhbHMuY2xlYXIoKTtcbiAgICB0aGlzLnRlbXBsZVJld2FyZEJhbmFuYSA9IG51bGw7XG4gICAgdGhpcy52aW5lR3JhcGhpY3M/LmNsZWFyKCk7XG4gIH1cblxuICBwcml2YXRlIHRyYWNrV29ybGRPYmo8VCBleHRlbmRzIFBoYXNlci5HYW1lT2JqZWN0cy5HYW1lT2JqZWN0PihvYmo6IFQpOiBUIHtcbiAgICB0aGlzLndvcmxkT2JqZWN0cy5wdXNoKG9iaik7XG4gICAgcmV0dXJuIG9iajtcbiAgfVxuXG4gIHByaXZhdGUgYnVpbGRXb3JsZFZpc3VhbHMoKTogdm9pZCB7XG4gICAgdGhpcy5jbGVhcldvcmxkVmlzdWFscygpO1xuXG4gICAgLy8gVXBkYXRlIGJhY2tncm91bmQgdGludCBzdWJ0bHkgcGVyIGxldmVsIHRoZW1lXG4gICAgaWYgKHRoaXMuYmdJbWFnZSkge1xuICAgICAgaWYgKHRoaXMubGV2ZWwuYmdUaW50ICYmIHRoaXMubGV2ZWwuYmdUaW50ICE9PSAweGZmZmZmZikge1xuICAgICAgICB0aGlzLmJnSW1hZ2Uuc2V0VGludCh0aGlzLmxldmVsLmJnVGludCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLmJnSW1hZ2UuY2xlYXJUaW50KCk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gU29saWQgbW9zc3kgc3RvbmUgcGxhdGZvcm1zLCBuYXJyb3cgcGlsbGFycywgdGVtcGxlIHRlcnJhY2VzICYgbW92aW5nIHZpbmVzXG4gICAgZm9yIChjb25zdCBwIG9mIHRoaXMubGV2ZWwucGxhdGZvcm1zKSB7XG4gICAgICBpZiAocC5tb3ZlKSB7XG4gICAgICAgIC8vIE1vdmluZyB2aW5lIG9yIG1vdmluZyBwbGF0Zm9ybSBjb250YWluZXJcbiAgICAgICAgY29uc3QgY29udGFpbmVyID0gdGhpcy50cmFja1dvcmxkT2JqKHRoaXMuYWRkLmNvbnRhaW5lcihwLngsIHAueSkuc2V0RGVwdGgoNykpO1xuICAgICAgICBjb25zdCBzZWdDb3VudCA9IE1hdGgubWF4KDEsIE1hdGgucm91bmQocC53IC8gOTUpKTtcbiAgICAgICAgY29uc3Qgc2VnVyA9IHAudyAvIHNlZ0NvdW50O1xuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHNlZ0NvdW50OyBpKyspIHtcbiAgICAgICAgICBjb25zdCBpbWcgPSB0aGlzLmFkZFxuICAgICAgICAgICAgLmltYWdlKHNlZ1cgKiBpICsgc2VnVyAvIDIsIHAuaCAvIDIgLSAyLCAnc3RvbmVfbW9zc3knKVxuICAgICAgICAgICAgLnNldERpc3BsYXlTaXplKHNlZ1cgKiAxLjE1LCBwLmggKiAxLjM1KTtcbiAgICAgICAgICBpZiAocC5zdHlsZSA9PT0gJ3ZpbmUnKSB7XG4gICAgICAgICAgICBpbWcuc2V0VGludCgweDdiZTA2Yik7XG4gICAgICAgICAgfVxuICAgICAgICAgIGNvbnRhaW5lci5hZGQoaW1nKTtcbiAgICAgICAgfVxuICAgICAgICAvLyBBZGQgbHVzaCBsZWFmIGFjY2VudHMgYWxvbmcgdmluZSBwbGF0Zm9ybVxuICAgICAgICBpZiAocC5zdHlsZSA9PT0gJ3ZpbmUnKSB7XG4gICAgICAgICAgY29uc3QgbGVhZlN0cmlwID0gdGhpcy5hZGQucmVjdGFuZ2xlKHAudyAvIDIsIHAuaCAtIDIsIHAudyAqIDAuOTIsIDYsIDB4MmY4YTM2LCAwLjkpO1xuICAgICAgICAgIGNvbnRhaW5lci5hZGQobGVhZlN0cmlwKTtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLm1vdmluZ1BsYXRmb3JtVmlzdWFscy5zZXQocC5pZCwgY29udGFpbmVyKTtcbiAgICAgICAgdGhpcy5tb3ZpbmdQbGF0Zm9ybURlZnMuc2V0KHAuaWQsIHApO1xuICAgICAgfSBlbHNlIGlmIChwLmlzV2FsbCkge1xuICAgICAgICBjb25zdCB0aWxlSCA9IE1hdGgubWluKDk2LCBwLncgKiAxLjE1KTtcbiAgICAgICAgY29uc3QgY291bnQgPSBNYXRoLm1heCgxLCBNYXRoLmNlaWwocC5oIC8gdGlsZUgpKTtcbiAgICAgICAgY29uc3Qgc2VnSCA9IHAuaCAvIGNvdW50O1xuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IGNvdW50OyBpKyspIHtcbiAgICAgICAgICBjb25zdCBpbWcgPSB0aGlzLnRyYWNrV29ybGRPYmooXG4gICAgICAgICAgICB0aGlzLmFkZFxuICAgICAgICAgICAgICAuaW1hZ2UocC54ICsgcC53IC8gMiwgcC55ICsgc2VnSCAqIGkgKyBzZWdIIC8gMiwgJ3N0b25lX21vc3N5JylcbiAgICAgICAgICAgICAgLnNldERpc3BsYXlTaXplKHAudyAqIDEuMTQsIHNlZ0ggKiAxLjE4KVxuICAgICAgICAgICAgICAuc2V0RGVwdGgoNSksXG4gICAgICAgICAgKTtcbiAgICAgICAgICBpZiAoaSA+IDApIHtcbiAgICAgICAgICAgIGltZy5zZXRUaW50KDB4ZDhjM2E1KTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSBpZiAocC5zdHlsZSA9PT0gJ3BpbGxhcicpIHtcbiAgICAgICAgLy8gVGFsbCBvciBuYXJyb3cgYW5jaWVudCBydWluIHBpbGxhclxuICAgICAgICBjb25zdCB0aWxlSCA9IE1hdGgubWluKDg0LCBwLmgpO1xuICAgICAgICBjb25zdCByb3dzID0gTWF0aC5tYXgoMSwgTWF0aC5jZWlsKHAuaCAvIHRpbGVIKSk7XG4gICAgICAgIGNvbnN0IHNlZ0ggPSBwLmggLyByb3dzO1xuICAgICAgICBmb3IgKGxldCByID0gMDsgciA8IHJvd3M7IHIrKykge1xuICAgICAgICAgIGNvbnN0IGltZyA9IHRoaXMudHJhY2tXb3JsZE9iaihcbiAgICAgICAgICAgIHRoaXMuYWRkXG4gICAgICAgICAgICAgIC5pbWFnZShwLnggKyBwLncgLyAyLCBwLnkgKyBzZWdIICogciArIHNlZ0ggLyAyIC0gMiwgJ3N0b25lX21vc3N5JylcbiAgICAgICAgICAgICAgLnNldERpc3BsYXlTaXplKHAudyAqIDEuMTIsIHNlZ0ggKiAxLjIpXG4gICAgICAgICAgICAgIC5zZXREZXB0aCg2KSxcbiAgICAgICAgICApO1xuICAgICAgICAgIGlmIChyID4gMCkge1xuICAgICAgICAgICAgaW1nLnNldFRpbnQoMHhjYWI1OTYpO1xuICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBpbWcuc2V0VGludCgweGYyZTJjNCk7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBjb25zdCBzZWdUYXJnZXQgPSAxNjA7XG4gICAgICAgIGNvbnN0IGNvdW50ID0gTWF0aC5tYXgoMSwgTWF0aC5yb3VuZChwLncgLyBzZWdUYXJnZXQpKTtcbiAgICAgICAgY29uc3Qgc2VnVyA9IHAudyAvIGNvdW50O1xuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IGNvdW50OyBpKyspIHtcbiAgICAgICAgICBjb25zdCBpbWcgPSB0aGlzLnRyYWNrV29ybGRPYmooXG4gICAgICAgICAgICB0aGlzLmFkZFxuICAgICAgICAgICAgICAuaW1hZ2UocC54ICsgc2VnVyAqIGkgKyBzZWdXIC8gMiwgcC55ICsgcC5oIC8gMiAtIDIsICdzdG9uZV9tb3NzeScpXG4gICAgICAgICAgICAgIC5zZXREaXNwbGF5U2l6ZShzZWdXICogMS4xMywgcC5oICogMS4yKVxuICAgICAgICAgICAgICAuc2V0RGVwdGgoNiksXG4gICAgICAgICAgKTtcbiAgICAgICAgICBpZiAocC5zdHlsZSA9PT0gJ3RlbXBsZScpIHtcbiAgICAgICAgICAgIGltZy5zZXRUaW50KDB4ZmZlNGEzKTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBNb3Zpbmcgc3RvbmUgZ3VhcmRpYW4gaGF6YXJkc1xuICAgIGZvciAoY29uc3QgaCBvZiB0aGlzLmxldmVsLmhhemFyZHMpIHtcbiAgICAgIGNvbnN0IGNvbnRhaW5lciA9IHRoaXMudHJhY2tXb3JsZE9iaih0aGlzLmFkZC5jb250YWluZXIoaC54ICsgaC53IC8gMiwgaC55ICsgaC5oIC8gMikuc2V0RGVwdGgoMTQpKTtcbiAgICAgIGNvbnN0IGF1cmEgPSB0aGlzLmFkZC5jaXJjbGUoMCwgMCwgTWF0aC5tYXgoaC53LCBoLmgpICogMC42OCwgMHhmZjRjMjksIDAuMjgpO1xuICAgICAgY29uc3Qgc3AgPSB0aGlzLmFkZFxuICAgICAgICAuc3ByaXRlKDAsIDAsICdzdG9uZV9jcmFja2VkJywgMSlcbiAgICAgICAgLnNldERpc3BsYXlTaXplKGgudyAqIDEuMjUsIGguaCAqIDEuMjUpXG4gICAgICAgIC5zZXRUaW50KDB4ZmY5ZTdkKTtcbiAgICAgIGNvbnN0IGNvcmUgPSB0aGlzLmFkZC5jaXJjbGUoMCwgMCwgNywgMHhmZmRmNTksIDAuOSk7XG4gICAgICBjb250YWluZXIuYWRkKFthdXJhLCBzcCwgY29yZV0pO1xuICAgICAgdGhpcy5oYXphcmRWaXN1YWxzLnNldChoLmlkLCBjb250YWluZXIpO1xuICAgIH1cblxuICAgIC8vIENoZWNrcG9pbnQgYnJhemllcnMgKDUxMng1MTIgY2VsbCwgYm90dG9tLWNlbnRlciBhbmNob3JlZClcbiAgICBmb3IgKGNvbnN0IGNwIG9mIHRoaXMubGV2ZWwuY2hlY2twb2ludHMpIHtcbiAgICAgIGNvbnN0IHNwID0gdGhpcy50cmFja1dvcmxkT2JqKFxuICAgICAgICB0aGlzLmFkZFxuICAgICAgICAgIC5zcHJpdGUoY3AueCwgY3AueSArIDQsICdjaGVja3BvaW50JywgMClcbiAgICAgICAgICAuc2V0T3JpZ2luKDAuNSwgMC45OSlcbiAgICAgICAgICAuc2V0U2NhbGUoMC4zNilcbiAgICAgICAgICAuc2V0RGVwdGgoOSksXG4gICAgICApO1xuICAgICAgdGhpcy5jaGVja3BvaW50U3ByaXRlcy5zZXQoY3AuaWQsIHNwKTtcbiAgICB9XG5cbiAgICAvLyBBbmNpZW50IEp1bmdsZSBUZW1wbGUgYXJjaGl0ZWN0dXJlIG9uIExldmVsIDUgU3VtbWl0IVxuICAgIGlmICh0aGlzLmxldmVsLmhhc1RlbXBsZSkge1xuICAgICAgY29uc3Qgc3ggPSB0aGlzLmxldmVsLnNocmluZS54O1xuICAgICAgY29uc3Qgc3kgPSB0aGlzLmxldmVsLnNocmluZS55O1xuICAgICAgLy8gQmFjayB0ZW1wbGUgZ2xvdyBhcmNoXG4gICAgICB0aGlzLnRyYWNrV29ybGRPYmoodGhpcy5hZGQucmVjdGFuZ2xlKHN4LCBzeSAtIDE0MCwgMzkwLCAyODAsIDB4M2IyNDEwLCAwLjU1KS5zZXREZXB0aCg0KSk7XG4gICAgICB0aGlzLnRyYWNrV29ybGRPYmoodGhpcy5hZGQucmVjdGFuZ2xlKHN4LCBzeSAtIDE0NSwgMzQwLCAyNTAsIDB4ZmZkNDQ3LCAwLjEyKS5zZXREZXB0aCg0KSk7XG4gICAgICAvLyBMZWZ0ICYgUmlnaHQgY2FydmVkIHRlbXBsZSBwaWxsYXJzXG4gICAgICBmb3IgKGNvbnN0IG9mZnNldFggb2YgWy0xODUsIDE4NV0pIHtcbiAgICAgICAgZm9yIChsZXQgcm93ID0gMDsgcm93IDwgNDsgcm93KyspIHtcbiAgICAgICAgICB0aGlzLnRyYWNrV29ybGRPYmooXG4gICAgICAgICAgICB0aGlzLmFkZFxuICAgICAgICAgICAgICAuaW1hZ2Uoc3ggKyBvZmZzZXRYLCBzeSAtIDM1IC0gcm93ICogNjQsICdzdG9uZV9tb3NzeScpXG4gICAgICAgICAgICAgIC5zZXREaXNwbGF5U2l6ZSg2NiwgNzQpXG4gICAgICAgICAgICAgIC5zZXRUaW50KDB4ZjVkNDkxKVxuICAgICAgICAgICAgICAuc2V0RGVwdGgoNyksXG4gICAgICAgICAgKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgLy8gVGVtcGxlIHN0b25lIHJvb2YgbGludGVsXG4gICAgICBmb3IgKGxldCBpID0gLTI7IGkgPD0gMjsgaSsrKSB7XG4gICAgICAgIHRoaXMudHJhY2tXb3JsZE9iaihcbiAgICAgICAgICB0aGlzLmFkZFxuICAgICAgICAgICAgLmltYWdlKHN4ICsgaSAqIDg2LCBzeSAtIDI4NSwgJ3N0b25lX21vc3N5JylcbiAgICAgICAgICAgIC5zZXREaXNwbGF5U2l6ZSgxMDIsIDU2KVxuICAgICAgICAgICAgLnNldFRpbnQoMHhmZmRmOGUpXG4gICAgICAgICAgICAuc2V0RGVwdGgoOCksXG4gICAgICAgICk7XG4gICAgICB9XG4gICAgICAvLyBSYWRpYW50IEdvbGRlbiBCYW5hbmEgUmV3YXJkIGZsb2F0aW5nIGFib3ZlIHRoZSB0ZW1wbGUgc2hyaW5lIVxuICAgICAgY29uc3QgcmV3YXJkQXVyYSA9IHRoaXMuYWRkLmNpcmNsZSgwLCAwLCA0NCwgMHhmZmU0NWUsIDAuMzYpO1xuICAgICAgY29uc3QgcmV3YXJkSGFsbyA9IHRoaXMuYWRkLmNpcmNsZSgwLCAwLCAyOCwgMHhmZmZmZmYsIDAuMzUpO1xuICAgICAgY29uc3QgcmV3YXJkQmFuYW5hID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwgJ2JhbmFuYScpLnNldFNjYWxlKDAuMjgpLnNldFRpbnQoMHhmZmY1YTgpO1xuICAgICAgdGhpcy50ZW1wbGVSZXdhcmRCYW5hbmEgPSB0aGlzLnRyYWNrV29ybGRPYmooXG4gICAgICAgIHRoaXMuYWRkLmNvbnRhaW5lcihzeCwgc3kgLSAyMDUsIFtyZXdhcmRBdXJhLCByZXdhcmRIYWxvLCByZXdhcmRCYW5hbmFdKS5zZXREZXB0aCgxNSksXG4gICAgICApO1xuICAgIH1cblxuICAgIC8vIEdvbGRlbiBCYW5hbmEgU2hyaW5lIGF0IHRoZSBzdW1taXRcbiAgICB0aGlzLnNocmluZUdsb3cgPSB0aGlzLnRyYWNrV29ybGRPYmooXG4gICAgICB0aGlzLmFkZC5jaXJjbGUodGhpcy5sZXZlbC5zaHJpbmUueCwgdGhpcy5sZXZlbC5zaHJpbmUueSAtIDEwMCwgOTYsIDB4ZmZkZjU5LCAwLjI0KS5zZXREZXB0aCg4KSxcbiAgICApO1xuICAgIHRoaXMuc2hyaW5lU3ByaXRlID0gdGhpcy50cmFja1dvcmxkT2JqKFxuICAgICAgdGhpcy5hZGRcbiAgICAgICAgLmltYWdlKHRoaXMubGV2ZWwuc2hyaW5lLngsIHRoaXMubGV2ZWwuc2hyaW5lLnkgKyA2LCAnZ29sZGVuX3NocmluZScpXG4gICAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjk4NSlcbiAgICAgICAgLnNldFNjYWxlKDAuNDYpXG4gICAgICAgIC5zZXREZXB0aCgxMSksXG4gICAgKTtcblxuICAgIC8vIENvbGxlY3RpYmxlIEJhbmFuYXMgJiBCb251cyBCYW5hbmEgQnVuY2hlc1xuICAgIGZvciAoY29uc3QgYiBvZiB0aGlzLmxldmVsLmJhbmFuYXMpIHtcbiAgICAgIGlmIChiLmlzQnVuY2gpIHtcbiAgICAgICAgY29uc3QgZ2xvd0NvbG9yID0gYi5pc0hpZGRlbiA/IDB4ODBmZmVhIDogMHhmZmUyNTk7XG4gICAgICAgIGNvbnN0IGdsb3cgPSB0aGlzLmFkZC5jaXJjbGUoMCwgMCwgYi5pc0hpZGRlbiA/IDM4IDogMzIsIGdsb3dDb2xvciwgMC4zKTtcbiAgICAgICAgY29uc3QgbGVmdEIgPSB0aGlzLmFkZC5pbWFnZSgtMTIsIDMsICdiYW5hbmEnKS5zZXRTY2FsZSgwLjE2NSkuc2V0QW5nbGUoLTIyKTtcbiAgICAgICAgY29uc3QgcmlnaHRCID0gdGhpcy5hZGQuaW1hZ2UoMTIsIDMsICdiYW5hbmEnKS5zZXRTY2FsZSgwLjE2NSkuc2V0QW5nbGUoMjIpO1xuICAgICAgICBjb25zdCBjZW50ZXJCID0gdGhpcy5hZGQuaW1hZ2UoMCwgLTMsICdiYW5hbmEnKS5zZXRTY2FsZSgwLjE4NSk7XG4gICAgICAgIGNvbnN0IGNvbnRhaW5lciA9IHRoaXMudHJhY2tXb3JsZE9iaihcbiAgICAgICAgICB0aGlzLmFkZC5jb250YWluZXIoYi54LCBiLnksIFtnbG93LCBsZWZ0QiwgcmlnaHRCLCBjZW50ZXJCXSkuc2V0RGVwdGgoMTMpLFxuICAgICAgICApO1xuICAgICAgICB0aGlzLmJhbmFuYVZpc3VhbHMuc2V0KGIuaWQsIGNvbnRhaW5lcik7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBjb25zdCBzcCA9IHRoaXMudHJhY2tXb3JsZE9iaihcbiAgICAgICAgICB0aGlzLmFkZC5pbWFnZShiLngsIGIueSwgJ2JhbmFuYScpLnNldE9yaWdpbigwLjUsIDAuNSkuc2V0U2NhbGUoMC4xNzUpLnNldERlcHRoKDEyKSxcbiAgICAgICAgKTtcbiAgICAgICAgdGhpcy5iYW5hbmFWaXN1YWxzLnNldChiLmlkLCBzcCk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzZXR1cElucHV0cygpOiB2b2lkIHtcbiAgICBjb25zdCBrYiA9IHRoaXMuaW5wdXQua2V5Ym9hcmQ7XG4gICAgaWYgKGtiKSB7XG4gICAgICB0aGlzLmtleXMgPSB7XG4gICAgICAgIGE6IGtiLmFkZEtleShQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5Q29kZXMuQSksXG4gICAgICAgIGQ6IGtiLmFkZEtleShQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5Q29kZXMuRCksXG4gICAgICAgIHc6IGtiLmFkZEtleShQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5Q29kZXMuVyksXG4gICAgICAgIHI6IGtiLmFkZEtleShQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5Q29kZXMuUiksXG4gICAgICAgIHNwYWNlOiBrYi5hZGRLZXkoUGhhc2VyLklucHV0LktleWJvYXJkLktleUNvZGVzLlNQQUNFKSxcbiAgICAgICAgbGVmdDoga2IuYWRkS2V5KFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXlDb2Rlcy5MRUZUKSxcbiAgICAgICAgcmlnaHQ6IGtiLmFkZEtleShQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5Q29kZXMuUklHSFQpLFxuICAgICAgICB1cDoga2IuYWRkS2V5KFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXlDb2Rlcy5VUCksXG4gICAgICB9O1xuICAgIH1cblxuICAgIC8vIFVubG9jayBhdWRpbyBvbiBhbnkgcG9pbnRlciB0YXAgb24gdGhlIGNhbnZhc1xuICAgIHRoaXMuaW5wdXQub24oJ3BvaW50ZXJkb3duJywgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMuc2NyZWVuTW9kZSA9PT0gJ3BsYXlpbmcnKSB7XG4gICAgICAgIHRoaXMuYXVkaW8/LnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIGhhbmRsZVJlc2l6ZSh3aWR0aDogbnVtYmVyLCBoZWlnaHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGNhbSA9IHRoaXMuY2FtZXJhcz8ubWFpbjtcbiAgICBpZiAoIWNhbSkgcmV0dXJuO1xuXG4gICAgY29uc3QgaXNQb3J0cmFpdCA9IGhlaWdodCA+IHdpZHRoO1xuICAgIGNvbnN0IGRlc2lyZWRTcGFuID0gaXNQb3J0cmFpdCA/IDY4MCA6IDEwNjA7XG4gICAgY29uc3Qgem9vbSA9IFBoYXNlci5NYXRoLkNsYW1wKHdpZHRoIC8gZGVzaXJlZFNwYW4sIDAuNTIsIDEuMTgpO1xuICAgIGNhbS5zZXRab29tKHpvb20pO1xuXG4gICAgaWYgKHRoaXMuYmdJbWFnZSkge1xuICAgICAgdGhpcy5iZ0ltYWdlLnNldFBvc2l0aW9uKHdpZHRoIC8gMiwgaGVpZ2h0IC8gMik7XG4gICAgICBjb25zdCBzY2FsZVggPSB3aWR0aCAvIHRoaXMuYmdJbWFnZS53aWR0aDtcbiAgICAgIGNvbnN0IHNjYWxlWSA9IGhlaWdodCAvIHRoaXMuYmdJbWFnZS5oZWlnaHQ7XG4gICAgICB0aGlzLmJnSW1hZ2Uuc2V0U2NhbGUoKE1hdGgubWF4KHNjYWxlWCwgc2NhbGVZKSAqIDEuMDYpIC8gem9vbSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSByZXNldFJ1bkRhdGEoKTogdm9pZCB7XG4gICAgdGhpcy5lbGFwc2VkU2VjID0gMDtcbiAgICB0aGlzLnNpbVRpbWUgPSAwO1xuICAgIHRoaXMuc2NvcmUgPSAwO1xuICAgIHRoaXMuYWN0aXZlQ2hlY2twb2ludElkeCA9IC0xO1xuICAgIHRoaXMuY29sbGVjdGVkQmFuYW5hSWRzLmNsZWFyKCk7XG4gICAgdGhpcy5jb2xsZWN0ZWRCYW5hbmFDb3VudCA9IDA7XG4gICAgdGhpcy5saXRDaGVja3BvaW50cy5jbGVhcigpO1xuICAgIHRoaXMuc2ltQWNjdW0gPSAwO1xuICAgIHRoaXMud2FsbFNsaWRlRHVzdFRpbWVyID0gMDtcbiAgICB0aGlzLmludnVsblRpbWVyID0gMDtcbiAgICB0aGlzLnRvdWNoTW92ZVggPSAwO1xuICAgIHRoaXMudG91Y2hKdW1wUXVldWVkID0gZmFsc2U7XG4gICAgdGhpcy50b3VjaEp1bXBIZWxkID0gZmFsc2U7XG4gICAgdGhpcy5tb25rZXkgPSBjcmVhdGVJbml0aWFsTW9ua2V5U3RhdGUodGhpcy5sZXZlbC5zcGF3bi54LCB0aGlzLmxldmVsLnNwYXduLnkpO1xuICAgIHRoaXMuY29sbGlkZXJzID0gYnVpbGRDb2xsaWRlcnModGhpcy5sZXZlbC5wbGF0Zm9ybXMpO1xuICAgIHRoaXMuaGF6YXJkcyA9IGJ1aWxkSGF6YXJkcyh0aGlzLmxldmVsLmhhemFyZHMpO1xuICB9XG5cbiAgcHVibGljIGxvYWRMZXZlbChsZXZlbElkOiBudW1iZXIsIGF1dG9QbGF5OiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy5jdXJyZW50TGV2ZWxJZCA9IGxldmVsSWQ7XG4gICAgdGhpcy5sZXZlbCA9IGdldExldmVsRGF0YShsZXZlbElkKTtcbiAgICB0aGlzLnRvdGFsQmFuYW5hQ291bnQgPSB0aGlzLmxldmVsLmJhbmFuYXMucmVkdWNlKChzdW0sIGIpID0+IHN1bSArIChiLnZhbHVlID8/IDEpLCAwKTtcbiAgICB0aGlzLnJlc2V0UnVuRGF0YSgpO1xuICAgIHRoaXMuYnVpbGRXb3JsZFZpc3VhbHMoKTtcblxuICAgIHRoaXMuc2NyZWVuTW9kZSA9IGF1dG9QbGF5ID8gJ3BsYXlpbmcnIDogJ3RpdGxlJztcbiAgICB0aGlzLnBhdXNlZCA9IGZhbHNlO1xuICAgIHRoaXMuY2FtVGFyZ2V0WCA9IHRoaXMubW9ua2V5Lng7XG4gICAgdGhpcy5jYW1UYXJnZXRZID0gdGhpcy5tb25rZXkueSAtIDExMDtcbiAgICB0aGlzLmNhbWVyYXMubWFpbi5jZW50ZXJPbih0aGlzLmNhbVRhcmdldFgsIHRoaXMuY2FtVGFyZ2V0WSk7XG4gICAgdGhpcy5zeW5jVmlzdWFscygwKTtcbiAgICB0aGlzLmVtaXRIdWQodHJ1ZSk7XG4gIH1cblxuICBwdWJsaWMgc2V0U2NyZWVuTW9kZShtb2RlOiBTY3JlZW5Nb2RlKTogdm9pZCB7XG4gICAgdGhpcy5zY3JlZW5Nb2RlID0gbW9kZTtcbiAgICBpZiAobW9kZSA9PT0gJ3BsYXlpbmcnKSB7XG4gICAgICB0aGlzLnBhdXNlZCA9IGZhbHNlO1xuICAgIH1cbiAgICB0aGlzLmVtaXRIdWQodHJ1ZSk7XG4gIH1cblxuICBwdWJsaWMgc3RhcnRHYW1lKGxldmVsSWQ/OiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvPy51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgIHRoaXMuYXVkaW8/LnBsYXlDbGljaygpO1xuICAgIGlmICh0eXBlb2YgbGV2ZWxJZCA9PT0gJ251bWJlcicgJiYgbGV2ZWxJZCAhPT0gdGhpcy5jdXJyZW50TGV2ZWxJZCkge1xuICAgICAgdGhpcy5sb2FkTGV2ZWwobGV2ZWxJZCwgdHJ1ZSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGlmICh0aGlzLnNjcmVlbk1vZGUgPT09ICd2aWN0b3J5Jykge1xuICAgICAgdGhpcy5yZXN0YXJ0R2FtZSgpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICB0aGlzLnNjcmVlbk1vZGUgPSAncGxheWluZyc7XG4gICAgdGhpcy5wYXVzZWQgPSBmYWxzZTtcbiAgICB0aGlzLmVtaXRIdWQodHJ1ZSk7XG4gIH1cblxuICBwdWJsaWMgcmVzdGFydEdhbWUoKTogdm9pZCB7XG4gICAgdGhpcy5hdWRpbz8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICB0aGlzLmF1ZGlvPy5wbGF5Q2xpY2soKTtcbiAgICB0aGlzLnJlc2V0UnVuRGF0YSgpO1xuXG4gICAgZm9yIChjb25zdCBjcCBvZiB0aGlzLmxldmVsLmNoZWNrcG9pbnRzKSB7XG4gICAgICBjb25zdCBzcCA9IHRoaXMuY2hlY2twb2ludFNwcml0ZXMuZ2V0KGNwLmlkKTtcbiAgICAgIGlmIChzcCkgc3Auc2V0RnJhbWUoMCk7XG4gICAgfVxuICAgIGZvciAoY29uc3QgYiBvZiB0aGlzLmxldmVsLmJhbmFuYXMpIHtcbiAgICAgIGNvbnN0IHZpcyA9IHRoaXMuYmFuYW5hVmlzdWFscy5nZXQoYi5pZCk7XG4gICAgICBpZiAodmlzKSB2aXMuc2V0VmlzaWJsZSh0cnVlKTtcbiAgICB9XG5cbiAgICB0aGlzLnNjcmVlbk1vZGUgPSAncGxheWluZyc7XG4gICAgdGhpcy5wYXVzZWQgPSBmYWxzZTtcbiAgICB0aGlzLmNhbVRhcmdldFggPSB0aGlzLm1vbmtleS54O1xuICAgIHRoaXMuY2FtVGFyZ2V0WSA9IHRoaXMubW9ua2V5LnkgLSAxMTA7XG4gICAgdGhpcy5jYW1lcmFzLm1haW4uY2VudGVyT24odGhpcy5jYW1UYXJnZXRYLCB0aGlzLmNhbVRhcmdldFkpO1xuICAgIHRoaXMuc3luY1Zpc3VhbHMoMCk7XG4gICAgdGhpcy5lbWl0SHVkKHRydWUpO1xuICB9XG5cbiAgcHVibGljIHJlc3Bhd25BdENoZWNrcG9pbnQoc2lsZW50ID0gZmFsc2UpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zY3JlZW5Nb2RlICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICBpZiAoIXNpbGVudCkge1xuICAgICAgdGhpcy5hdWRpbz8ucGxheUNsaWNrKCk7XG4gICAgfVxuICAgIGlmICh0aGlzLmFjdGl2ZUNoZWNrcG9pbnRJZHggPj0gMCkge1xuICAgICAgY29uc3QgY3AgPSB0aGlzLmxldmVsLmNoZWNrcG9pbnRzW3RoaXMuYWN0aXZlQ2hlY2twb2ludElkeF07XG4gICAgICB0aGlzLm1vbmtleS54ID0gY3AueDtcbiAgICAgIHRoaXMubW9ua2V5LnkgPSBjcC55O1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLm1vbmtleS54ID0gdGhpcy5sZXZlbC5zcGF3bi54O1xuICAgICAgdGhpcy5tb25rZXkueSA9IHRoaXMubGV2ZWwuc3Bhd24ueTtcbiAgICB9XG4gICAgdGhpcy5tb25rZXkudnggPSAwO1xuICAgIHRoaXMubW9ua2V5LnZ5ID0gMDtcbiAgICB0aGlzLm1vbmtleS53YWxsU2xpZGluZyA9IGZhbHNlO1xuICAgIHRoaXMubW9ua2V5LndhbGxEaXIgPSAwO1xuICAgIHRoaXMubW9ua2V5LnN0YW5kaW5nT25JZCA9IG51bGw7XG4gICAgdGhpcy5kdXN0RW1pdHRlci5leHBsb2RlKDEyLCB0aGlzLm1vbmtleS54LCB0aGlzLm1vbmtleS55IC0gMTYpO1xuICAgIGlmICghc2lsZW50KSB7XG4gICAgICB0aGlzLmJ1cy5lbWl0KCd0b2FzdCcsIHRoaXMuYWN0aXZlQ2hlY2twb2ludElkeCA+PSAwID8gJ1JldHVybmVkIHRvIENoZWNrcG9pbnQnIDogJ1JldHVybmVkIHRvIFN0YXJ0Jyk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHRyaWdnZXJUb3VjaEp1bXBEb3duKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnNjcmVlbk1vZGUgIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgIHRoaXMuYXVkaW8/LnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgdGhpcy50b3VjaEp1bXBRdWV1ZWQgPSB0cnVlO1xuICAgIHRoaXMudG91Y2hKdW1wSGVsZCA9IHRydWU7XG4gIH1cblxuICBwdWJsaWMgdHJpZ2dlclRvdWNoSnVtcFVwKCk6IHZvaWQge1xuICAgIHRoaXMudG91Y2hKdW1wSGVsZCA9IGZhbHNlO1xuICB9XG5cbiAgcHVibGljIHNldFBhdXNlZChwOiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy5wYXVzZWQgPSBwO1xuICB9XG5cbiAgcHVibGljIGdldFNuYXBzaG90KCk6IEh1ZFNuYXBzaG90IHtcbiAgICBjb25zdCBoZWlnaHRQeCA9IE1hdGgubWF4KDAsIHRoaXMubGV2ZWwuYmFzZVkgLSB0aGlzLm1vbmtleS55KTtcbiAgICBjb25zdCB0b3RhbFB4ID0gTWF0aC5tYXgoMSwgdGhpcy5sZXZlbC5iYXNlWSAtIHRoaXMubGV2ZWwuc3VtbWl0WSk7XG4gICAgY29uc3QgcGN0ID0gUGhhc2VyLk1hdGguQ2xhbXAoKGhlaWdodFB4IC8gdG90YWxQeCkgKiAxMDAsIDAsIDEwMCk7XG4gICAgY29uc3QgbWV0ZXJzID0gTWF0aC5yb3VuZCgocGN0IC8gMTAwKSAqIHRoaXMubGV2ZWwubWF4SGVpZ2h0TWV0ZXJzKTtcbiAgICByZXR1cm4ge1xuICAgICAgc2NyZWVuOiB0aGlzLnNjcmVlbk1vZGUsXG4gICAgICBsZXZlbElkOiB0aGlzLmxldmVsLmlkLFxuICAgICAgbGV2ZWxOYW1lOiB0aGlzLmxldmVsLm5hbWUsXG4gICAgICBoZWlnaHRNZXRlcnM6IG1ldGVycyxcbiAgICAgIHByb2dyZXNzUGN0OiBwY3QsXG4gICAgICBiYW5hbmFzOiB0aGlzLmNvbGxlY3RlZEJhbmFuYUNvdW50LFxuICAgICAgdG90YWxCYW5hbmFzOiB0aGlzLnRvdGFsQmFuYW5hQ291bnQsXG4gICAgICBlbGFwc2VkU2VjOiB0aGlzLmVsYXBzZWRTZWMsXG4gICAgICBzY29yZTogdGhpcy5zY29yZSxcbiAgICAgIGNoZWNrcG9pbnRJbmRleDogdGhpcy5hY3RpdmVDaGVja3BvaW50SWR4LFxuICAgICAgbXV0ZWQ6IHRoaXMuYXVkaW8gPyB0aGlzLmF1ZGlvLmlzTXV0ZWQoKSA6IGZhbHNlLFxuICAgIH07XG4gIH1cblxuICBwdWJsaWMgZ2V0UGxheWVyRGVidWcoKToge1xuICAgIHg6IG51bWJlcjtcbiAgICB5OiBudW1iZXI7XG4gICAgdng6IG51bWJlcjtcbiAgICB2eTogbnVtYmVyO1xuICAgIG9uR3JvdW5kOiBib29sZWFuO1xuICAgIHdhbGxTbGlkaW5nOiBib29sZWFuO1xuICAgIHdhbGxEaXI6IG51bWJlcjtcbiAgfSB7XG4gICAgcmV0dXJuIHtcbiAgICAgIHg6IE1hdGgucm91bmQodGhpcy5tb25rZXkueCksXG4gICAgICB5OiBNYXRoLnJvdW5kKHRoaXMubW9ua2V5LnkpLFxuICAgICAgdng6IE1hdGgucm91bmQodGhpcy5tb25rZXkudngpLFxuICAgICAgdnk6IE1hdGgucm91bmQodGhpcy5tb25rZXkudnkpLFxuICAgICAgb25Hcm91bmQ6IHRoaXMubW9ua2V5Lm9uR3JvdW5kLFxuICAgICAgd2FsbFNsaWRpbmc6IHRoaXMubW9ua2V5LndhbGxTbGlkaW5nLFxuICAgICAgd2FsbERpcjogdGhpcy5tb25rZXkud2FsbERpcixcbiAgICB9O1xuICB9XG5cbiAgcHVibGljIHNpbVN0ZXAoc2Vjb25kczogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3Qgc3RlcHMgPSBNYXRoLm1heCgxLCBNYXRoLnJvdW5kKHNlY29uZHMgLyBGSVhFRF9EVCkpO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc3RlcHM7IGkrKykge1xuICAgICAgdGhpcy5zdGVwU2ltdWxhdGlvbihGSVhFRF9EVCk7XG4gICAgfVxuICAgIHRoaXMuc3luY1Zpc3VhbHModGhpcy50aW1lLm5vdyk7XG4gICAgdGhpcy5lbWl0SHVkKHRydWUpO1xuICB9XG5cbiAgcHVibGljIHVwZGF0ZSh0aW1lOiBudW1iZXIsIGRlbHRhOiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5wYXVzZWQpIHJldHVybjtcblxuICAgIGNvbnN0IGR0ID0gTWF0aC5taW4oZGVsdGEgLyAxMDAwLCAwLjA1KTtcblxuICAgIGlmICh0aGlzLnNjcmVlbk1vZGUgPT09ICdwbGF5aW5nJykge1xuICAgICAgaWYgKHRoaXMua2V5cyAmJiBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuSnVzdERvd24odGhpcy5rZXlzLnIpKSB7XG4gICAgICAgIHRoaXMucmVzcGF3bkF0Q2hlY2twb2ludCgpO1xuICAgICAgfVxuICAgICAgdGhpcy5zaW1BY2N1bSArPSBkdDtcbiAgICAgIHdoaWxlICh0aGlzLnNpbUFjY3VtID49IEZJWEVEX0RUKSB7XG4gICAgICAgIHRoaXMuc3RlcFNpbXVsYXRpb24oRklYRURfRFQpO1xuICAgICAgICB0aGlzLnNpbUFjY3VtIC09IEZJWEVEX0RUO1xuICAgICAgfVxuICAgIH0gZWxzZSB7XG4gICAgICAvLyBHZW50bHkgYW5pbWF0ZSBtb3ZpbmcgdmluZXMvb2JzdGFjbGVzIG9uIHRpdGxlL2xldmVsIHNlbGVjdCBiYWNrZHJvcCB0b29cbiAgICAgIHRoaXMuc2ltVGltZSArPSBkdDtcbiAgICAgIHVwZGF0ZU1vdmluZ0VudGl0aWVzKHRoaXMuY29sbGlkZXJzLCB0aGlzLmhhemFyZHMsIHRoaXMuc2ltVGltZSk7XG4gICAgfVxuXG4gICAgdGhpcy5zeW5jVmlzdWFscyh0aW1lKTtcblxuICAgIGlmICh0aW1lIC0gdGhpcy5sYXN0SHVkRW1pdCA+IDkwKSB7XG4gICAgICB0aGlzLmVtaXRIdWQoZmFsc2UpO1xuICAgICAgdGhpcy5sYXN0SHVkRW1pdCA9IHRpbWU7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBnYXRoZXJJbnB1dCgpOiBJbnB1dFN0YXRlIHtcbiAgICBsZXQgbW92ZVggPSB0aGlzLnRvdWNoTW92ZVg7XG4gICAgbGV0IGp1bXBQcmVzc2VkID0gdGhpcy50b3VjaEp1bXBRdWV1ZWQ7XG4gICAgbGV0IGp1bXBIZWxkID0gdGhpcy50b3VjaEp1bXBIZWxkO1xuXG4gICAgdGhpcy50b3VjaEp1bXBRdWV1ZWQgPSBmYWxzZTtcblxuICAgIGlmICh0aGlzLmtleXMpIHtcbiAgICAgIGlmICh0aGlzLmtleXMuYS5pc0Rvd24gfHwgdGhpcy5rZXlzLmxlZnQuaXNEb3duKSBtb3ZlWCAtPSAxO1xuICAgICAgaWYgKHRoaXMua2V5cy5kLmlzRG93biB8fCB0aGlzLmtleXMucmlnaHQuaXNEb3duKSBtb3ZlWCArPSAxO1xuXG4gICAgICBpZiAoXG4gICAgICAgIFBoYXNlci5JbnB1dC5LZXlib2FyZC5KdXN0RG93bih0aGlzLmtleXMudykgfHxcbiAgICAgICAgUGhhc2VyLklucHV0LktleWJvYXJkLkp1c3REb3duKHRoaXMua2V5cy51cCkgfHxcbiAgICAgICAgUGhhc2VyLklucHV0LktleWJvYXJkLkp1c3REb3duKHRoaXMua2V5cy5zcGFjZSlcbiAgICAgICkge1xuICAgICAgICBqdW1wUHJlc3NlZCA9IHRydWU7XG4gICAgICB9XG4gICAgICBpZiAodGhpcy5rZXlzLncuaXNEb3duIHx8IHRoaXMua2V5cy51cC5pc0Rvd24gfHwgdGhpcy5rZXlzLnNwYWNlLmlzRG93bikge1xuICAgICAgICBqdW1wSGVsZCA9IHRydWU7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gSGFyZHdhcmUgZ2FtZXBhZCBzdXBwb3J0XG4gICAgY29uc3QgcGFkcyA9IG5hdmlnYXRvci5nZXRHYW1lcGFkcyA/IG5hdmlnYXRvci5nZXRHYW1lcGFkcygpIDogW107XG4gICAgY29uc3QgcGFkID0gcGFkcz8uWzBdO1xuICAgIGlmIChwYWQpIHtcbiAgICAgIGlmIChNYXRoLmFicyhwYWQuYXhlc1swXSA/PyAwKSA+IDAuMikgbW92ZVggKz0gcGFkLmF4ZXNbMF07XG4gICAgICBpZiAocGFkLmJ1dHRvbnNbMTRdPy5wcmVzc2VkKSBtb3ZlWCAtPSAxO1xuICAgICAgaWYgKHBhZC5idXR0b25zWzE1XT8ucHJlc3NlZCkgbW92ZVggKz0gMTtcbiAgICAgIGNvbnN0IGdwSnVtcCA9IEJvb2xlYW4ocGFkLmJ1dHRvbnNbMF0/LnByZXNzZWQgfHwgcGFkLmJ1dHRvbnNbMV0/LnByZXNzZWQpO1xuICAgICAgaWYgKGdwSnVtcCAmJiAhdGhpcy5wcmV2R2FtZXBhZEp1bXApIHtcbiAgICAgICAganVtcFByZXNzZWQgPSB0cnVlO1xuICAgICAgfVxuICAgICAgaWYgKGdwSnVtcCkge1xuICAgICAgICBqdW1wSGVsZCA9IHRydWU7XG4gICAgICB9XG4gICAgICB0aGlzLnByZXZHYW1lcGFkSnVtcCA9IGdwSnVtcDtcbiAgICB9XG5cbiAgICBtb3ZlWCA9IFBoYXNlci5NYXRoLkNsYW1wKG1vdmVYLCAtMSwgMSk7XG5cbiAgICByZXR1cm4ge1xuICAgICAgbW92ZVgsXG4gICAgICBqdW1wUHJlc3NlZCxcbiAgICAgIGp1bXBIZWxkLFxuICAgIH07XG4gIH1cblxuICBwcml2YXRlIHNwYXduUGlja3VwVGV4dCh4OiBudW1iZXIsIHk6IG51bWJlciwgbGFiZWw6IHN0cmluZywgaXNCdW5jaDogYm9vbGVhbik6IHZvaWQge1xuICAgIGNvbnN0IHR4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCh4LCB5IC0gMTAsIGxhYmVsLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdMaWxpdGEgT25lLCBzeXN0ZW0tdWksIHNhbnMtc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogaXNCdW5jaCA/ICcyNnB4JyA6ICcyMHB4JyxcbiAgICAgICAgY29sb3I6IGlzQnVuY2ggPyAnI2ZmZjA3OCcgOiAnI2ZmZDQ0NycsXG4gICAgICAgIHN0cm9rZTogJyMzZDIxMDgnLFxuICAgICAgICBzdHJva2VUaGlja25lc3M6IDUsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUsIDAuNSlcbiAgICAgIC5zZXREZXB0aCgzMCk7XG5cbiAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgdGFyZ2V0czogdHh0LFxuICAgICAgeTogeSAtIChpc0J1bmNoID8gNjggOiA0OCksXG4gICAgICBhbHBoYTogMCxcbiAgICAgIHNjYWxlOiBpc0J1bmNoID8gMS4yNSA6IDEuMDUsXG4gICAgICBkdXJhdGlvbjogaXNCdW5jaCA/IDcyMCA6IDU0MCxcbiAgICAgIGVhc2U6ICdDdWJpYy5lYXNlT3V0JyxcbiAgICAgIG9uQ29tcGxldGU6ICgpID0+IHR4dC5kZXN0cm95KCksXG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHN0ZXBTaW11bGF0aW9uKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLmVsYXBzZWRTZWMgKz0gZHQ7XG4gICAgdGhpcy5zaW1UaW1lICs9IGR0O1xuICAgIGlmICh0aGlzLmludnVsblRpbWVyID4gMCkge1xuICAgICAgdGhpcy5pbnZ1bG5UaW1lciA9IE1hdGgubWF4KDAsIHRoaXMuaW52dWxuVGltZXIgLSBkdCk7XG4gICAgfVxuXG4gICAgdXBkYXRlTW92aW5nRW50aXRpZXModGhpcy5jb2xsaWRlcnMsIHRoaXMuaGF6YXJkcywgdGhpcy5zaW1UaW1lKTtcblxuICAgIGNvbnN0IGlucHV0ID0gdGhpcy5nYXRoZXJJbnB1dCgpO1xuICAgIGNvbnN0IGV2ID0gc3RlcFBoeXNpY3ModGhpcy5tb25rZXksIHRoaXMuY29sbGlkZXJzLCBpbnB1dCwgZHQpO1xuXG4gICAgLy8gSnVtcCAmIHdhbGwtanVtcCBqdWljZVxuICAgIGlmIChldi5qdW1wZWQpIHtcbiAgICAgIHRoaXMuYXVkaW8/LnBsYXlKdW1wKCk7XG4gICAgICB0aGlzLmR1c3RFbWl0dGVyLmV4cGxvZGUoNywgdGhpcy5tb25rZXkueCwgdGhpcy5tb25rZXkueSk7XG4gICAgfVxuICAgIGlmIChldi53YWxsSnVtcGVkKSB7XG4gICAgICB0aGlzLmF1ZGlvPy5wbGF5V2FsbEp1bXAoKTtcbiAgICAgIHRoaXMuZHVzdEVtaXR0ZXIuZXhwbG9kZSgxMSwgZXYud2FsbEp1bXBYLCBldi53YWxsSnVtcFkpO1xuICAgICAgbmF2aWdhdG9yLnZpYnJhdGU/LigxMik7XG4gICAgfVxuICAgIGlmIChldi5sYW5kZWRIZWF2eSkge1xuICAgICAgdGhpcy5hdWRpbz8ucGxheUxhbmQoKTtcbiAgICAgIHRoaXMuZHVzdEVtaXR0ZXIuZXhwbG9kZSg5LCB0aGlzLm1vbmtleS54LCB0aGlzLm1vbmtleS55KTtcbiAgICB9XG5cbiAgICAvLyBTdWJ0bGUgd2FsbC1zbGlkZSBkdXN0IHRyYWlsXG4gICAgaWYgKHRoaXMubW9ua2V5LndhbGxTbGlkaW5nKSB7XG4gICAgICB0aGlzLndhbGxTbGlkZUR1c3RUaW1lciAtPSBkdDtcbiAgICAgIGlmICh0aGlzLndhbGxTbGlkZUR1c3RUaW1lciA8PSAwKSB7XG4gICAgICAgIHRoaXMud2FsbFNsaWRlRHVzdFRpbWVyID0gMC4wODU7XG4gICAgICAgIHRoaXMuZHVzdEVtaXR0ZXIuZXhwbG9kZShcbiAgICAgICAgICAyLFxuICAgICAgICAgIHRoaXMubW9ua2V5LnggKyB0aGlzLm1vbmtleS53YWxsRGlyICogTU9OS0VZX0hBTEZfVyxcbiAgICAgICAgICB0aGlzLm1vbmtleS55IC0gMjYsXG4gICAgICAgICk7XG4gICAgICB9XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMud2FsbFNsaWRlRHVzdFRpbWVyID0gMDtcbiAgICB9XG5cbiAgICAvLyBNb3Zpbmcgc3RvbmUgaGF6YXJkIGNvbGxpc2lvbiBjaGVja1xuICAgIGlmICh0aGlzLmludnVsblRpbWVyIDw9IDAgJiYgdGhpcy5oYXphcmRzLmxlbmd0aCA+IDApIHtcbiAgICAgIGNvbnN0IGhpdCA9IGNoZWNrSGF6YXJkQ29sbGlzaW9uKHRoaXMubW9ua2V5LCB0aGlzLmhhemFyZHMpO1xuICAgICAgaWYgKGhpdCkge1xuICAgICAgICB0aGlzLmludnVsblRpbWVyID0gMS4xO1xuICAgICAgICB0aGlzLmF1ZGlvPy5wbGF5SGF6YXJkSGl0KCk7XG4gICAgICAgIHRoaXMuZHVzdEVtaXR0ZXIuZXhwbG9kZSgxNiwgdGhpcy5tb25rZXkueCwgdGhpcy5tb25rZXkueSAtIDI0KTtcbiAgICAgICAgbmF2aWdhdG9yLnZpYnJhdGU/LigyNSk7XG4gICAgICAgIHRoaXMuY2FtZXJhcy5tYWluLnNoYWtlKDE2MCwgMC4wMDgpO1xuICAgICAgICB0aGlzLnJlc3Bhd25BdENoZWNrcG9pbnQodHJ1ZSk7XG4gICAgICAgIHRoaXMuYnVzLmVtaXQoJ3RvYXN0JywgJ0hpdCBhIHN0b25lIHRyYXAhIFJlc3Bhd25lZCBhdCBjaGVja3BvaW50Jyk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gQ2hlY2twb2ludHNcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IHRoaXMubGV2ZWwuY2hlY2twb2ludHMubGVuZ3RoOyBpKyspIHtcbiAgICAgIGNvbnN0IGNwID0gdGhpcy5sZXZlbC5jaGVja3BvaW50c1tpXTtcbiAgICAgIGlmICh0aGlzLmxpdENoZWNrcG9pbnRzLmhhcyhjcC5pZCkpIGNvbnRpbnVlO1xuICAgICAgY29uc3QgZHggPSB0aGlzLm1vbmtleS54IC0gY3AueDtcbiAgICAgIGNvbnN0IGR5ID0gdGhpcy5tb25rZXkueSAtIGNwLnk7XG4gICAgICBpZiAoTWF0aC5hYnMoZHgpIDwgNjIgJiYgTWF0aC5hYnMoZHkpIDwgNzUpIHtcbiAgICAgICAgdGhpcy5saXRDaGVja3BvaW50cy5hZGQoY3AuaWQpO1xuICAgICAgICB0aGlzLmFjdGl2ZUNoZWNrcG9pbnRJZHggPSBNYXRoLm1heCh0aGlzLmFjdGl2ZUNoZWNrcG9pbnRJZHgsIGkpO1xuICAgICAgICB0aGlzLnNjb3JlICs9IDE1MDtcbiAgICAgICAgY29uc3Qgc3AgPSB0aGlzLmNoZWNrcG9pbnRTcHJpdGVzLmdldChjcC5pZCk7XG4gICAgICAgIGlmIChzcCkgc3Auc2V0RnJhbWUoMSk7XG4gICAgICAgIHRoaXMuZ29sZEVtaXR0ZXIuZXhwbG9kZSgxOCwgY3AueCwgY3AueSAtIDYwKTtcbiAgICAgICAgdGhpcy5hdWRpbz8ucGxheUNoZWNrcG9pbnQoKTtcbiAgICAgICAgdGhpcy5idXMuZW1pdCgndG9hc3QnLCBgQ2hlY2twb2ludDogJHtjcC5sYWJlbH0gKCR7Y3AuaGVpZ2h0TWV0ZXJzfW0pYCk7XG4gICAgICAgIHRoaXMuZW1pdEh1ZCh0cnVlKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBDb2xsZWN0aWJsZSBCYW5hbmFzICYgQm9udXMgQmFuYW5hIEJ1bmNoZXNcbiAgICBmb3IgKGNvbnN0IGIgb2YgdGhpcy5sZXZlbC5iYW5hbmFzKSB7XG4gICAgICBpZiAodGhpcy5jb2xsZWN0ZWRCYW5hbmFJZHMuaGFzKGIuaWQpKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IGR4ID0gdGhpcy5tb25rZXkueCAtIGIueDtcbiAgICAgIGNvbnN0IGR5ID0gdGhpcy5tb25rZXkueSAtIDI4IC0gYi55O1xuICAgICAgY29uc3QgcmFkaXVzID0gYi5pc0J1bmNoID8gNTIgOiA0NDtcbiAgICAgIGlmIChkeCAqIGR4ICsgZHkgKiBkeSA8IHJhZGl1cyAqIHJhZGl1cykge1xuICAgICAgICBjb25zdCB2YWwgPSBiLnZhbHVlID8/IDE7XG4gICAgICAgIHRoaXMuY29sbGVjdGVkQmFuYW5hSWRzLmFkZChiLmlkKTtcbiAgICAgICAgdGhpcy5jb2xsZWN0ZWRCYW5hbmFDb3VudCArPSB2YWw7XG4gICAgICAgIHRoaXMuc2NvcmUgKz0gYi5pc0J1bmNoID8gKGIuaXNIaWRkZW4gPyA1MDAgOiAzNTApIDogMTAwO1xuICAgICAgICBjb25zdCB2aXMgPSB0aGlzLmJhbmFuYVZpc3VhbHMuZ2V0KGIuaWQpO1xuICAgICAgICBpZiAodmlzKSB2aXMuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgICAgIHRoaXMuZ29sZEVtaXR0ZXIuZXhwbG9kZShiLmlzQnVuY2ggPyAyNCA6IDE0LCBiLngsIGIueSk7XG4gICAgICAgIGNvbnN0IGxhYmVsID0gYi5pc0hpZGRlbiA/IGBTRUNSRVQgKyR7dmFsfSFgIDogYi5pc0J1bmNoID8gYCske3ZhbH0gQlVOQ0ghYCA6IGArJHt2YWx9YDtcbiAgICAgICAgdGhpcy5zcGF3blBpY2t1cFRleHQoYi54LCBiLnksIGxhYmVsLCBCb29sZWFuKGIuaXNCdW5jaCkpO1xuICAgICAgICB0aGlzLmF1ZGlvPy5wbGF5QmFuYW5hKEJvb2xlYW4oYi5pc0J1bmNoKSk7XG4gICAgICAgIG5hdmlnYXRvci52aWJyYXRlPy4oYi5pc0J1bmNoID8gMTggOiAxMCk7XG4gICAgICAgIHRoaXMuZW1pdEh1ZCh0cnVlKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBHb2xkZW4gQmFuYW5hIFNocmluZSBWaWN0b3J5IENoZWNrIVxuICAgIGNvbnN0IHNkeCA9IHRoaXMubW9ua2V5LnggLSB0aGlzLmxldmVsLnNocmluZS54O1xuICAgIGNvbnN0IHNkeSA9IHRoaXMubW9ua2V5LnkgLSB0aGlzLmxldmVsLnNocmluZS55O1xuICAgIGlmIChNYXRoLmFicyhzZHgpIDwgOTUgJiYgTWF0aC5hYnMoc2R5KSA8IDk1KSB7XG4gICAgICB0aGlzLnNjcmVlbk1vZGUgPSAndmljdG9yeSc7XG4gICAgICB0aGlzLnNjb3JlICs9IDEwMDAgKyB0aGlzLmxldmVsLmlkICogMjUwO1xuICAgICAgdGhpcy5tb25rZXkudnggPSAwO1xuICAgICAgdGhpcy5tb25rZXkudnkgPSAwO1xuICAgICAgdGhpcy5nb2xkRW1pdHRlci5leHBsb2RlKDU1LCB0aGlzLmxldmVsLnNocmluZS54LCB0aGlzLmxldmVsLnNocmluZS55IC0gOTApO1xuICAgICAgdGhpcy5hdWRpbz8ucGxheVZpY3RvcnkoKTtcbiAgICAgIHRoaXMuZW1pdEh1ZCh0cnVlKTtcbiAgICAgIHRoaXMuYnVzLmVtaXQoJ3ZpY3RvcnknLCB7XG4gICAgICAgIGxldmVsSWQ6IHRoaXMubGV2ZWwuaWQsXG4gICAgICAgIGxldmVsTmFtZTogdGhpcy5sZXZlbC5uYW1lLFxuICAgICAgICBlbGFwc2VkU2VjOiB0aGlzLmVsYXBzZWRTZWMsXG4gICAgICAgIGJhbmFuYXM6IHRoaXMuY29sbGVjdGVkQmFuYW5hQ291bnQsXG4gICAgICAgIHRvdGFsQmFuYW5hczogdGhpcy50b3RhbEJhbmFuYUNvdW50LFxuICAgICAgICBzY29yZTogdGhpcy5zY29yZSxcbiAgICAgIH0pO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3luY1Zpc3VhbHModGltZTogbnVtYmVyKTogdm9pZCB7XG4gICAgLy8gU3luYyBtb3ZpbmcgcGxhdGZvcm1zL3ZpbmVzIGFuZCBkcmF3IGhhbmdpbmcgdmluZSByb3BlcyArIGhhemFyZCByYWlsc1xuICAgIHRoaXMudmluZUdyYXBoaWNzLmNsZWFyKCk7XG5cbiAgICBmb3IgKGNvbnN0IGMgb2YgdGhpcy5jb2xsaWRlcnMpIHtcbiAgICAgIGlmICghYy5tb3ZlKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IHZpcyA9IHRoaXMubW92aW5nUGxhdGZvcm1WaXN1YWxzLmdldChjLmlkKTtcbiAgICAgIGlmICh2aXMpIHtcbiAgICAgICAgdmlzLnNldFBvc2l0aW9uKGMueCwgYy55KTtcbiAgICAgIH1cbiAgICAgIGNvbnN0IGRlZiA9IHRoaXMubW92aW5nUGxhdGZvcm1EZWZzLmdldChjLmlkKTtcbiAgICAgIGlmIChkZWY/LnN0eWxlID09PSAndmluZScpIHtcbiAgICAgICAgY29uc3QgYW5jaG9yWSA9IGRlZi52aW5lQW5jaG9yWSA/PyBjLmJhc2VZIC0gMjYwO1xuICAgICAgICBjb25zdCBsZWZ0Um9wZVggPSBjLnggKyAyMjtcbiAgICAgICAgY29uc3QgcmlnaHRSb3BlWCA9IGMueCArIGMudyAtIDIyO1xuICAgICAgICBjb25zdCBhbmNob3JMZWZ0WCA9IGMuYmFzZVggKyAyMjtcbiAgICAgICAgY29uc3QgYW5jaG9yUmlnaHRYID0gYy5iYXNlWCArIGMudyAtIDIyO1xuXG4gICAgICAgIC8vIERyYXcgYnJhaWRlZCBqdW5nbGUgdmluZXMgaGFuZ2luZyBmcm9tIGNhbm9weSBhYm92ZVxuICAgICAgICB0aGlzLnZpbmVHcmFwaGljcy5saW5lU3R5bGUoNSwgMHgyNjYzMmEsIDAuOTIpO1xuICAgICAgICB0aGlzLnZpbmVHcmFwaGljcy5iZWdpblBhdGgoKTtcbiAgICAgICAgdGhpcy52aW5lR3JhcGhpY3MubW92ZVRvKGFuY2hvckxlZnRYLCBhbmNob3JZKTtcbiAgICAgICAgdGhpcy52aW5lR3JhcGhpY3MubGluZVRvKGxlZnRSb3BlWCwgYy55ICsgOCk7XG4gICAgICAgIHRoaXMudmluZUdyYXBoaWNzLm1vdmVUbyhhbmNob3JSaWdodFgsIGFuY2hvclkpO1xuICAgICAgICB0aGlzLnZpbmVHcmFwaGljcy5saW5lVG8ocmlnaHRSb3BlWCwgYy55ICsgOCk7XG4gICAgICAgIHRoaXMudmluZUdyYXBoaWNzLnN0cm9rZVBhdGgoKTtcblxuICAgICAgICB0aGlzLnZpbmVHcmFwaGljcy5saW5lU3R5bGUoMiwgMHg2MmQ0NTgsIDAuODUpO1xuICAgICAgICB0aGlzLnZpbmVHcmFwaGljcy5iZWdpblBhdGgoKTtcbiAgICAgICAgdGhpcy52aW5lR3JhcGhpY3MubW92ZVRvKGFuY2hvckxlZnRYICsgMSwgYW5jaG9yWSk7XG4gICAgICAgIHRoaXMudmluZUdyYXBoaWNzLmxpbmVUbyhsZWZ0Um9wZVggKyAxLCBjLnkgKyA4KTtcbiAgICAgICAgdGhpcy52aW5lR3JhcGhpY3MubW92ZVRvKGFuY2hvclJpZ2h0WCArIDEsIGFuY2hvclkpO1xuICAgICAgICB0aGlzLnZpbmVHcmFwaGljcy5saW5lVG8ocmlnaHRSb3BlWCArIDEsIGMueSArIDgpO1xuICAgICAgICB0aGlzLnZpbmVHcmFwaGljcy5zdHJva2VQYXRoKCk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gU3luYyBtb3ZpbmcgaGF6YXJkcyBhbmQgZHJhdyB0aGVpciBzdG9uZSBwYXRyb2wgcmFpbHNcbiAgICBmb3IgKGNvbnN0IGggb2YgdGhpcy5oYXphcmRzKSB7XG4gICAgICBpZiAoaC5tb3ZlKSB7XG4gICAgICAgIHRoaXMudmluZUdyYXBoaWNzLmxpbmVTdHlsZSg0LCAweDVjMmIxZSwgMC41NSk7XG4gICAgICAgIHRoaXMudmluZUdyYXBoaWNzLmJlZ2luUGF0aCgpO1xuICAgICAgICBpZiAoaC5tb3ZlLmF4aXMgPT09ICd4Jykge1xuICAgICAgICAgIGNvbnN0IGN5ID0gaC5iYXNlWSArIGguaCAvIDI7XG4gICAgICAgICAgdGhpcy52aW5lR3JhcGhpY3MubW92ZVRvKGguYmFzZVggLSBoLm1vdmUucmFuZ2UgKyBoLncgLyAyLCBjeSk7XG4gICAgICAgICAgdGhpcy52aW5lR3JhcGhpY3MubGluZVRvKGguYmFzZVggKyBoLm1vdmUucmFuZ2UgKyBoLncgLyAyLCBjeSk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgY29uc3QgY3ggPSBoLmJhc2VYICsgaC53IC8gMjtcbiAgICAgICAgICB0aGlzLnZpbmVHcmFwaGljcy5tb3ZlVG8oY3gsIGguYmFzZVkgLSBoLm1vdmUucmFuZ2UgKyBoLmggLyAyKTtcbiAgICAgICAgICB0aGlzLnZpbmVHcmFwaGljcy5saW5lVG8oY3gsIGguYmFzZVkgKyBoLm1vdmUucmFuZ2UgKyBoLmggLyAyKTtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLnZpbmVHcmFwaGljcy5zdHJva2VQYXRoKCk7XG4gICAgICB9XG4gICAgICBjb25zdCB2aXMgPSB0aGlzLmhhemFyZFZpc3VhbHMuZ2V0KGguaWQpO1xuICAgICAgaWYgKHZpcykge1xuICAgICAgICB2aXMuc2V0UG9zaXRpb24oaC54ICsgaC53IC8gMiwgaC55ICsgaC5oIC8gMik7XG4gICAgICAgIHZpcy5zZXRSb3RhdGlvbihNYXRoLnNpbih0aW1lICogMC4wMDYpICogMC4xNCk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gTW9ua2V5IHNwcml0ZSBwb3NpdGlvbiwgc3F1YXNoL3N0cmV0Y2gsIGZhY2luZywgYW5kIGV4cHJlc3NpdmUgcG9zZSBmcmFtZVxuICAgIGNvbnN0IGlkbGVCb2IgPSB0aGlzLnNjcmVlbk1vZGUgPT09ICd0aXRsZScgfHwgdGhpcy5zY3JlZW5Nb2RlID09PSAnbGV2ZWxfc2VsZWN0JyA/IE1hdGguc2luKHRpbWUgKiAwLjAwNCkgKiAzIDogMDtcbiAgICB0aGlzLm1vbmtleVNwcml0ZS5zZXRQb3NpdGlvbih0aGlzLm1vbmtleS54LCB0aGlzLm1vbmtleS55ICsgaWRsZUJvYik7XG5cbiAgICBpZiAodGhpcy5tb25rZXkud2FsbFNsaWRpbmcgJiYgdGhpcy5tb25rZXkud2FsbERpciAhPT0gMCkge1xuICAgICAgdGhpcy5tb25rZXlTcHJpdGUuc2V0RmxpcFgodGhpcy5tb25rZXkud2FsbERpciA8IDApO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLm1vbmtleVNwcml0ZS5zZXRGbGlwWCh0aGlzLm1vbmtleS5mYWNpbmcgPCAwKTtcbiAgICB9XG4gICAgdGhpcy5tb25rZXlTcHJpdGUuc2V0U2NhbGUoMC4yNTUgKiB0aGlzLm1vbmtleS5zcXVhc2hYLCAwLjI1NSAqIHRoaXMubW9ua2V5LnNxdWFzaFkpO1xuXG4gICAgLy8gSW52dWxuZXJhYmlsaXR5IGJsaW5rIGFmdGVyIGhhemFyZCBoaXRcbiAgICBpZiAodGhpcy5pbnZ1bG5UaW1lciA+IDApIHtcbiAgICAgIHRoaXMubW9ua2V5U3ByaXRlLnNldEFscGhhKE1hdGguZmxvb3IodGhpcy5pbnZ1bG5UaW1lciAqIDE2KSAlIDIgPT09IDAgPyAwLjQ1IDogMSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMubW9ua2V5U3ByaXRlLnNldEFscGhhKDEpO1xuICAgIH1cblxuICAgIGxldCBmcmFtZSA9IDA7XG4gICAgaWYgKHRoaXMuc2NyZWVuTW9kZSA9PT0gJ3ZpY3RvcnknKSB7XG4gICAgICBmcmFtZSA9IDM7IC8vIEpveWZ1bCB2aWN0b3J5IGNoZWVyXG4gICAgfSBlbHNlIGlmICh0aGlzLm1vbmtleS53YWxsU2xpZGluZykge1xuICAgICAgZnJhbWUgPSAxOyAvLyBHcmlwcGluZyAvIHNsaWRpbmcgb24gc3RvbmUgd2FsbFxuICAgIH0gZWxzZSBpZiAoIXRoaXMubW9ua2V5Lm9uR3JvdW5kKSB7XG4gICAgICBmcmFtZSA9IDI7IC8vIE1pZC1haXIgYWlyYm9ybmUgbGVhcFxuICAgIH0gZWxzZSBpZiAoTWF0aC5hYnModGhpcy5tb25rZXkudngpID4gNDUpIHtcbiAgICAgIGZyYW1lID0gMTsgLy8gUnVubmluZyBlZmZvcnRcbiAgICB9XG4gICAgdGhpcy5tb25rZXlTcHJpdGUuc2V0RnJhbWUoZnJhbWUpO1xuXG4gICAgLy8gR2VudGxlIGZsb2F0aW5nIGJvYiBvbiB1bmNvbGxlY3RlZCBiYW5hbmFzICYgYnVuY2hlc1xuICAgIGZvciAoY29uc3QgYiBvZiB0aGlzLmxldmVsLmJhbmFuYXMpIHtcbiAgICAgIGNvbnN0IHZpcyA9IHRoaXMuYmFuYW5hVmlzdWFscy5nZXQoYi5pZCk7XG4gICAgICBpZiAodmlzICYmIHZpcy52aXNpYmxlKSB7XG4gICAgICAgIHZpcy55ID0gYi55ICsgTWF0aC5zaW4odGltZSAqIDAuMDA0MiArIGIueCAqIDAuMDIpICogKGIuaXNCdW5jaCA/IDYuNSA6IDUpO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAodGhpcy5zaHJpbmVHbG93KSB7XG4gICAgICB0aGlzLnNocmluZUdsb3cuc2V0U2NhbGUoMSArIE1hdGguc2luKHRpbWUgKiAwLjAwMzUpICogMC4wOCk7XG4gICAgfVxuICAgIGlmICh0aGlzLnRlbXBsZVJld2FyZEJhbmFuYSkge1xuICAgICAgdGhpcy50ZW1wbGVSZXdhcmRCYW5hbmEueSA9IHRoaXMubGV2ZWwuc2hyaW5lLnkgLSAyMDUgKyBNYXRoLnNpbih0aW1lICogMC4wMDQpICogOTtcbiAgICAgIHRoaXMudGVtcGxlUmV3YXJkQmFuYW5hLnNldFNjYWxlKDEgKyBNYXRoLnNpbih0aW1lICogMC4wMDUpICogMC4wNik7XG4gICAgfVxuXG4gICAgLy8gU21vb3RoIGNhbWVyYSBmb2xsb3cgKGNsYW1wZWQgaW5zaWRlIHdvcmxkIGhvcml6b250YWwgYm91bmRzKVxuICAgIGNvbnN0IGlzTWVudSA9IHRoaXMuc2NyZWVuTW9kZSA9PT0gJ3RpdGxlJyB8fCB0aGlzLnNjcmVlbk1vZGUgPT09ICdsZXZlbF9zZWxlY3QnO1xuICAgIGNvbnN0IGRlc2lyZWRYID0gaXNNZW51XG4gICAgICA/IDU0MFxuICAgICAgOiBQaGFzZXIuTWF0aC5DbGFtcCh0aGlzLm1vbmtleS54LCAzNDAsIHRoaXMubGV2ZWwud29ybGRXaWR0aCAtIDM0MCk7XG4gICAgY29uc3QgZGVzaXJlZFkgPSBpc01lbnUgPyAtMTM1IDogdGhpcy5tb25rZXkueSAtIDEyMDtcbiAgICB0aGlzLmNhbVRhcmdldFggKz0gKGRlc2lyZWRYIC0gdGhpcy5jYW1UYXJnZXRYKSAqIDAuMTI7XG4gICAgdGhpcy5jYW1UYXJnZXRZICs9IChkZXNpcmVkWSAtIHRoaXMuY2FtVGFyZ2V0WSkgKiAwLjEyO1xuICAgIHRoaXMuY2FtZXJhcy5tYWluLmNlbnRlck9uKHRoaXMuY2FtVGFyZ2V0WCwgdGhpcy5jYW1UYXJnZXRZKTtcbiAgfVxuXG4gIHByaXZhdGUgZW1pdEh1ZChmb3JjZTogYm9vbGVhbik6IHZvaWQge1xuICAgIGNvbnN0IHNuYXAgPSB0aGlzLmdldFNuYXBzaG90KCk7XG4gICAgdGhpcy5idXMuZW1pdCgnaHVkJywgc25hcCk7XG4gICAgaWYgKGZvcmNlKSB7XG4gICAgICB0aGlzLmxhc3RIdWRFbWl0ID0gdGhpcy50aW1lLm5vdztcbiAgICB9XG4gIH1cbn1cbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJy4vaW5kZXguanMnXG5cbmV4cG9ydCB7IEV2ZW50RW1pdHRlciB9XG5leHBvcnQgZGVmYXVsdCBFdmVudEVtaXR0ZXJcbiIsICJpbXBvcnQgdHlwZSB7IEhhemFyZERlZiwgTW92aW5nU3BlYywgUGxhdGZvcm1EZWYgfSBmcm9tICcuL3R5cGVzJztcblxuZXhwb3J0IGludGVyZmFjZSBDb2xsaWRlclJlY3Qge1xuICBpZDogc3RyaW5nO1xuICBiYXNlWDogbnVtYmVyO1xuICBiYXNlWTogbnVtYmVyO1xuICB4OiBudW1iZXI7XG4gIHk6IG51bWJlcjtcbiAgZHg6IG51bWJlcjtcbiAgZHk6IG51bWJlcjtcbiAgdzogbnVtYmVyO1xuICBoOiBudW1iZXI7XG4gIGlzV2FsbD86IGJvb2xlYW47XG4gIG1vdmU/OiBNb3ZpbmdTcGVjO1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIEhhemFyZFJlY3Qge1xuICBpZDogc3RyaW5nO1xuICBiYXNlWDogbnVtYmVyO1xuICBiYXNlWTogbnVtYmVyO1xuICB4OiBudW1iZXI7XG4gIHk6IG51bWJlcjtcbiAgdzogbnVtYmVyO1xuICBoOiBudW1iZXI7XG4gIG1vdmU/OiBNb3ZpbmdTcGVjO1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIElucHV0U3RhdGUge1xuICBtb3ZlWDogbnVtYmVyOyAvLyAtMS4uMVxuICBqdW1wUHJlc3NlZDogYm9vbGVhbjsgLy8gZWRnZS10cmlnZ2VyZWQgcHJlc3NcbiAganVtcEhlbGQ6IGJvb2xlYW47IC8vIGhlbGQgZm9yIGZ1bGwganVtcCBoZWlnaHRcbn1cblxuZXhwb3J0IGludGVyZmFjZSBQaHlzaWNzRXZlbnRzIHtcbiAganVtcGVkOiBib29sZWFuO1xuICB3YWxsSnVtcGVkOiBib29sZWFuO1xuICB3YWxsSnVtcFg6IG51bWJlcjtcbiAgd2FsbEp1bXBZOiBudW1iZXI7XG4gIHdhbGxKdW1wRGlyOiBudW1iZXI7XG4gIGxhbmRlZEhlYXZ5OiBib29sZWFuO1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIE1vbmtleVBoeXNpY3NTdGF0ZSB7XG4gIHg6IG51bWJlcjsgLy8gYm90dG9tLWNlbnRlciB4XG4gIHk6IG51bWJlcjsgLy8gYm90dG9tLWNlbnRlciB5IChmZWV0KVxuICB2eDogbnVtYmVyO1xuICB2eTogbnVtYmVyO1xuICBmYWNpbmc6IG51bWJlcjsgLy8gMSByaWdodCwgLTEgbGVmdFxuICBvbkdyb3VuZDogYm9vbGVhbjtcbiAgc3RhbmRpbmdPbklkOiBzdHJpbmcgfCBudWxsO1xuICBjb3lvdGVUaW1lcjogbnVtYmVyO1xuICBqdW1wQnVmZmVyVGltZXI6IG51bWJlcjtcbiAgd2FsbERpcjogbnVtYmVyOyAvLyAtMSB0b3VjaGluZyB3YWxsIG9uIGxlZnQsIDEgb24gcmlnaHQsIDAgbm9uZVxuICB3YWxsU2xpZGluZzogYm9vbGVhbjtcbiAgd2FsbENveW90ZVRpbWVyOiBudW1iZXI7XG4gIGxhc3RXYWxsRGlyOiBudW1iZXI7XG4gIHdhbGxKdW1wTG9ja1RpbWVyOiBudW1iZXI7XG4gIHNxdWFzaFg6IG51bWJlcjtcbiAgc3F1YXNoWTogbnVtYmVyO1xufVxuXG5leHBvcnQgY29uc3QgTU9OS0VZX0hBTEZfVyA9IDE4O1xuZXhwb3J0IGNvbnN0IE1PTktFWV9IRUlHSFQgPSA1NjtcblxuY29uc3QgR1JBVklUWSA9IDEzODA7XG5jb25zdCBGQUxMX0dSQVZJVFlfTVVMVCA9IDEuMjQ7XG5jb25zdCBKVU1QX0NVVF9NVUxUID0gMC41MjtcbmNvbnN0IE1BWF9GQUxMX1NQRUVEID0gOTQwO1xuY29uc3QgV0FMTF9TTElERV9TUEVFRCA9IDE0NTtcbmNvbnN0IE1BWF9SVU5fU1BFRUQgPSAzNDU7XG5jb25zdCBHUk9VTkRfQUNDRUwgPSAyNTAwO1xuY29uc3QgR1JPVU5EX0ZSSUNUSU9OID0gMjE1MDtcbmNvbnN0IEFJUl9BQ0NFTCA9IDE4NTA7XG5jb25zdCBBSVJfRFJBRyA9IDMyMDtcbmNvbnN0IEpVTVBfVkVMID0gLTcxNTtcbmNvbnN0IFdBTExfSlVNUF9WWCA9IDM0NTtcbmNvbnN0IFdBTExfSlVNUF9WWSA9IC02OTA7XG5jb25zdCBDT1lPVEVfVElNRSA9IDAuMTI7XG5jb25zdCBKVU1QX0JVRkZFUl9USU1FID0gMC4xNDtcbmNvbnN0IFdBTExfQ09ZT1RFX1RJTUUgPSAwLjEzO1xuY29uc3QgV0FMTF9KVU1QX0xPQ0tfVElNRSA9IDAuMTE7XG5cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVJbml0aWFsTW9ua2V5U3RhdGUoeDogbnVtYmVyLCB5OiBudW1iZXIpOiBNb25rZXlQaHlzaWNzU3RhdGUge1xuICByZXR1cm4ge1xuICAgIHgsXG4gICAgeSxcbiAgICB2eDogMCxcbiAgICB2eTogMCxcbiAgICBmYWNpbmc6IDEsXG4gICAgb25Hcm91bmQ6IGZhbHNlLFxuICAgIHN0YW5kaW5nT25JZDogbnVsbCxcbiAgICBjb3lvdGVUaW1lcjogMCxcbiAgICBqdW1wQnVmZmVyVGltZXI6IDAsXG4gICAgd2FsbERpcjogMCxcbiAgICB3YWxsU2xpZGluZzogZmFsc2UsXG4gICAgd2FsbENveW90ZVRpbWVyOiAwLFxuICAgIGxhc3RXYWxsRGlyOiAwLFxuICAgIHdhbGxKdW1wTG9ja1RpbWVyOiAwLFxuICAgIHNxdWFzaFg6IDEsXG4gICAgc3F1YXNoWTogMSxcbiAgfTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGJ1aWxkQ29sbGlkZXJzKHBsYXRmb3JtczogUGxhdGZvcm1EZWZbXSk6IENvbGxpZGVyUmVjdFtdIHtcbiAgcmV0dXJuIHBsYXRmb3Jtcy5tYXAoKHApID0+ICh7XG4gICAgaWQ6IHAuaWQsXG4gICAgYmFzZVg6IHAueCxcbiAgICBiYXNlWTogcC55LFxuICAgIHg6IHAueCxcbiAgICB5OiBwLnksXG4gICAgZHg6IDAsXG4gICAgZHk6IDAsXG4gICAgdzogcC53LFxuICAgIGg6IHAuaCxcbiAgICBpc1dhbGw6IHAuaXNXYWxsLFxuICAgIG1vdmU6IHAubW92ZSxcbiAgfSkpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gYnVpbGRIYXphcmRzKGhhemFyZHM6IEhhemFyZERlZltdKTogSGF6YXJkUmVjdFtdIHtcbiAgcmV0dXJuIGhhemFyZHMubWFwKChoKSA9PiAoe1xuICAgIGlkOiBoLmlkLFxuICAgIGJhc2VYOiBoLngsXG4gICAgYmFzZVk6IGgueSxcbiAgICB4OiBoLngsXG4gICAgeTogaC55LFxuICAgIHc6IGgudyxcbiAgICBoOiBoLmgsXG4gICAgbW92ZTogaC5tb3ZlLFxuICB9KSk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiB1cGRhdGVNb3ZpbmdFbnRpdGllcyhcbiAgY29sbGlkZXJzOiBDb2xsaWRlclJlY3RbXSxcbiAgaGF6YXJkczogSGF6YXJkUmVjdFtdLFxuICBzaW1UaW1lOiBudW1iZXIsXG4pOiB2b2lkIHtcbiAgZm9yIChjb25zdCByIG9mIGNvbGxpZGVycykge1xuICAgIGlmICghci5tb3ZlKSB7XG4gICAgICByLmR4ID0gMDtcbiAgICAgIHIuZHkgPSAwO1xuICAgICAgY29udGludWU7XG4gICAgfVxuICAgIGNvbnN0IG9mZnNldCA9IE1hdGguc2luKHNpbVRpbWUgKiByLm1vdmUuc3BlZWQgKyAoci5tb3ZlLnBoYXNlID8/IDApKSAqIHIubW92ZS5yYW5nZTtcbiAgICBjb25zdCBuZXh0WCA9IHIubW92ZS5heGlzID09PSAneCcgPyByLmJhc2VYICsgb2Zmc2V0IDogci5iYXNlWDtcbiAgICBjb25zdCBuZXh0WSA9IHIubW92ZS5heGlzID09PSAneScgPyByLmJhc2VZICsgb2Zmc2V0IDogci5iYXNlWTtcbiAgICByLmR4ID0gbmV4dFggLSByLng7XG4gICAgci5keSA9IG5leHRZIC0gci55O1xuICAgIHIueCA9IG5leHRYO1xuICAgIHIueSA9IG5leHRZO1xuICB9XG5cbiAgZm9yIChjb25zdCBoIG9mIGhhemFyZHMpIHtcbiAgICBpZiAoIWgubW92ZSkgY29udGludWU7XG4gICAgY29uc3Qgb2Zmc2V0ID0gTWF0aC5zaW4oc2ltVGltZSAqIGgubW92ZS5zcGVlZCArIChoLm1vdmUucGhhc2UgPz8gMCkpICogaC5tb3ZlLnJhbmdlO1xuICAgIGgueCA9IGgubW92ZS5heGlzID09PSAneCcgPyBoLmJhc2VYICsgb2Zmc2V0IDogaC5iYXNlWDtcbiAgICBoLnkgPSBoLm1vdmUuYXhpcyA9PT0gJ3knID8gaC5iYXNlWSArIG9mZnNldCA6IGguYmFzZVk7XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGNoZWNrSGF6YXJkQ29sbGlzaW9uKHM6IE1vbmtleVBoeXNpY3NTdGF0ZSwgaGF6YXJkczogSGF6YXJkUmVjdFtdKTogSGF6YXJkUmVjdCB8IG51bGwge1xuICAvLyBTbGlnaHRseSBmb3JnaXZpbmcgaW5uZXIgaGl0Ym94IHNvIG5lYXItbWlzc2VzIGZlZWwgZmFpclxuICBjb25zdCBtTGVmdCA9IHMueCAtIE1PTktFWV9IQUxGX1cgKyA1O1xuICBjb25zdCBtUmlnaHQgPSBzLnggKyBNT05LRVlfSEFMRl9XIC0gNTtcbiAgY29uc3QgbVRvcCA9IHMueSAtIE1PTktFWV9IRUlHSFQgKyA4O1xuICBjb25zdCBtQm90dG9tID0gcy55IC0gNTtcblxuICBmb3IgKGNvbnN0IGggb2YgaGF6YXJkcykge1xuICAgIGNvbnN0IHBhZCA9IDY7XG4gICAgaWYgKFxuICAgICAgbVJpZ2h0ID4gaC54ICsgcGFkICYmXG4gICAgICBtTGVmdCA8IGgueCArIGgudyAtIHBhZCAmJlxuICAgICAgbUJvdHRvbSA+IGgueSArIHBhZCAmJlxuICAgICAgbVRvcCA8IGgueSArIGguaCAtIHBhZFxuICAgICkge1xuICAgICAgcmV0dXJuIGg7XG4gICAgfVxuICB9XG4gIHJldHVybiBudWxsO1xufVxuXG5mdW5jdGlvbiBkZXRlY3RXYWxsQ29udGFjdChzOiBNb25rZXlQaHlzaWNzU3RhdGUsIGNvbGxpZGVyczogQ29sbGlkZXJSZWN0W10pOiBudW1iZXIge1xuICBjb25zdCBwcm9iZSA9IDQ7XG4gIGNvbnN0IG1Ub3AgPSBzLnkgLSBNT05LRVlfSEVJR0hUICsgODtcbiAgY29uc3QgbUJvdHRvbSA9IHMueSAtIDg7XG5cbiAgZm9yIChjb25zdCByIG9mIGNvbGxpZGVycykge1xuICAgIC8vIEFsbG93IHdhbGwtc2xpZGluZyBvbiB3YWxscyBhbmQgc3R1cmR5IHN0b25lIGxlZGdlcyAoc2tpcCB0aGluIG1vdmluZyB2aW5lcylcbiAgICBpZiAoci5oIDwgNDApIGNvbnRpbnVlO1xuICAgIGlmIChtQm90dG9tIDw9IHIueSB8fCBtVG9wID49IHIueSArIHIuaCkgY29udGludWU7XG5cbiAgICAvLyBXYWxsIG9uIHJpZ2h0IHNpZGUgb2YgbW9ua2V5XG4gICAgY29uc3QgcmlnaHRFZGdlID0gcy54ICsgTU9OS0VZX0hBTEZfVztcbiAgICBpZiAocmlnaHRFZGdlID49IHIueCAtIHByb2JlICYmIHJpZ2h0RWRnZSA8PSByLnggKyA2KSB7XG4gICAgICByZXR1cm4gMTtcbiAgICB9XG4gICAgLy8gV2FsbCBvbiBsZWZ0IHNpZGUgb2YgbW9ua2V5XG4gICAgY29uc3QgbGVmdEVkZ2UgPSBzLnggLSBNT05LRVlfSEFMRl9XO1xuICAgIGlmIChsZWZ0RWRnZSA8PSByLnggKyByLncgKyBwcm9iZSAmJiBsZWZ0RWRnZSA+PSByLnggKyByLncgLSA2KSB7XG4gICAgICByZXR1cm4gLTE7XG4gICAgfVxuICB9XG4gIHJldHVybiAwO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gc3RlcFBoeXNpY3MoXG4gIHM6IE1vbmtleVBoeXNpY3NTdGF0ZSxcbiAgY29sbGlkZXJzOiBDb2xsaWRlclJlY3RbXSxcbiAgaW5wdXQ6IElucHV0U3RhdGUsXG4gIGR0OiBudW1iZXIsXG4pOiBQaHlzaWNzRXZlbnRzIHtcbiAgY29uc3QgZXZlbnRzOiBQaHlzaWNzRXZlbnRzID0ge1xuICAgIGp1bXBlZDogZmFsc2UsXG4gICAgd2FsbEp1bXBlZDogZmFsc2UsXG4gICAgd2FsbEp1bXBYOiAwLFxuICAgIHdhbGxKdW1wWTogMCxcbiAgICB3YWxsSnVtcERpcjogMCxcbiAgICBsYW5kZWRIZWF2eTogZmFsc2UsXG4gIH07XG5cbiAgLy8gQ2FycnkgbW9ua2V5IHdpdGggdGhlIG1vdmluZyBwbGF0Zm9ybSBpdCBpcyBzdGFuZGluZyBvblxuICBpZiAocy5vbkdyb3VuZCAmJiBzLnN0YW5kaW5nT25JZCkge1xuICAgIGNvbnN0IHBsYXQgPSBjb2xsaWRlcnMuZmluZCgoYykgPT4gYy5pZCA9PT0gcy5zdGFuZGluZ09uSWQpO1xuICAgIGlmIChwbGF0ICYmIChwbGF0LmR4ICE9PSAwIHx8IHBsYXQuZHkgIT09IDApKSB7XG4gICAgICBzLnggKz0gcGxhdC5keDtcbiAgICAgIHMueSArPSBwbGF0LmR5O1xuICAgIH1cbiAgfVxuXG4gIC8vIFRpbWVyc1xuICBzLndhbGxKdW1wTG9ja1RpbWVyID0gTWF0aC5tYXgoMCwgcy53YWxsSnVtcExvY2tUaW1lciAtIGR0KTtcbiAgaWYgKGlucHV0Lmp1bXBQcmVzc2VkKSB7XG4gICAgcy5qdW1wQnVmZmVyVGltZXIgPSBKVU1QX0JVRkZFUl9USU1FO1xuICB9IGVsc2Uge1xuICAgIHMuanVtcEJ1ZmZlclRpbWVyID0gTWF0aC5tYXgoMCwgcy5qdW1wQnVmZmVyVGltZXIgLSBkdCk7XG4gIH1cblxuICAvLyBTbW9vdGggc3F1YXNoICYgc3RyZXRjaCByZWNvdmVyeVxuICBzLnNxdWFzaFggKz0gKDEgLSBzLnNxdWFzaFgpICogTWF0aC5taW4oMSwgZHQgKiAxNCk7XG4gIHMuc3F1YXNoWSArPSAoMSAtIHMuc3F1YXNoWSkgKiBNYXRoLm1pbigxLCBkdCAqIDE0KTtcblxuICAvLyBIb3Jpem9udGFsIG1vdmVtZW50IChicmllZmx5IGRhbXBlbmVkIHJpZ2h0IGFmdGVyIHdhbGwtanVtcCBraWNrLW9mZilcbiAgY29uc3QgY29udHJvbEZhY3RvciA9IHMud2FsbEp1bXBMb2NrVGltZXIgPiAwID8gMC4yNSA6IDE7XG4gIGlmIChNYXRoLmFicyhpbnB1dC5tb3ZlWCkgPiAwLjA1KSB7XG4gICAgY29uc3QgYWNjZWwgPSAocy5vbkdyb3VuZCA/IEdST1VORF9BQ0NFTCA6IEFJUl9BQ0NFTCkgKiBjb250cm9sRmFjdG9yO1xuICAgIGNvbnN0IHRhcmdldFZ4ID0gaW5wdXQubW92ZVggKiBNQVhfUlVOX1NQRUVEO1xuICAgIGlmIChzLnZ4IDwgdGFyZ2V0VngpIHtcbiAgICAgIHMudnggPSBNYXRoLm1pbih0YXJnZXRWeCwgcy52eCArIGFjY2VsICogZHQpO1xuICAgIH0gZWxzZSBpZiAocy52eCA+IHRhcmdldFZ4KSB7XG4gICAgICBzLnZ4ID0gTWF0aC5tYXgodGFyZ2V0VngsIHMudnggLSBhY2NlbCAqIGR0KTtcbiAgICB9XG4gICAgaWYgKHMud2FsbEp1bXBMb2NrVGltZXIgPD0gMCkge1xuICAgICAgcy5mYWNpbmcgPSBpbnB1dC5tb3ZlWCA+IDAgPyAxIDogLTE7XG4gICAgfVxuICB9IGVsc2UgaWYgKHMud2FsbEp1bXBMb2NrVGltZXIgPD0gMCkge1xuICAgIGNvbnN0IGRyYWcgPSBzLm9uR3JvdW5kID8gR1JPVU5EX0ZSSUNUSU9OIDogQUlSX0RSQUc7XG4gICAgaWYgKE1hdGguYWJzKHMudngpIDw9IGRyYWcgKiBkdCkge1xuICAgICAgcy52eCA9IDA7XG4gICAgfSBlbHNlIHtcbiAgICAgIHMudnggLT0gTWF0aC5zaWduKHMudngpICogZHJhZyAqIGR0O1xuICAgIH1cbiAgfVxuXG4gIC8vIENveW90ZSB0aW1lXG4gIGlmIChzLm9uR3JvdW5kKSB7XG4gICAgcy5jb3lvdGVUaW1lciA9IENPWU9URV9USU1FO1xuICB9IGVsc2Uge1xuICAgIHMuY295b3RlVGltZXIgPSBNYXRoLm1heCgwLCBzLmNveW90ZVRpbWVyIC0gZHQpO1xuICB9XG5cbiAgLy8gV2FsbCBjb3lvdGUgdGltZVxuICBpZiAoIXMub25Hcm91bmQgJiYgcy53YWxsRGlyICE9PSAwKSB7XG4gICAgcy53YWxsQ295b3RlVGltZXIgPSBXQUxMX0NPWU9URV9USU1FO1xuICAgIHMubGFzdFdhbGxEaXIgPSBzLndhbGxEaXI7XG4gIH0gZWxzZSB7XG4gICAgcy53YWxsQ295b3RlVGltZXIgPSBNYXRoLm1heCgwLCBzLndhbGxDb3lvdGVUaW1lciAtIGR0KTtcbiAgfVxuXG4gIC8vIEdyb3VuZCBKdW1wIG9yIFdhbGwgSnVtcCAod2l0aCBqdW1wIGJ1ZmZlcmluZyAmIGNveW90ZSB0aW1lKVxuICBpZiAocy5qdW1wQnVmZmVyVGltZXIgPiAwKSB7XG4gICAgaWYgKHMuY295b3RlVGltZXIgPiAwKSB7XG4gICAgICBzLnZ5ID0gSlVNUF9WRUw7XG4gICAgICBzLm9uR3JvdW5kID0gZmFsc2U7XG4gICAgICBzLnN0YW5kaW5nT25JZCA9IG51bGw7XG4gICAgICBzLmNveW90ZVRpbWVyID0gMDtcbiAgICAgIHMuanVtcEJ1ZmZlclRpbWVyID0gMDtcbiAgICAgIHMuc3F1YXNoWCA9IDAuODtcbiAgICAgIHMuc3F1YXNoWSA9IDEuMjQ7XG4gICAgICBldmVudHMuanVtcGVkID0gdHJ1ZTtcbiAgICB9IGVsc2UgaWYgKHMud2FsbENveW90ZVRpbWVyID4gMCAmJiBzLmxhc3RXYWxsRGlyICE9PSAwKSB7XG4gICAgICBjb25zdCBraWNrRGlyID0gLXMubGFzdFdhbGxEaXI7XG4gICAgICBzLnZ4ID0ga2lja0RpciAqIFdBTExfSlVNUF9WWDtcbiAgICAgIHMudnkgPSBXQUxMX0pVTVBfVlk7XG4gICAgICBzLmZhY2luZyA9IGtpY2tEaXI7XG4gICAgICBzLndhbGxTbGlkaW5nID0gZmFsc2U7XG4gICAgICBzLndhbGxDb3lvdGVUaW1lciA9IDA7XG4gICAgICBzLmp1bXBCdWZmZXJUaW1lciA9IDA7XG4gICAgICBzLndhbGxKdW1wTG9ja1RpbWVyID0gV0FMTF9KVU1QX0xPQ0tfVElNRTtcbiAgICAgIHMuc3F1YXNoWCA9IDAuNzg7XG4gICAgICBzLnNxdWFzaFkgPSAxLjI1O1xuICAgICAgZXZlbnRzLndhbGxKdW1wZWQgPSB0cnVlO1xuICAgICAgZXZlbnRzLndhbGxKdW1wWCA9IHMueCArIHMubGFzdFdhbGxEaXIgKiBNT05LRVlfSEFMRl9XO1xuICAgICAgZXZlbnRzLndhbGxKdW1wWSA9IHMueSAtIE1PTktFWV9IRUlHSFQgKiAwLjU7XG4gICAgICBldmVudHMud2FsbEp1bXBEaXIgPSBraWNrRGlyO1xuICAgIH1cbiAgfVxuXG4gIC8vIFZhcmlhYmxlIGp1bXAgaGVpZ2h0OiBnZW50bHkgY3V0IHVwd2FyZCB2ZWxvY2l0eSBpZiBqdW1wIGJ1dHRvbiBpcyByZWxlYXNlZCBlYXJseVxuICBpZiAoIWlucHV0Lmp1bXBIZWxkICYmIHMudnkgPCAtMjIwKSB7XG4gICAgcy52eSAqPSBNYXRoLnBvdyhKVU1QX0NVVF9NVUxULCBkdCAqIDE2KTtcbiAgfVxuXG4gIC8vIEdyYXZpdHkgKHNsaWdodGx5IHNuYXBwaWVyIHdoZW4gZmFsbGluZywgc2xvd2VkIHdoZW4gd2FsbC1zbGlkaW5nKVxuICBjb25zdCBncmF2TXVsdCA9IHMudnkgPiAwID8gRkFMTF9HUkFWSVRZX01VTFQgOiAxO1xuICBzLnZ5ID0gTWF0aC5taW4oTUFYX0ZBTExfU1BFRUQsIHMudnkgKyBHUkFWSVRZICogZ3Jhdk11bHQgKiBkdCk7XG5cbiAgaWYgKHMud2FsbFNsaWRpbmcgJiYgcy52eSA+IFdBTExfU0xJREVfU1BFRUQpIHtcbiAgICBzLnZ5ID0gV0FMTF9TTElERV9TUEVFRDtcbiAgfVxuXG4gIC8vIEludGVncmF0ZSBNb25rZXkgWCAmIHJlc29sdmUgY29sbGlzaW9uc1xuICBzLnggKz0gcy52eCAqIGR0O1xuICBmb3IgKGNvbnN0IHIgb2YgY29sbGlkZXJzKSB7XG4gICAgY29uc3QgbUxlZnQgPSBzLnggLSBNT05LRVlfSEFMRl9XO1xuICAgIGNvbnN0IG1SaWdodCA9IHMueCArIE1PTktFWV9IQUxGX1c7XG4gICAgY29uc3QgbVRvcCA9IHMueSAtIE1PTktFWV9IRUlHSFQ7XG4gICAgY29uc3QgbUJvdHRvbSA9IHMueTtcbiAgICBpZiAobVJpZ2h0ID4gci54ICYmIG1MZWZ0IDwgci54ICsgci53ICYmIG1Cb3R0b20gPiByLnkgKyA0ICYmIG1Ub3AgPCByLnkgKyByLmggLSA0KSB7XG4gICAgICBpZiAocy52eCA+IDApIHtcbiAgICAgICAgcy54ID0gci54IC0gTU9OS0VZX0hBTEZfVztcbiAgICAgICAgcy52eCA9IDA7XG4gICAgICB9IGVsc2UgaWYgKHMudnggPCAwKSB7XG4gICAgICAgIHMueCA9IHIueCArIHIudyArIE1PTktFWV9IQUxGX1c7XG4gICAgICAgIHMudnggPSAwO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIC8vIEludGVncmF0ZSBNb25rZXkgWSAmIHJlc29sdmUgY29sbGlzaW9uc1xuICBjb25zdCBwcmV2VnkgPSBzLnZ5O1xuICBjb25zdCB3YXNPbkdyb3VuZCA9IHMub25Hcm91bmQ7XG4gIHMub25Hcm91bmQgPSBmYWxzZTtcbiAgcy5zdGFuZGluZ09uSWQgPSBudWxsO1xuICBzLnkgKz0gcy52eSAqIGR0O1xuXG4gIGZvciAoY29uc3QgciBvZiBjb2xsaWRlcnMpIHtcbiAgICBjb25zdCBtTGVmdCA9IHMueCAtIE1PTktFWV9IQUxGX1cgKyAyO1xuICAgIGNvbnN0IG1SaWdodCA9IHMueCArIE1PTktFWV9IQUxGX1cgLSAyO1xuICAgIGNvbnN0IG1Ub3AgPSBzLnkgLSBNT05LRVlfSEVJR0hUO1xuICAgIGNvbnN0IG1Cb3R0b20gPSBzLnk7XG4gICAgaWYgKG1SaWdodCA+IHIueCAmJiBtTGVmdCA8IHIueCArIHIudyAmJiBtQm90dG9tID4gci55ICYmIG1Ub3AgPCByLnkgKyByLmgpIHtcbiAgICAgIGlmIChzLnZ5ID49IDApIHtcbiAgICAgICAgcy55ID0gci55O1xuICAgICAgICBzLnZ5ID0gMDtcbiAgICAgICAgcy5vbkdyb3VuZCA9IHRydWU7XG4gICAgICAgIHMuc3RhbmRpbmdPbklkID0gci5pZDtcbiAgICAgICAgaWYgKCF3YXNPbkdyb3VuZCAmJiBwcmV2VnkgPiA0NDApIHtcbiAgICAgICAgICBzLnNxdWFzaFggPSAxLjI2O1xuICAgICAgICAgIHMuc3F1YXNoWSA9IDAuNzY7XG4gICAgICAgICAgZXZlbnRzLmxhbmRlZEhlYXZ5ID0gdHJ1ZTtcbiAgICAgICAgfVxuICAgICAgfSBlbHNlIHtcbiAgICAgICAgcy55ID0gci55ICsgci5oICsgTU9OS0VZX0hFSUdIVDtcbiAgICAgICAgcy52eSA9IDA7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgLy8gVXBkYXRlIHdhbGwgY29udGFjdCAmIHdhbGwtc2xpZGluZyBzdGF0ZVxuICBpZiAocy5vbkdyb3VuZCkge1xuICAgIHMud2FsbERpciA9IDA7XG4gICAgcy53YWxsU2xpZGluZyA9IGZhbHNlO1xuICB9IGVsc2Uge1xuICAgIHMud2FsbERpciA9IGRldGVjdFdhbGxDb250YWN0KHMsIGNvbGxpZGVycyk7XG4gICAgY29uc3QgcHJlc3NpbmdJbnRvV2FsbCA9IHMud2FsbERpciAhPT0gMCAmJiBpbnB1dC5tb3ZlWCAqIHMud2FsbERpciA+IDAuMTtcbiAgICBjb25zdCBnZW50bGVDb250YWN0U2xpZGUgPSBzLndhbGxEaXIgIT09IDAgJiYgcy52eSA+IDMwICYmIE1hdGguYWJzKGlucHV0Lm1vdmVYKSA8IDAuMTtcbiAgICBzLndhbGxTbGlkaW5nID0gKHByZXNzaW5nSW50b1dhbGwgfHwgZ2VudGxlQ29udGFjdFNsaWRlKSAmJiBzLnZ5ID4gMDtcbiAgICBpZiAocy53YWxsU2xpZGluZyAmJiBzLnZ5ID4gV0FMTF9TTElERV9TUEVFRCkge1xuICAgICAgcy52eSA9IFdBTExfU0xJREVfU1BFRUQ7XG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIGV2ZW50cztcbn1cbiJdLAogICJtYXBwaW5ncyI6ICI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUE7QUFBQTtBQUFBLGFBQU8sVUFBVSxXQUFXO0FBQUE7QUFBQTs7O0FDQTVCO0FBQUE7QUFBQTtBQUVBLFVBQUksTUFBTSxPQUFPLFVBQVU7QUFBM0IsVUFDSSxTQUFTO0FBU2IsZUFBUyxTQUFTO0FBQUEsTUFBQztBQVNuQixVQUFJLE9BQU8sUUFBUTtBQUNqQixlQUFPLFlBQVksdUJBQU8sT0FBTyxJQUFJO0FBTXJDLFlBQUksQ0FBQyxJQUFJLE9BQU8sRUFBRSxVQUFXLFVBQVM7QUFBQSxNQUN4QztBQVdBLGVBQVMsR0FBRyxJQUFJLFNBQVMsTUFBTTtBQUM3QixhQUFLLEtBQUs7QUFDVixhQUFLLFVBQVU7QUFDZixhQUFLLE9BQU8sUUFBUTtBQUFBLE1BQ3RCO0FBYUEsZUFBUyxZQUFZLFNBQVMsT0FBTyxJQUFJLFNBQVMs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QUc7QUFBQSxNQUM5RTtBQUFBO0FBQUEsTUFFQSxTQUFTO0FBQUEsUUFDUCxFQUFFLElBQUksU0FBUyxHQUFHLEtBQUssR0FBRyxLQUFLLE9BQU8sRUFBRTtBQUFBLFFBQ3hDLEVBQUUsSUFBSSxTQUFTLEdBQUcsS0FBSyxHQUFHLE1BQU0sT0FBTyxFQUFFO0FBQUEsUUFDekMsRUFBRSxJQUFJLFNBQVMsR0FBRyxLQUFLLEdBQUcsTUFBTSxPQUFPLEVBQUU7QUFBQSxRQUN6QyxFQUFFLElBQUksU0FBUyxHQUFHLEtBQUssR0FBRyxNQUFNLE9BQU8sRUFBRTtBQUFBLFFBQ3pDLEVBQUUsSUFBSSxTQUFTLEdBQUcsTUFBTSxHQUFHLE1BQU0sT0FBTyxHQUFHLFNBQVMsS0FBSztBQUFBLFFBQ3pELEVBQUUsSUFBSSxTQUFTLEdBQUcsS0FBSyxHQUFHLE1BQU0sT0FBTyxFQUFFO0FBQUEsUUFDekMsRUFBRSxJQUFJLFNBQVMsR0FBRyxLQUFLLEdBQUcsTUFBTSxPQUFPLEVBQUU7QUFBQSxRQUN6QyxFQUFFLElBQUksU0FBUyxHQUFHLEtBQUssR0FBRyxNQUFNLE9BQU8sRUFBRTtBQUFBLFFBQ3pDLEVBQUUsSUFBSSxTQUFTLEdBQUcsS0FBSyxHQUFHLE1BQU0sT0FBTyxFQUFFO0FBQUEsUUFDekMsRUFBRSxJQUFJLFVBQVUsR0FBRyxLQUFLLEdBQUcsT0FBTyxPQUFPLEVBQUU7QUFBQSxRQUMzQyxFQUFFLElBQUksVUFBVSxHQUFHLE1BQU0sR0FBRyxPQUFPLE9BQU8sR0FBRyxTQUFTLEtBQUs7QUFBQSxRQUMzRCxFQUFFLElBQUksVUFBVSxHQUFHLEtBQUssR0FBRyxPQUFPLE9BQU8sRUFBRTtBQUFBLFFBQzNDLEVBQUUsSUFBSSxVQUFVLEdBQUcsS0FBSyxHQUFHLE9BQU8sT0FBTyxFQUFFO0FBQUEsUUFDM0MsRUFBRSxJQUFJLFVBQVUsR0FBRyxLQUFLLEdBQUcsT0FBTyxPQUFPLEVBQUU7QUFBQSxRQUMzQyxFQUFFLElBQUksVUFBVSxHQUFHLEtBQUssR0FBRyxPQUFPLE9BQU8sRUFBRTtBQUFBLFFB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SSxTQUFTLEdBQUcsS0FBSyxHQUFHLE1BQU0sR0FBRyxLQUFLLEdBQUcsS0FBSyxPQUFPLFNBQVM7QUFBQSxRQUNoRSxFQUFFLElBQUksU0FBUyxHQUFHLEtBQUssR0FBRyxNQUFNLEdBQUcsS0FBSyxHQUFHLEtBQUssT0FBTyxTQUFTO0FBQUEsUUFDaEUsRUFBRSxJQUFJLFNBQVMsR0FBRyxLQUFLLEdBQUcsTUFBTSxHQUFHLEtBQUssR0FBRyxLQUFLLE9BQU8sU0FBUztBQUFBLFFBQ2hFLEVBQUUsSUFBSSxTQUFTLEdBQUcsTUFBTSxHQUFHLE1BQU0sR0FBRyxLQUFLLEdBQUcsR0FBRztBQUFBO0FBQUEsUUFHL0MsRUFBRSxJQUFJLFdBQVcsR0FBRyxNQUFNLEdBQUcsTUFBTSxHQUFHLEtBQUssR0FBRyxHQUFHO0FBQUE7QUFBQSxRQUdqRCxFQUFFLElBQUksU0FBUyxHQUFHLEtBQUssR0FBRyxNQUFNLEdBQUcsS0FBSyxHQUFHLElBQUksT0FBTyxTQUFTO0FBQUEsUUFDL0QsRUFBRSxJQUFJLFNBQVMsR0FBRyxLQUFLLEdBQUcsTUFBTSxHQUFHLEtBQUssR0FBRyxJQUFJLE9BQU8sU0FBUztBQUFBO0FBQUEsUUFHL0QsRUFBRSxJQUFJLFVBQVUsR0FBRyxJQUFJLEdBQUcsTUFBTSxHQUFHLEtBQUssR0FBRyxHQUFHO0FBQUE7QUFBQSxRQUU5QyxFQUFFLElBQUksVUFBVSxHQUFHLEtBQUssR0FBRyxNQUFNLEdBQUcsS0FBSyxHQUFHLElBQUksT0FBTyxTQUFTO0FBQUE7QUFBQSxRQUdoRSxFQUFFLElBQUksU0FBUyxHQUFHLEtBQUssR0FBRyxPQUFPLEdBQUcsS0FBSyxHQUFHLElBQUksT0FBTyxTQUFTO0FBQUEsUUFDaEUsRUFBRSxJQUFJLFNBQVMsR0FBRyxLQUFLLEdBQUcsT0FBTyxHQUFHLEtBQUssR0FBRyxJQUFJLE9BQU8sU0FBUztBQUFBLFFBQ2hFLEVBQUUsSUFBSSxTQUFTLEdBQUcsS0FBSyxHQUFHLE9BQU8sR0FBRyxLQUFLLEdBQUcsSUFBSSxPQUFPLFNBQVM7QUFBQTtBQUFBLFFBRWhFLEVBQUUsSUFBSSxVQUFVLEdBQUcsTUFBTSxHQUFHLE9BQU8sR0FBRyxLQUFLLEdBQUcsR0FBRztBQUFBO0FBQUEsUUFHakQsRUFBRSxJQUFJLFVBQVUsR0FBRyxLQUFLLEdBQUcsT0FBTyxHQUFHLEtBQUssR0FBRyxJQUFJLE9BQU8sU0FBUztBQUFBLFFBQ2pFLEVBQUUsSUFBSSxVQUFVLEdBQUcsS0FBSyxHQUFHLE9BQU8sR0FBRyxLQUFLLEdBQUcsSUFBSSxPQUFPLFNBQVM7QUFBQTtBQUFBLFFBRWpFLEVBQUUsSUFBSSxXQUFXLEdBQUcsSUFBSSxHQUFHLE9BQU8sR0FBRyxLQUFLLEdBQUcsR0FBRztBQUFBO0FBQUEsUUFHaEQsRUFBRSxJQUFJLFVBQVUsR0FBRyxJQUFJLEdBQUcsT0FBTyxHQUFHLEtBQUssR0FBRyxHQUFHO0FBQUEsUUFDL0MsRUFBRSxJQUFJLFdBQVcsR0FBRyxLQUFLLEdBQUcsT0FBTyxHQUFHLEtBQUssR0FBRyxJQUFJLE9BQU8sU0FBUztBQUFBO0FBQUEsUUFHbEUsRUFBRSxJQUFJLFVBQVUsR0FBRyxLQUFLLEdBQUcsT0FBTyxHQUFHLEtBQUssR0FBRyxJQUFJLE9BQU8sU0FBUztBQUFBLFFBQ2pFLEVBQUUsSUFBSSxVQUFVLEdBQUcsS0FBSyxHQUFHLE9BQU8sR0FBRyxLQUFLLEdBQUcsSUFBSSxPQUFPLFNBQVM7QUFBQSxRQUNqRSxFQUFFLElBQUksVUFBVSxHQUFHLEtBQUssR0FBRyxPQUFPLEdBQUcsS0FBSyxHQUFHLElBQUksT0FBTyxTQUFTO0FBQUEsUUFDakUsRUFBRSxJQUFJLFVBQVUsR0FBRyxLQUFLLEdBQUcsT0FBTyxHQUFHLEtBQUssR0FBRyxJQUFJLE9BQU8sU0FBUztBQUFBLFFBQ2pFLEVBQUUsSUFBSSxVQUFVLEdBQUcsS0FBSyxHQUFHLE9BQU8sR0FBRyxLQUFLLEdBQUcsSUFBSSxPQUFPLFNBQVM7QUFBQTtBQUFBLFFBRWpFLEVBQUUsSUFBSSxXQUFXLEdBQUcsTUFBTSxHQUFHLE9BQU8sR0FBRyxLQUFLLEdBQUcsR0FBRztBQUFBO0FBQUEsUUFHbEQsRUFBRSxJQUFJLGFBQWEsR0FBRyxLQUFLLEdBQUcsT0FBTyxHQUFHLEtBQUssR0FBRyxHQUFHO0FBQUEsTUFDckQ7QUFBQSxNQUNBLFNBQVMsQ0FBQztBQUFBLE1BQ1YsYUFBYTtBQUFBLFFBQ1gsRUFBRSxJQUFJLFdBQVcsR0FBRyxLQUFLLEdBQUcsTUFBTSxPQUFPLG9CQUFvQixjQUFjLEdBQUc7QUFBQSxRQUM5RSxFQUFFLElBQUksV0FBVyxHQUFHLEtBQUssR0FBRyxPQUFPLE9BQU8saUJBQWlCLGNBQWMsR0FBRztBQUFBLE1BQzlFO0FBQUE7QUFBQSxNQUVBLFNBQVM7QUFBQSxRQUNQLEVBQUUsSUFBSSxTQUFTLEdBQUcsS0FBSyxHQUFHLE1BQU0sT0FBTyxFQUFFO0FBQUEsUUFDekMsRUFBRSxJQUFJLFNBQVMsR0FBRyxLQUFLLEdBQUcsTUFBTSxPQUFPLEVBQUU7QUFBQSxRQUN6QyxFQUFFLElBQUksU0FBUyxHQUFHLEtBQUssR0FBRyxNQUFNLE9BQU8sRUFBRTtBQUFBLFFBQ3pDLEVBQUUsSUFBSSxTQUFTLEdBQUcsTUFBTSxHQUFHLE1BQU0sT0FBTyxFQUFFO0FBQUE7QUFBQSxRQUUxQyxFQUFFLElBQUksU0FBUyxHQUFHLE1BQU0sR0FBRyxNQUFNLE9BQU8sR0FBRyxTQUFTLE1BQU0sVUFBVSxLQUFLO0FBQUEsUUFFekUsRUFBRSxJQUFJLFNBQVMsR0FBRyxLQUFLLEdBQUcsTUFBTSxPQUFPLEVBQUU7QUFBQSxRQUN6QyxFQUFFLElBQUksU0FBUyxHQUFHLEtBQUssR0FBRyxNQUFNLE9BQU8sRUFBRTtBQUFBLFFBQ3pDLEVBQUUsSUFBSSxTQUFTLEdBQUcsS0FBSyxHQUFHLE1BQU0sT0FBTyxFQUFFO0FBQUEsUUFDekMsRUFBRSxJQUFJLFNBQVMsR0FBRyxLQUFLLEdBQUcsT0FBTyxPQUFPLEVBQUU7QUFBQSxRQUMxQyxFQUFFLElBQUksU0FBUyxHQUFHLEtBQUssR0FBRyxPQUFPLE9BQU8sRUFBRTtBQUFBLFFBQzFDLEVBQUUsSUFBSSxVQUFVLEdBQUcsS0FBSyxHQUFHLE9BQU8sT0FBTyxHQUFHLFNBQVMsS0FBSztBQUFBLFFBQzFELEVBQUUsSUFBSSxVQUFVLEdBQUcsTUFBTSxHQUFHLE9BQU8sT0FBTyxFQUFFO0FBQUEsUUFDNUMsRUFBRSxJQUFJLFVBQVUsR0FBRyxLQUFLLEdBQUcsT0FBTyxPQUFPLEVBQUU7QUFBQSxRQUMzQyxFQUFFLElBQUksVUFBVSxHQUFHLEtBQUssR0FBRyxPQUFPLE9BQU8sRUFBRTtBQUFBLFFBQzNDLEVBQUUsSUFBSSxVQUFVLEdBQUcsS0FBSyxHQUFHLE9BQU8sT0FBTyxFQUFFO0FBQUE7QUFBQSxRQUczQyxFQUFFLElBQUksU0FBUyxHQUFHLEtBQUssR0FBRyxPQUFPLE9BQU8sR0FBRyxTQUFTLE1BQU0sVUFBVSxLQUFLO0FBQUEsUUFFekUsRUFBRSxJQUFJLFVBQVUsR0FBRyxLQUFLLEdBQUcsT0FBTyxPQUFPLEVBQUU7QUFBQSxRQUMzQyxFQUFFLElBQUksVUFBVSxHQUFHLEtBQUssR0FBRyxPQUFPLE9BQU8sR0FBRyxTQUFTLEtBQUs7QUFBQSxRQUMxRCxFQUFFLElBQUksVUFBVSxHQUFHLEtBQUssR0FBRyxPQUFPLE9BQU8sRUFBRTtBQUFBLFFBQzNDLEVBQUUsSUFBSSxVQUFVLEdBQUcsS0FBSyxHQUFHLE9BQU8sT0FBTyxFQUFFO0FBQUE7QUFBQSxRQUUzQyxFQUFFLElBQUksU0FBUyxHQUFHLE1BQU0sR0FBRyxPQUFPLE9BQU8sR0FBRyxTQUFTLE1BQU0sVUFBVSxLQUFLO0FBQUEsUUFFMUUsRUFBRSxJQUFJLFVBQVUsR0FBRyxLQUFLLEdBQUcsT0FBTyxPQUFPLEVBQUU7QUFBQSxRQUMzQyxFQUFFLElBQUksVUFBVSxHQUFHLEtBQUssR0FBRyxPQUFPLE9BQU8sRUFBRTtBQUFBLFFBQzNDLEVBQUUsSUFBSSxVQUFVLEdBQUcsS0FBSyxHQUFHLE9BQU8sT0FBTyxHQUFHLFNBQVMsS0FBSztBQUFBLE1BQzVEO0FBQUEsSUFDRjtBQUFBLEVBQ0Y7QUFFQSxXQUFTLGVBQTBCO0FBRWpDLFdBQU87QUFBQSxNQUNMLElBQUk7QUFBQSxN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S0FBSztBQUFBLFFBQ3hELEVBQUUsSUFBSSxTQUFTLEdBQUcsS0FBSyxHQUFHLE1BQU0sT0FBTyxFQUFFO0FBQUEsUUFDekMsRUFBRSxJQUFJLFNBQVMsR0FBRyxLQUFLLEdBQUcsTUFBTSxPQUFPLEVBQUU7QUFBQSxRQUN6QyxFQUFFLElBQUksU0FBUyxHQUFHLEtBQUssR0FBRyxNQUFNLE9BQU8sRUFBRTtBQUFBLFFBRXpDLEVBQUUsSUFBSSxTQUFTLEdBQUcsS0FBSyxHQUFHLE9BQU8sT0FBTyxFQUFFO0FBQUEsUUFDMUMsRUFBRSxJQUFJLFNBQVMsR0FBRyxLQUFLLEdBQUcsT0FBTyxPQUFPLEVBQUU7QUFBQSxRQUMxQyxFQUFFLElBQUksU0FBUyxHQUFHLE1BQU0sR0FBRyxPQUFPLE9BQU8sR0FBRyxTQUFTLEtBQUs7QUFBQSxRQUMxRCxFQUFFLElBQUksVUFBVSxHQUFHLEtBQUssR0FBRyxPQUFPLE9BQU8sRUFBRTtBQUFBLFFBQzNDLEVBQUUsSUFBSSxVQUFVLEdBQUcsS0FBSyxHQUFHLE9BQU8sT0FBTyxFQUFFO0FBQUEsUUFDM0MsRUFBRSxJQUFJLFVBQVUsR0FBRyxLQUFLLEdBQUcsT0FBTyxPQUFPLEVBQUU7QUFBQSxRQUUzQyxFQUFFLElBQUksVUFBVSxHQUFHLEtBQUssR0FBRyxPQUFPLE9BQU8sRUFBRTtBQUFBLFFBQzNDLEVBQUUsSUFBSSxVQUFVLEdBQUcsS0FBSyxHQUFHLE9BQU8sT0FBTyxHQUFHLFNBQVMsS0FBSztBQUFBLFFBQzFELEVBQUUsSUFBSSxVQUFVLEdBQUcsTUFBTSxHQUFHLE9BQU8sT0FBTyxFQUFFO0FBQUEsUUFDNUMsRUFBRSxJQUFJLFVBQVUsR0FBRyxLQUFLLEdBQUcsT0FBTyxPQUFPLEVBQUU7QUFBQSxRQUMzQyxFQUFFLElBQUksVUFBVSxHQUFHLEtBQUssR0FBRyxPQUFPLE9BQU8sRUFBRTtBQUFBLFFBQzNDLEVBQUUsSUFBSSxVQUFVLEdBQUcsS0FBSyxHQUFHLE9BQU8sT0FBTyxFQUFFO0FBQUEsUUFFM0MsRUFBRSxJQUFJLFVBQVUsR0FBRyxLQUFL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QUcsS0FBSyxHQUFHLE9BQU8sR0FBRyxLQUFLLEdBQUcsSUFBSSxPQUFPLFNBQVM7QUFBQSxRQUNqRSxFQUFFLElBQUksVUFBVSxHQUFHLE1BQU0sR0FBRyxPQUFPLEdBQUcsS0FBSyxHQUFHLEdBQUc7QUFBQSxRQUNqRDtBQUFBLFVBQ0UsSUFBSTtBQUFBLFVBQ0osR0FBRztBQUFBLFVBQ0gsR0FBRztBQUFBLFVBQ0gsR0FBRztBQUFBLFVBQ0gsR0FBRztBQUFBLFVBQ0gsT0FBTztBQUFBLFVBQ1AsTUFBTSxFQUFFLE1BQU0sS0FBSyxPQUFPLEtBQUssT0FBTyxNQUFNLE9BQU8sSUFBSTtBQUFBLFVBQ3ZELGFBQWE7QUFBQSxRQUNmO0FBQUEsUUFDQSxFQUFFLElBQUksVUFBVSxHQUFHLEtBQUssR0FBRyxPQUFPLEdBQUcsS0FBSyxHQUFHLElBQUksT0FBTyxTQUFTO0FBQUE7QUFBQSxRQUdqRSxFQUFFLElBQUksVUFBVSxHQUFHLElBQUksR0FBRyxPQUFPLEdBQUcsS0FBSyxHQUFHLEdBQUc7QUFBQTtBQUFBLFFBRy9DLEVBQUUsSUFBSSxVQUFVLEdBQUcsS0FBSyxHQUFHLE9BQU8sR0FBRyxLQUFLLEdBQUcsSUFBSSxPQUFPLFNBQVM7QUFBQSxRQUNqRTtBQUFBLFVBQ0UsSUFBSTtBQUFBLFVBQ0osR0FBRztBQUFBLFVBQ0gsR0FBRztBQUFBLFVBQ0gsR0FBRztBQUFBLFVBQ0gsR0FBRztBQUFBLFVBQ0gsT0FBTztBQUFBLFVBQ1AsTUFBTSxFQUFFLE1BQU0sS0FBSyxPQUFPLEtBQUssT0FBTyxLQUFLLE9BQU8sRUFBRTtBQUFBLFVBQ3BELGFBQWE7QUFBQSxRQUNmO0FBQUEsUUFDQSxFQUFFLElBQUksVUFBVSxHQUFHLEtBQUssR0FBRyxPQUFPLEdBQUcsS0FBSyxHQUFHLEdBQUc7QUFBQSxRQUNoRDtBQUFBLFVBQ0UsSUFBSTtBQUFBLFVBQ0osR0FBRztBQUFBLFVBQ0gsR0FBRztBQUFBLFVBQ0gsR0FBRztBQUFBLFVBQ0gsR0FBRztBQUFBLFVBQ0gsT0FBTztBQUFBLFVBQ1AsTUFBTSxFQUFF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QUFLLEdBQUcsT0FBTyxPQUFPLEdBQUcsU0FBUyxLQUFLO0FBQUE7QUFBQSxRQUd6RCxFQUFFLElBQUksU0FBUyxHQUFHLEtBQUssR0FBRyxPQUFPLE9BQU8sRUFBRTtBQUFBLFFBQzFDLEVBQUUsSUFBSSxVQUFVLEdBQUcsS0FBSyxHQUFHLE9BQU8sT0FBTyxFQUFFO0FBQUEsUUFDM0MsRUFBRSxJQUFJLFVBQVUsR0FBRyxNQUFNLEdBQUcsT0FBTyxPQUFPLEdBQUcsU0FBUyxLQUFLO0FBQUEsUUFDM0QsRUFBRSxJQUFJLFVBQVUsR0FBRyxLQUFLLEdBQUcsT0FBTyxPQUFPLEVBQUU7QUFBQSxRQUMzQyxFQUFFLElBQUksVUFBVSxHQUFHLEtBQUssR0FBRyxPQUFPLE9BQU8sRUFBRTtBQUFBLFFBQzNDLEVBQUUsSUFBSSxVQUFVLEdBQUcsS0FBSyxHQUFHLE9BQU8sT0FBTyxFQUFFO0FBQUEsUUFDM0MsRUFBRSxJQUFJLFVBQVUsR0FBRyxLQUFLLEdBQUcsT0FBTyxPQUFPLEVBQUU7QUFBQSxRQUMzQyxFQUFFLElBQUksVUFBVSxHQUFHLE1BQU0sR0FBRyxPQUFPLE9BQU8sR0FBRyxTQUFTLE1BQU0sVUFBVSxLQUFLO0FBQUE7QUFBQSxRQUczRSxFQUFFLElBQUksVUFBVSxHQUFHLEtBQUssR0FBRyxPQUFPLE9BQU8sRUFBRTtBQUFBLFFBQzNDLEVBQUUsSUFBSSxVQUFVLEdBQUcsS0FBSyxHQUFHLE9BQU8sT0FBTyxFQUFFO0FBQUEsUUFDM0MsRUFBRSxJQUFJLFVBQVUsR0FBRyxLQUFLLEdBQUcsT0FBTyxPQUFPLEVBQUU7QUFBQSxRQUMzQyxFQUFFLElBQUksVUFBVSxHQUFHLE1BQU0sR0FBRyxPQUFPLE9BQU8sR0FBRyxTQUFTLEtBQUs7QUFBQSxRQUMzRCxFQUFFLElBQUksVUFBVSxHQUFHLEtBQUssR0FBRyxPQUFPLE9BQU8sRUFBRTtBQUFBLFFBQzNDLEVBQUUsSUFBSSxVQUFVLEdBQUcsS0FBSyxHQUFHLE9BQU8sT0FBTyxFQUFFO0FBQUEsUUFDM0MsRUFBRSxJQUFJLFVBQVUsR0FBRyxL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O0FBQUEsTUFDbkQ7QUFDQSxVQUFJLGlCQUFpQixlQUFlLElBQUk7QUFDeEMsVUFBSSxpQkFBaUIsYUFBYSxFQUFFO0FBQ3BDLFVBQUksaUJBQWlCLGlCQUFpQixFQUFFO0FBQ3hDLFVBQUksaUJBQWlCLGdCQUFnQixFQUFFO0FBQUEsSUFDekM7QUFFQSxrQkFBYyxjQUFjLEVBQUU7QUFDOUIsa0JBQWMsZUFBZSxDQUFDO0FBRTlCLGlCQUFhLGlCQUFpQixlQUFlLENBQUMsTUFBTTtBQUNsRCxRQUFFLGVBQWU7QUFDakIsUUFBRSxnQkFBZ0I7QUFDbEIsbUJBQWEsVUFBVSxJQUFJLFFBQVE7QUFDbkMsWUFBTSxxQkFBcUI7QUFBQSxJQUM3QixDQUFDO0FBQ0QsVUFBTSxVQUFVLENBQUMsTUFBb0I7QUFDbkMsUUFBRSxlQUFlO0FBQ2pCLFFBQUUsZ0JBQWdCO0FBQ2xCLG1CQUFhLFVBQVUsT0FBTyxRQUFRO0FBQ3RDLFlBQU0sbUJBQW1CO0FBQUEsSUFDM0I7QUFDQSxpQkFBYSxpQkFBaUIsYUFBYSxPQUFPO0FBQ2xELGlCQUFhLGlCQUFpQixpQkFBaUIsT0FBTztBQUN0RCxpQkFBYSxpQkFBaUIsZ0JBQWdCLE9BQU87QUFBQSxFQUN2RDtBQUVBLE9BQUs7IiwKICAibmFtZXMiOiBbIkV2ZW50RW1pdHRlciIsICJpbXBvcnRfcGhhc2VyIiwgIkV2ZW50RW1pdHRlciIsICJQaGFzZXIiLCAiUGhhc2VyIl0KfQo=
