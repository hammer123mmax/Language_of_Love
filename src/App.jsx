import { useCallback, useRef, useState } from 'react';
import FlowerScene, { TIMELINE_DURATION } from './components/FlowerScene';
import languageData from './data/languageData.json';
import { TOTAL_PARTICLES } from './utils/petalCoordinates';

const PHASES = [
  { id: 'bud', label: 'bud', start: 0, end: 5, jumpTo: 0.0 },
  { id: 'stem', label: 'stem', start: 5, end: 9, jumpTo: 5.0 },
  { id: 'bloom', label: 'bloom', start: 9, end: 22, jumpTo: 9.2 },
  { id: 'quote', label: 'quote', start: 22, end: 25, jumpTo: 22.8 },
];

function formatTimer(seconds) {
  const clamped = Math.max(0, Math.min(TIMELINE_DURATION, Math.floor(seconds)));
  const mins = String(Math.floor(clamped / 60)).padStart(2, '0');
  const secs = String(clamped % 60).padStart(2, '0');
  return `${mins}:${secs}`;
}

function getActivePhaseId(time) {
  if (time < 5) return 'bud';
  if (time < 9) return 'stem';
  if (time < 22) return 'bloom';
  return 'quote';
}

export default function App() {
  const timelineRef = useRef(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [orbitEnabled, setOrbitEnabled] = useState(false);
  const [hudState, setHudState] = useState({
    time: 0,
    sentenceCount: 0,
    quoteOpacity: 0,
  });

  const handleTimelineUpdate = useCallback((next) => {
    setHudState(next);
  }, []);

  const jumpToTime = useCallback((targetTime) => {
    const clamped = Math.max(0, Math.min(TIMELINE_DURATION, targetTime));
    timelineRef.current = clamped;
    const countProgress = Math.max(0, Math.min(1, clamped / 4.9));
    const smoothCount = countProgress * countProgress * (3 - 2 * countProgress);
    const sentenceCount = Math.round(
      TOTAL_PARTICLES * (1.0 - Math.pow(1.0 - smoothCount, 2.2))
    );
    const quoteT = Math.max(0, Math.min(1, (clamped - 22.0) / 1.4));
    const quoteOpacity = quoteT * quoteT * (3 - 2 * quoteT);
    setHudState({
      time: clamped,
      sentenceCount,
      quoteOpacity,
    });
  }, []);

  const handleScrub = useCallback(
    (e) => {
      jumpToTime(parseFloat(e.target.value));
    },
    [jumpToTime]
  );

  const activePhaseId = getActivePhaseId(hudState.time);
  const isMacroCzech = hudState.time >= 11.2 && hudState.time <= 14.2;
  const progressPct = (hudState.time / TIMELINE_DURATION) * 100;
  const totalLangs = languageData.length;
  const sigProgress = Math.max(0, Math.min(1, (hudState.time - 22.4) / 1.5));
  const sigEase = sigProgress * sigProgress * (3 - 2 * sigProgress);
  const signatureOpacity = Math.min(hudState.quoteOpacity, sigEase);

  return (
    <main className="app-root">
      <FlowerScene
        timelineRef={timelineRef}
        isPlaying={isPlaying}
        orbitEnabled={orbitEnabled}
        onTimelineUpdate={handleTimelineUpdate}
      />

      {/* Top-Left Minimalist Monospace Counters */}
      <aside className="hud-counters" aria-label="Particle and language counters">
        <div className="counter-row">
          <span className="counter-label">sentences</span>
          <span className="counter-value">
            {hudState.sentenceCount.toLocaleString('en-US')} /{' '}
            {TOTAL_PARTICLES.toLocaleString('en-US')}
          </span>
        </div>
        <div className="counter-row">
          <span className="counter-label">languages</span>
          <span className="counter-value">
            {totalLangs} / {totalLangs}
          </span>
        </div>
      </aside>

      {/* Top-Right Orbit Hint when active */}
      {orbitEnabled && (
        <div className="orbit-hint">
          Drag to orbit · Scroll to zoom · Right-drag to pan
        </div>
      )}

      {/* Phase 4 Quote & Personal Signature */}
      <div
        className="flower-quote-group"
        aria-hidden={hudState.quoteOpacity < 0.05}
      >
        <blockquote
          className="flower-quote"
          style={{
            opacity: hudState.quoteOpacity,
            transform: `translateY(${(1 - hudState.quoteOpacity) * 10}px)`,
          }}
        >
          “Love has no language, yet every language knows how to express it.”
        </blockquote>
        <span
          className="flower-signature"
          style={{
            opacity: signatureOpacity,
            transform: `translateY(${(1 - signatureOpacity) * 6}px)`,
          }}
        >
          Helenka
        </span>
      </div>

      {/* Bottom Timeline & Controls */}
      <footer className="hud-controls">
        <div className="controls-top-row">
          <button
            type="button"
            className="icon-btn"
            onClick={() => setIsPlaying((p) => !p)}
            aria-label={isPlaying ? 'Pause animation' : 'Play animation'}
            title={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? (
              <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
                <rect x="2" y="1.5" width="3" height="9" rx="0.6" />
                <rect x="7" y="1.5" width="3" height="9" rx="0.6" />
              </svg>
            ) : (
              <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
                <path d="M2.5 1.5L10.5 6L2.5 10.5V1.5Z" />
              </svg>
            )}
          </button>

          <nav className="phase-list" aria-label="Animation phases">
            {PHASES.map((phase) => {
              const active = activePhaseId === phase.id;
              return (
                <button
                  key={phase.id}
                  type="button"
                  className={`phase-btn ${active ? 'is-active' : ''}`}
                  onClick={() => jumpToTime(phase.jumpTo)}
                >
                  <span className="phase-dot" aria-hidden="true">
                    •
                  </span>
                  <span>{phase.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="controls-right-group">
            <span className="timer-readout">
              {formatTimer(hudState.time)} <span className="timer-sep">/</span> 00:25
            </span>
            <button
              type="button"
              className={`detail-btn ${isMacroCzech ? 'is-active' : ''}`}
              onClick={() => {
                setOrbitEnabled(false);
                jumpToTime(12.6);
              }}
              title="Macro close-up on Czech phrase: Miluji tě"
            >
              <span>Miluji tě</span>
            </button>
            <button
              type="button"
              className={`orbit-btn ${orbitEnabled ? 'is-active' : ''}`}
              onClick={() => setOrbitEnabled((prev) => !prev)}
              aria-pressed={orbitEnabled}
              title="Toggle free 3D mouse orbit and zoom"
            >
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="9" />
                <ellipse cx="12" cy="12" rx="9" ry="3.5" />
                <line x1="12" y1="3" x2="12" y2="21" />
              </svg>
              <span>Orbit</span>
            </button>
          </div>
        </div>

        <div className="scrubber-wrap">
          <input
            type="range"
            min="0"
            max={TIMELINE_DURATION}
            step="0.02"
            value={hudState.time}
            onChange={handleScrub}
            className="timeline-scrubber"
            aria-label="Animation timeline scrubber"
            style={{
              background: `linear-gradient(to right, #f65394 0%, #ff85b5 ${progressPct}%, rgba(255, 255, 255, 0.14) ${progressPct}%, rgba(255, 255, 255, 0.14) 100%)`,
            }}
          />
        </div>
      </footer>
    </main>
  );
}
