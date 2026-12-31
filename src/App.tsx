import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import './App.css';
import {
  BROADCAST_TICKERS,
  COLOR_PALETTES,
  EVENT_CONFIG,
  PYRO_ARSENAL,
  SCENERIES,
  type PyroCategory,
  type PyroId,
  type SceneryId,
} from './config/newYearConfig';
import { FireworksEngine, type EngineSnapshot } from './engine/fireworksEngine';
import { soundEngine } from './engine/soundEngine';
import {
  BoltIcon,
  EyeIcon,
  SixelBurstMosaic,
  SoundOffIcon,
  SoundOnIcon,
  SparkIcon,
  TimerIcon,
} from './components/TeletextIcons';
import { computeCountdown, formatClock, getTargetMidnightMs, pad2 } from './utils/countdown';

type ArsenalFilter = 'all' | PyroCategory;

function buildCustomPalette(hex: string): string[] {
  return [hex, '#ffffff', '#ffff00'];
}

export function App() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const engineRef = useRef<FireworksEngine | null>(null);
  const colorInputRef = useRef<HTMLInputElement | null>(null);
  const pointerDownRef = useRef(false);
  const pointerPosRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const prevUnlockedRef = useRef(false);
  const hasExplicitlyMutedRef = useRef(false);
  const lastSpokenSecondRef = useRef<number | null>(null);

  const [scenery, setScenery] = useState<SceneryId>('kalye');
  const [arsenalFilter, setArsenalFilter] = useState<ArsenalFilter>('all');
  const [selectedPyro, setSelectedPyro] = useState<PyroId>('piccolo');
  const [randomPyroMode, setRandomPyroMode] = useState(false);
  const [selectedPaletteId, setSelectedPaletteId] = useState<string>('fiesta');
  const [customHex, setCustomHex] = useState<string>('#ff5e36');

  const [isRevealed, setIsRevealed] = useState(false);
  const [rehearsalTargetMs, setRehearsalTargetMs] = useState<number | null>(null);
  const [showMidnightBanner, setShowMidnightBanner] = useState(false);
  const [lockNotice, setLockNotice] = useState<string | null>(null);

  const [isMuted, setIsMuted] = useState(true);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [autoSpam, setAutoSpam] = useState(false);
  const [hudHidden, setHudHidden] = useState(false);

  const [nowMs, setNowMs] = useState(() => Date.now());
  const [stats, setStats] = useState<EngineSnapshot>({
    shotsFired: 0,
    activeParticles: 0,
    lastCallout: null,
  });
  const [tickerIdx, setTickerIdx] = useState(0);

  const realTargetMs = useMemo(
    () => getTargetMidnightMs(EVENT_CONFIG.targetYear, EVENT_CONFIG.targetMonthIndex, EVENT_CONFIG.targetDay),
    []
  );

  const activeTargetMs = rehearsalTargetMs ?? realTargetMs;
  const countdown = useMemo(() => computeCountdown(activeTargetMs, nowMs), [activeTargetMs, nowMs]);
  const isUnlocked = countdown.isComplete || isRevealed;
  const isPreRealMidnight = nowMs < realTargetMs;

  const activeColors = useMemo(() => {
    if (selectedPaletteId === 'custom') {
      return buildCustomPalette(customHex);
    }
    return COLOR_PALETTES.find((p) => p.id === selectedPaletteId)?.colors ?? COLOR_PALETTES[0].colors;
  }, [selectedPaletteId, customHex]);

  const activeSceneryDef = useMemo(
    () => SCENERIES.find((s) => s.id === scenery) ?? SCENERIES[0],
    [scenery]
  );

  const activePyroDef = useMemo(
    () => PYRO_ARSENAL.find((p) => p.id === selectedPyro) ?? PYRO_ARSENAL[0],
    [selectedPyro]
  );

  const filteredArsenal = useMemo(() => {
    if (arsenalFilter === 'all') return PYRO_ARSENAL;
    return PYRO_ARSENAL.filter((item) => item.category === arsenalFilter);
  }, [arsenalFilter]);

  const pickPyroToFire = useCallback((): PyroId => {
    if (!randomPyroMode) return selectedPyro;
    return PYRO_ARSENAL[Math.floor(Math.random() * PYRO_ARSENAL.length)].id;
  }, [randomPyroMode, selectedPyro]);

  useEffect(() => {
    const id = window.setInterval(() => {
      setNowMs(Date.now());
    }, 250);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const id = window.setInterval(() => {
      setTickerIdx((prev) => (prev + 1) % BROADCAST_TICKERS.length);
    }, 5000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const engine = new FireworksEngine(canvas, (snap) => {
      setStats(snap);
    });
    engineRef.current = engine;
    engine.start();

    const handleResize = () => {
      engine.resize();
    };
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      engine.stop();
      engineRef.current = null;
    };
  }, []);

  useEffect(() => {
    engineRef.current?.setScenery(scenery);
  }, [scenery]);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      engineRef.current?.resize();
    });
    return () => window.cancelAnimationFrame(id);
  }, [hudHidden]);

  // Spoken final 10-second countdown voice + broadcast pips
  useEffect(() => {
    if (isUnlocked) {
      lastSpokenSecondRef.current = null;
      return;
    }
    const inFinalTen =
      countdown.totalMs > 0 &&
      countdown.days === 0 &&
      countdown.hours === 0 &&
      countdown.minutes === 0 &&
      countdown.seconds >= 1 &&
      countdown.seconds <= 10;

    if (!inFinalTen) {
      lastSpokenSecondRef.current = null;
      return;
    }

    if (lastSpokenSecondRef.current !== countdown.seconds) {
      lastSpokenSecondRef.current = countdown.seconds;
      soundEngine.playCountdownPip(countdown.seconds);
      if (voiceEnabled && !isMuted) {
        soundEngine.speakCountdown(String(countdown.seconds), countdown.seconds <= 3);
      }
    }
  }, [isUnlocked, countdown, voiceEnabled, isMuted]);

  // Trigger Midnight Barrage & spoken greeting when crossing locked -> unlocked
  useEffect(() => {
    if (isUnlocked && !prevUnlockedRef.current) {
      setLockNotice(null);
      setShowMidnightBanner(true);
      soundEngine.playMidnightChime();
      if (voiceEnabled && !isMuted) {
        soundEngine.speakCountdown('Happy New Year twenty twenty-seven!', true);
      }
      engineRef.current?.triggerMidnightBarrage(activeColors);
    }
    prevUnlockedRef.current = isUnlocked;
  }, [isUnlocked, activeColors, voiceEnabled, isMuted]);

  useEffect(() => {
    if (!showMidnightBanner) return;
    const id = window.setTimeout(() => {
      setShowMidnightBanner(false);
    }, 4500);
    return () => window.clearTimeout(id);
  }, [showMidnightBanner]);

  useEffect(() => {
    if (!isUnlocked) return;
    const intervalMs = selectedPyro === 'piccolo' || randomPyroMode ? 85 : 135;
    const id = window.setInterval(() => {
      if (!pointerDownRef.current) return;
      const { x, y } = pointerPosRef.current;
      engineRef.current?.launchAt(x, y, pickPyroToFire(), activeColors);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [isUnlocked, selectedPyro, randomPyroMode, activeColors, pickPyroToFire]);

  useEffect(() => {
    if (!autoSpam || !isUnlocked) return;
    const id = window.setInterval(() => {
      engineRef.current?.launchRandomBurst(pickPyroToFire(), activeColors);
    }, 260);
    return () => window.clearInterval(id);
  }, [autoSpam, isUnlocked, activeColors, pickPyroToFire]);

  const toggleSound = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      hasExplicitlyMutedRef.current = next;
      soundEngine.setMuted(next);
      return next;
    });
  }, []);

  const isVoiceActive = voiceEnabled && !isMuted;

  const toggleVoice = useCallback(() => {
    if (voiceEnabled && !isMuted) {
      setVoiceEnabled(false);
      soundEngine.setVoiceEnabled(false);
      return;
    }
    hasExplicitlyMutedRef.current = false;
    setVoiceEnabled(true);
    setIsMuted(false);
    soundEngine.setVoiceEnabled(true);
    soundEngine.setMuted(false);
    soundEngine.speakCountdown('Countdown voice ready', false);
  }, [voiceEnabled, isMuted]);

  const resetToCountdown = useCallback(() => {
    if (Date.now() >= realTargetMs) return;
    soundEngine.stopSpeech();
    lastSpokenSecondRef.current = null;
    setRehearsalTargetMs(null);
    setIsRevealed(false);
    setAutoSpam(false);
    setShowMidnightBanner(false);
    setLockNotice(null);
  }, [realTargetMs]);

  const fireGrandBarrage = useCallback(() => {
    soundEngine.unlock();
    if (!isUnlocked) {
      setIsRevealed(true);
      return;
    }
    engineRef.current?.triggerMidnightBarrage(activeColors);
  }, [isUnlocked, activeColors]);

  const cycleScenery = useCallback(() => {
    setScenery((prev) => {
      const idx = SCENERIES.findIndex((s) => s.id === prev);
      return SCENERIES[(idx + 1) % SCENERIES.length].id;
    });
  }, []);

  const toggleRevealOrLock = useCallback(() => {
    soundEngine.unlock();
    if (isUnlocked) {
      if (Date.now() < realTargetMs) {
        resetToCountdown();
      } else {
        engineRef.current?.triggerMidnightBarrage(activeColors);
      }
      return;
    }
    setIsRevealed(true);
  }, [isUnlocked, realTargetMs, resetToCountdown, activeColors]);

  const startTenSecondTest = useCallback(() => {
    // Enable sound automatically on rehearsal gesture unless user explicitly muted
    if (isMuted && !hasExplicitlyMutedRef.current) {
      setIsMuted(false);
      soundEngine.setMuted(false);
    }
    soundEngine.unlock();
    lastSpokenSecondRef.current = null;
    const now = Date.now();
    setNowMs(now);
    setIsRevealed(false);
    setAutoSpam(false);
    setShowMidnightBanner(false);
    setLockNotice(null);
    setRehearsalTargetMs(now + EVENT_CONFIG.rehearsalSeconds * 1000);
  }, [isMuted]);

  const toggleAutoSpam = useCallback(() => {
    soundEngine.unlock();
    if (!isUnlocked) {
      setIsRevealed(true);
    }
    setAutoSpam((prev) => !prev);
  }, [isUnlocked]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      const key = e.key.toLowerCase();
      const matched = PYRO_ARSENAL.find((p) => p.keyShortcut === key);
      if (matched) {
        setRandomPyroMode(false);
        setSelectedPyro(matched.id);
        return;
      }
      if (key === 'x') {
        setRandomPyroMode((prev) => !prev);
      } else if (key === 's') {
        cycleScenery();
      } else if (key === 'r') {
        toggleRevealOrLock();
      } else if (key === 'm') {
        toggleSound();
      } else if (key === 'v') {
        toggleVoice();
      } else if (key === 'a') {
        toggleAutoSpam();
      } else if (key === 'h') {
        setHudHidden((prev) => !prev);
      } else if (key === ' ') {
        e.preventDefault();
        if (isUnlocked) {
          engineRef.current?.launchRandomBurst(pickPyroToFire(), activeColors);
        } else {
          setLockNotice(EVENT_CONFIG.countdownHint);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isUnlocked, activeColors, pickPyroToFire, cycleScenery, toggleRevealOrLock, toggleSound, toggleVoice, toggleAutoSpam]);

  const handleCanvasPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    soundEngine.unlock();
    if (!isUnlocked) {
      setLockNotice(EVENT_CONFIG.countdownHint);
      return;
    }
    pointerDownRef.current = true;
    pointerPosRef.current = { x: e.clientX, y: e.clientY };
    e.currentTarget.setPointerCapture(e.pointerId);
    engineRef.current?.launchAt(e.clientX, e.clientY, pickPyroToFire(), activeColors);
  };

  const handleCanvasPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!pointerDownRef.current) return;
    pointerPosRef.current = { x: e.clientX, y: e.clientY };
  };

  const handleCanvasPointerUp = () => {
    pointerDownRef.current = false;
  };

  const countdownString = `${pad2(countdown.days)}:${pad2(countdown.hours)}:${pad2(
    countdown.minutes
  )}:${pad2(countdown.seconds)}`;

  const liveClock = formatClock(new Date(nowMs));
  const sceneryIndex = SCENERIES.findIndex((s) => s.id === scenery) + 1;
  const groundCount = PYRO_ARSENAL.filter((p) => p.category === 'ground').length;
  const skyCount = PYRO_ARSENAL.filter((p) => p.category === 'sky').length;

  return (
    <div className={`tt-shell ${hudHidden ? 'tt-hud-hidden' : ''}`}>
      {!hudHidden && (
        <>
          <header className="tt-masthead">
            <div className="tt-brand">
              <SixelBurstMosaic />
              <span className="tt-brand-yellow">{EVENT_CONFIG.stationBrandLead}</span>
              <span className="tt-brand-cyan">{EVENT_CONFIG.stationBrandMid}</span>
              <span className="tt-brand-white">{EVENT_CONFIG.stationBrandTail}</span>
            </div>
            <div className="tt-station-meta">
              <span className="tt-page-num">{EVENT_CONFIG.stationPage}</span>
              <span className="tt-clock">{liveClock}</span>
            </div>
          </header>

          <nav className="tt-nav-row" aria-label="Broadcast channels and stage mode">
            <div className="tt-nav-tabs">
              {isPreRealMidnight &&
                (isUnlocked ? (
                  <button
                    type="button"
                    className="tt-nav-tab"
                    onClick={resetToCountdown}
                    title="Return to 2027 countdown lock screen"
                  >
                    100 COUNTDOWN
                  </button>
                ) : (
                  <span className="tt-nav-badge is-locked-flag" aria-label="Countdown locked until midnight">
                    100 LOCKED
                  </span>
                ))}
              {SCENERIES.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  className={`tt-nav-tab ${scenery === s.id ? 'is-active' : ''}`}
                  onClick={() => setScenery(s.id)}
                >
                  {s.navLabel}
                </button>
              ))}
            </div>

            <div className="tt-nav-actions">
              <span className="tt-top-status">{`SUBPAGE 0${sceneryIndex}/0${SCENERIES.length}`}</span>
              <button
                type="button"
                className={`tt-top-btn ${isVoiceActive ? 'is-active-green' : ''}`}
                onClick={toggleVoice}
                title="Toggle spoken 10-second countdown voice ([V])"
              >
                {isVoiceActive ? <SoundOnIcon /> : <SoundOffIcon />}
                {`[V] VOICE ${isVoiceActive ? 'ON' : 'OFF'}`}
              </button>
              {isUnlocked && (
                <button type="button" className="tt-top-btn is-barrage" onClick={fireGrandBarrage}>
                  <SparkIcon />
                  BARRAGE
                </button>
              )}
            </div>
          </nav>
        </>
      )}

      <main className="tt-main-grid">
        <section className="tt-stage-panel" aria-label="Interactive fireworks and firecrackers stage">
          <canvas
            ref={canvasRef}
            className="tt-stage-canvas"
            onPointerDown={handleCanvasPointerDown}
            onPointerMove={handleCanvasPointerMove}
            onPointerUp={handleCanvasPointerUp}
            onPointerCancel={handleCanvasPointerUp}
          />

          {!hudHidden && (
            <div className="tt-stage-strip">
              <div className={`tt-strip-badge ${isUnlocked ? 'is-celebrating' : ''}`}>
                <span>{`P${activeSceneryDef.pageCode} ${activeSceneryDef.navLabel.slice(4)}`}</span>
                <span>
                  {isUnlocked
                    ? `ACTIVE: ${randomPyroMode ? 'RANDOM CHAOS' : activePyroDef.name.toUpperCase()}`
                    : 'LOCKED UNTIL 00:00:00'}
                </span>
              </div>

              {isUnlocked && (
                <div className="tt-strip-badge is-celebrating">
                  <span>CLICK OR HOLD TO SPAM</span>
                  <span>{`SHOTS ${stats.shotsFired}`}</span>
                </div>
              )}
            </div>
          )}

          {!isUnlocked && (
            <div className="tt-countdown-overlay">
              <div className={`tt-countdown-box ${rehearsalTargetMs ? 'is-rehearsal' : ''}`}>
                <div className="tt-box-bar">
                  <span>
                    {rehearsalTargetMs ? 'LIVE 10S VOICE COUNTDOWN' : EVENT_CONFIG.countdownHeader}
                  </span>
                  <span>{EVENT_CONFIG.stationPage}</span>
                </div>

                <div className="tt-digits-wrap">
                  <div className="tt-digits" aria-live="polite">
                    {countdownString}
                  </div>
                </div>
                <div className="tt-digits-labels">DAYS · HRS · MIN · SEC</div>

                <p className="tt-box-sub">
                  {`Spam Piccolo, 5 Stars, Volcano & aerials on ${activeSceneryDef.label}.`}
                </p>

                {lockNotice && <div className="tt-lock-alert">{lockNotice}</div>}

                <div className="tt-box-actions">
                  <button type="button" className="tt-cta-btn is-primary" onClick={toggleRevealOrLock}>
                    <SparkIcon />
                    REVEAL MIDNIGHT NOW
                  </button>
                  <button type="button" className="tt-cta-btn is-yellow" onClick={startTenSecondTest}>
                    <TimerIcon />
                    10S VOICE TEST
                  </button>
                </div>
              </div>
            </div>
          )}

          {isUnlocked && showMidnightBanner && !hudHidden && (
            <div className="tt-midnight-banner" role="status">
              <h1 className="tt-midnight-title">{EVENT_CONFIG.celebrationHeadline}</h1>
              <p className="tt-midnight-copy">{EVENT_CONFIG.celebrationSubcopy}</p>
              <button
                type="button"
                className="tt-cta-btn is-yellow"
                onClick={() => setShowMidnightBanner(false)}
              >
                CLEAR SKY + SPAM
              </button>
            </div>
          )}
        </section>

        {!hudHidden && (
          <aside className="tt-sidebar" aria-label="Pyro arsenal, burst colors, and live log">
            <section className="tt-index-section">
              <div className="tt-panel-head">
                <span>PYRO ARSENAL [1-0]</span>
                <span>{randomPyroMode ? 'RANDOM' : activePyroDef.category.toUpperCase()}</span>
              </div>

              <div className="tt-filter-tabs" role="tablist" aria-label="Filter explosives">
                <button
                  type="button"
                  role="tab"
                  aria-selected={arsenalFilter === 'all'}
                  className={`tt-filter-tab ${arsenalFilter === 'all' ? 'is-active' : ''}`}
                  onClick={() => setArsenalFilter('all')}
                >
                  {`ALL (${PYRO_ARSENAL.length})`}
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={arsenalFilter === 'ground'}
                  className={`tt-filter-tab ${arsenalFilter === 'ground' ? 'is-active' : ''}`}
                  onClick={() => setArsenalFilter('ground')}
                >
                  {`GROUND (${groundCount})`}
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={arsenalFilter === 'sky'}
                  className={`tt-filter-tab ${arsenalFilter === 'sky' ? 'is-active' : ''}`}
                  onClick={() => setArsenalFilter('sky')}
                >
                  {`SKY (${skyCount})`}
                </button>
              </div>

              <div className="tt-arsenal-list">
                {filteredArsenal.map((item) => {
                  const selected = !randomPyroMode && selectedPyro === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      className={`tt-pyro-item ${selected ? 'is-selected' : ''}`}
                      onClick={() => {
                        setRandomPyroMode(false);
                        setSelectedPyro(item.id);
                      }}
                    >
                      <span className="tt-pyro-key">{item.keyShortcut}</span>
                      <span>
                        <span className="tt-pyro-name">{item.memeTitle}</span>
                        <span className="tt-pyro-sub">{item.tagline}</span>
                      </span>
                      <span
                        className={`tt-pyro-cat ${
                          item.category === 'ground' ? 'is-ground' : 'is-sky'
                        }`}
                      >
                        {item.category}
                      </span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                className={`tt-random-row ${randomPyroMode ? 'is-on' : ''}`}
                onClick={() => setRandomPyroMode((prev) => !prev)}
              >
                <span>[X] RANDOM MIX MODE</span>
                <span>{randomPyroMode ? 'ACTIVE' : 'OFF'}</span>
              </button>
            </section>

            <section className="tt-index-section">
              <div className="tt-panel-head is-cyan">
                <span>BURST COLOR</span>
                <span>{selectedPaletteId.toUpperCase()}</span>
              </div>

              <div className="tt-palette-grid">
                {COLOR_PALETTES.map((palette) => (
                  <button
                    key={palette.id}
                    type="button"
                    className={`tt-color-btn ${selectedPaletteId === palette.id ? 'is-selected' : ''}`}
                    onClick={() => setSelectedPaletteId(palette.id)}
                  >
                    <span className="tt-swatch-sq" style={{ backgroundColor: palette.swatch }} />
                    <span>{palette.shortLabel}</span>
                  </button>
                ))}
              </div>

              <div
                className={`tt-custom-color-row ${selectedPaletteId === 'custom' ? 'is-selected' : ''}`}
              >
                <button
                  type="button"
                  className="tt-custom-select-btn"
                  onClick={() => {
                    setSelectedPaletteId('custom');
                    colorInputRef.current?.click();
                  }}
                >
                  <span className="tt-swatch-sq" style={{ backgroundColor: customHex }} />
                  <span>{`CUSTOM HEX (${customHex.toUpperCase()})`}</span>
                </button>
                <input
                  ref={colorInputRef}
                  id="custom-burst-hex"
                  aria-label="Pick custom firework color"
                  type="color"
                  className="tt-color-input"
                  value={customHex}
                  onChange={(e) => {
                    setCustomHex(e.target.value);
                    setSelectedPaletteId('custom');
                  }}
                />
              </div>
            </section>

            <section className="tt-index-section">
              <div className="tt-panel-head is-blue">
                <span>LIVE DISPATCH</span>
                <span>{`P${activeSceneryDef.pageCode}`}</span>
              </div>
              <div className="tt-dispatch-box">
                <div className="tt-stat-line">
                  <span>SHOTS LAUNCHED</span>
                  <span className="tt-stat-val">{stats.shotsFired}</span>
                </div>
                <div className="tt-stat-line">
                  <span>LAST CALLOUT</span>
                  <span className="tt-stat-val">{stats.lastCallout ?? 'STANDING BY'}</span>
                </div>
                <div className="tt-ticker-line">{BROADCAST_TICKERS[tickerIdx]}</div>
                <div className="tt-scene-note">{activeSceneryDef.description}</div>
              </div>
            </section>
          </aside>
        )}
      </main>

      {!hudHidden ? (
        <footer className="tt-fastext-bar" aria-label="Fastext quick actions">
          {isUnlocked ? (
            <button type="button" className="tt-fastext-btn tt-fastext-red" onClick={toggleRevealOrLock}>
              <SparkIcon />
              {isPreRealMidnight ? '[R] LOCK COUNTDOWN' : '[R] GRAND BARRAGE'}
            </button>
          ) : (
            <button type="button" className="tt-fastext-btn tt-fastext-red" onClick={cycleScenery}>
              <SparkIcon />
              [S] NEXT SCENE
            </button>
          )}
          <button type="button" className="tt-fastext-btn tt-fastext-green" onClick={toggleSound}>
            {isMuted ? <SoundOffIcon /> : <SoundOnIcon />}
            [M] SOUND {isMuted ? 'OFF' : 'ON'}
          </button>
          <button type="button" className="tt-fastext-btn tt-fastext-yellow" onClick={toggleAutoSpam}>
            <BoltIcon />
            [A] AUTO-SPAM {autoSpam ? 'ON' : 'OFF'}
          </button>
          <button
            type="button"
            className="tt-fastext-btn tt-fastext-cyan"
            onClick={() => setHudHidden(true)}
          >
            <EyeIcon />
            [H] HIDE HUD
          </button>
        </footer>
      ) : (
        <button
          type="button"
          className="tt-restore-hud"
          onClick={() => setHudHidden(false)}
        >
          <EyeIcon />
          SHOW HUD [H]
        </button>
      )}
    </div>
  );
}

export default App;
