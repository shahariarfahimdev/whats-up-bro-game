import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { names, welcome, levels, ui, letter, bonus } from '@/gift-content.js';

type Phase = 'welcome' | 'level' | 'unlocked' | 'letter';

function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
}

/* ---------- Pixel chest (16 x 13 grid) ---------- */
const LID = [
  '..GGGGGGGGGGGG..',
  '.GWWWWWWWWWWWWG.',
  'GWWWWWWGGWWWWWWG',
  'GDDDDDDGGDDDDDDG',
  'GGGGGGGGGGGGGGGG',
];
const BASE = [
  'GWWWWWWLLWWWWWWG',
  'GWWWWWLYYLWWWWWG',
  'GDDDDDLKKLDDDDDG',
  'GWWWWWWLLWWWWWWG',
  'GWWWWWWWWWWWWWWG',
  'GDDDDDDDDDDDDDDG',
  'GGGGGGGGGGGGGGGG',
  '.SSSSSSSSSSSSSS.',
];
const COLORS: Record<string, string> = {
  G: 'hsl(42 92% 58%)', W: 'hsl(270 45% 38%)', D: 'hsl(268 48% 26%)',
  L: 'hsl(46 96% 70%)', Y: 'hsl(42 92% 50%)', K: 'hsl(262 52% 10%)', S: 'hsl(270 60% 4% / .5)',
};
function Pixels({ rows, y0 }: { rows: string[]; y0: number }) {
  return (
    <>
      {rows.flatMap((row, y) =>
        row.split('').map((c, x) =>
          c === '.' ? null : <rect key={`${x}-${y}`} x={x} y={y0 + y} width={1.02} height={1.02} fill={COLORS[c]} />,
        ),
      )}
    </>
  );
}
function Chest({ state, size = 168 }: { state: 'locked' | 'ready' | 'open'; size?: number }) {
  return (
    <div className={`chest-art ${state === 'ready' ? 'chest-float' : ''}`} style={{ width: size }}>
      <svg
        viewBox="-2 -4 20 18" width={size} height={size * .9} shapeRendering="crispEdges" aria-hidden="true"
        className={`${state === 'open' ? 'chest-open chest-shake' : ''} ${state === 'locked' ? 'chest-locked' : ''}`}
      >
        <g className="chest-beam">
          <polygon points="3,5 13,5 18,-6 -2,-6" fill="hsl(46 96% 70% / .35)" />
          <polygon points="5,5 11,5 13,-6 3,-6" fill="hsl(46 96% 80% / .45)" />
        </g>
        <g className="chest-lid"><Pixels rows={LID} y0={0} /></g>
        <Pixels rows={BASE} y0={5} />
      </svg>
    </div>
  );
}

function ChestScene({ state }: { state: 'ready' | 'open' }) {
  return (
    <div className="chest-scene" aria-hidden="true">
      <span className="scene-spark" />
      <span className="scene-spark" />
      <span className="scene-spark" />
      <Chest state={state} size={238} />
    </div>
  );
}

/* ---------- Progress ---------- */
function Progress({ cleared, current, giftLit }: { cleared: number; current: number; giftLit: boolean }) {
  return (
    <div className="flex items-center gap-1.5" role="img" aria-label={`Level ${Math.min(current + 1, 3)} of 3`} data-testid="progress">
      {[0, 1, 2].map((i) => {
        const done = i < cleared;
        const now = i === current && !done;
        return (
          <div key={i} className="flex items-center gap-1.5 flex-1">
            <div
              className="pixel grid place-items-center shrink-0 text-[9px]"
              style={{
                width: 26, height: 26, borderRadius: 4,
                background: done ? 'hsl(var(--gold))' : 'hsl(262 40% 18%)',
                color: done ? 'hsl(var(--night))' : now ? 'hsl(var(--gold))' : 'hsl(262 20% 55%)',
                boxShadow: now ? 'inset 0 0 0 2px hsl(var(--gold))' : 'inset 0 0 0 2px hsl(262 35% 30%)',
              }}
            >{i + 1}</div>
            <div className="h-1 flex-1" style={{ background: done ? 'hsl(var(--gold))' : 'repeating-linear-gradient(90deg, hsl(262 35% 32%) 0 4px, transparent 4px 8px)' }} />
          </div>
        );
      })}
      <svg viewBox="0 0 10 10" width="30" height="30" shapeRendering="crispEdges" aria-hidden="true"
        style={{ filter: giftLit ? 'drop-shadow(0 0 6px hsl(42 92% 58% / .8))' : 'saturate(0) brightness(.6)' }}>
        <rect x="1" y="4" width="8" height="5" fill="hsl(270 45% 38%)" />
        <rect x="0" y="3" width="10" height="2" fill="hsl(42 92% 58%)" />
        <rect x="4" y="3" width="2" height="6" fill="hsl(42 92% 58%)" />
        <rect x="2" y="1" width="2" height="2" fill="hsl(42 92% 58%)" />
        <rect x="6" y="1" width="2" height="2" fill="hsl(42 92% 58%)" />
        {!giftLit && <rect x="4" y="6" width="2" height="2" fill="hsl(262 52% 10%)" />}
      </svg>
    </div>
  );
}

/* ---------- Effects ---------- */
function Sparkles() {
  const bits = useMemo(
    () => Array.from({ length: 14 }, (_, i) => {
      const a = (i / 14) * Math.PI * 2;
      const r = 40 + Math.random() * 50;
      return { dx: Math.cos(a) * r, dy: Math.sin(a) * r * 0.6, left: 30 + Math.random() * 40, delay: Math.random() * 0.15, gold: i % 3 };
    }), [],
  );
  return (
    <>
      {bits.map((b, i) => (
        <span key={i} className="sparkle" style={{
          left: `${b.left}%`, top: '50%', animationDelay: `${b.delay}s`,
          background: b.gold === 0 ? 'hsl(var(--rose))' : 'hsl(var(--gold))',
          ['--dx' as string]: `${b.dx}px`, ['--dy' as string]: `${b.dy}px`,
        }} />
      ))}
    </>
  );
}
function Confetti() {
  const pieces = useMemo(() => {
    const cols = ['hsl(42 92% 58%)', 'hsl(322 70% 64%)', 'hsl(158 60% 58%)', 'hsl(46 96% 80%)', 'hsl(268 70% 72%)'];
    return Array.from({ length: 90 }, (_, i) => ({
      left: Math.random() * 100, x: (Math.random() - 0.5) * 160, r: (Math.random() - 0.5) * 1080,
      t: 1.8 + Math.random() * 1.6, d: Math.random() * 0.5, c: cols[i % cols.length], w: Math.random() > 0.5 ? 8 : 5,
    }));
  }, []);
  return (
    <div className="confetti" aria-hidden="true">
      {pieces.map((p, i) => (
        <i key={i} style={{
          left: `${p.left}%`, background: p.c, width: p.w, height: p.w === 8 ? 8 : 12,
          ['--x' as string]: `${p.x}px`, ['--r' as string]: `${p.r}deg`, ['--t' as string]: `${p.t}s`, ['--d' as string]: `${p.d}s`,
        }} />
      ))}
    </div>
  );
}

/* ---------- Game ---------- */
export default function Game() {
  const [phase, setPhase] = useState<Phase>('welcome');
  const [idx, setIdx] = useState(0);
  const [picks, setPicks] = useState<(number | null)[]>(() => levels.map(() => null));
  const [chestOpen, setChestOpen] = useState(false);
  const [showLetter, setShowLetter] = useState(false);
  const [confetti, setConfetti] = useState(0);
  const [starOpen, setStarOpen] = useState(false);
  const lockRef = useRef(false);
  const focusRef = useRef<HTMLElement | null>(null);
  const nextBtnRef = useRef<HTMLButtonElement | null>(null);
  const bonusRef = useRef<HTMLDivElement | null>(null);
  const timers = useRef<number[]>([]);

  const setFocus = useCallback((el: HTMLElement | null) => { focusRef.current = el; }, []);
  useEffect(() => { focusRef.current?.focus({ preventScroll: false }); }, [phase, idx, showLetter]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const level = levels[idx];
  const pick = picks[idx];
  const answered = pick !== null && pick !== undefined;
  const correct = answered && pick === level.correctIndex;
  const isLast = idx === levels.length - 1;
  const cleared = picks.filter((p) => p !== null).length;

  const start = () => { lockRef.current = false; setIdx(0); setPhase('level'); };
  const choose = (i: number) => {
    if (lockRef.current || answered) return;
    lockRef.current = true;
    setPicks((p) => p.map((v, k) => (k === idx ? i : v)));
    requestAnimationFrame(() => nextBtnRef.current?.focus());
  };
  const next = () => {
    if (!answered) return;
    lockRef.current = false;
    if (isLast) setPhase('unlocked');
    else setIdx((n) => n + 1);
  };
  const open = () => {
    if (chestOpen) return;
    setChestOpen(true);
    const reduced = prefersReducedMotion();
    if (!reduced) setConfetti((c) => c + 1);
    timers.current.push(window.setTimeout(() => { setShowLetter(true); setPhase('letter'); }, reduced ? 50 : 900));
  };
  const reset = () => {
    timers.current.forEach(clearTimeout); timers.current = [];
    lockRef.current = false;
    setPicks(levels.map(() => null)); setIdx(0); setChestOpen(false); setShowLetter(false);
    setStarOpen(false); setConfetti(0); setPhase('welcome');
  };
  const revealStar = () => {
    setStarOpen(true);
    requestAnimationFrame(() => bonusRef.current?.focus());
  };

  return (
    <main className="stage">
      <div className="cabinet" data-phase={phase}>
        <div className="cabinet-wing wing-left" aria-hidden="true" />
        <div className="cabinet-wing wing-right" aria-hidden="true" />
        <div className="marquee pixel" aria-hidden="true">MO · EDITION</div>
        <div className="screen-glass">
          {phase === 'welcome' && (
            <section key="w" className="welcome-screen enter flex flex-1 flex-col items-center text-center" aria-labelledby="title">
              <p className="pixel player-tag">PLAYER 1: {names.to.toUpperCase()}</p>
              <div className="welcome-hero">
                <h1 id="title" ref={setFocus} tabIndex={-1} data-testid="text-title"
                  className="pixel hero-title">
                  {welcome.title}
                </h1>
                <ChestScene state="ready" />
                <p className="welcome-intro" data-testid="text-intro">{welcome.intro}</p>
              </div>
              <div className="welcome-actions">
                <button className="btn btn-glow text-[15px]" style={{ minHeight: 64 }} onClick={start} data-testid="button-play">
                  &#9654; {welcome.playButton}
                </button>
                <p className="welcome-signature" data-testid="text-signature">{welcome.signature}</p>
              </div>
            </section>
          )}

          {phase === 'level' && (
            <section key={`l${idx}`} className="enter flex flex-1 flex-col gap-5" aria-labelledby={`q${idx}`}>
              <Progress cleared={cleared} current={idx} giftLit={false} />
              <div className="level-heading">
                <p className="pixel text-[10px] tracking-[.2em]" style={{ color: 'hsl(var(--gold))' }} data-testid="text-level-label">
                  {level.label.toUpperCase()}
                </p>
                <p className="mt-2 text-[13px] uppercase tracking-[.18em] opacity-60">{level.theme}</p>
                <h2 id={`q${idx}`} ref={setFocus} tabIndex={-1} className="mt-3 text-[22px] min-[380px]:text-[24px] font-extrabold leading-tight" data-testid="text-question">
                  {level.question}
                </h2>
              </div>
              <div className="flex flex-col gap-3" role="group" aria-label="Answer choices">
                {level.choices.map((c, i) => {
                  let st = 'idle';
                  if (answered) st = i === level.correctIndex ? 'correct' : i === pick ? 'wrong' : 'dim';
                  return (
                    <button key={i} className="choice" data-state={st} disabled={answered} aria-disabled={answered}
                      onClick={() => choose(i)} data-testid={`button-choice-${i}`}>
                      <span className="choice-key" aria-hidden="true">{st === 'correct' ? '\u2713' : st === 'wrong' ? '\u00d7' : 'ABC'[i]}</span>
                      <span>{c}{st === 'correct' && <span className="sr-only"> (correct answer)</span>}{st === 'wrong' && <span className="sr-only"> (your pick)</span>}</span>
                    </button>
                  );
                })}
              </div>
              <div aria-live="polite" className="relative">
                {answered && (
                  <div className="reaction" data-testid="text-reaction">
                    {correct && <Sparkles />}
                    <p className="pixel text-[9px] mb-2 tracking-[.2em]" style={{ color: correct ? 'hsl(var(--mint))' : 'hsl(var(--rose))' }}>
                      {correct ? '+1 NAILED IT' : 'SO CLOSE'}
                    </p>
                    <p>{correct ? level.correctReaction : level.missedReaction}</p>
                  </div>
                )}
              </div>
              <div className="mt-auto pt-2">
                {answered && (
                  <button ref={nextBtnRef} className="btn enter" onClick={next} data-testid="button-next">
                    {isLast ? ui.finalNext : ui.nextLevel} &#9654;
                  </button>
                )}
              </div>
            </section>
          )}

          {(phase === 'unlocked' || phase === 'letter') && (
            <section key="u" className="enter flex flex-1 flex-col items-center text-center gap-5" aria-labelledby={showLetter ? 'letter-h' : 'gift-h'}>
              <div className="w-full"><Progress cleared={3} current={3} giftLit /></div>
              {!showLetter && (
                <>
                  <div className="unlock-hero">
                    <ChestScene state={chestOpen ? 'open' : 'ready'} />
                    <div>
                      <h2 id="gift-h" ref={setFocus} tabIndex={-1} className="pixel text-[18px] leading-snug" style={{ color: 'hsl(var(--gold))', textShadow: '3px 3px 0 hsl(262 52% 6%)' }} data-testid="text-gift-title">
                        {ui.giftReadyTitle}
                      </h2>
                      <p className="mt-4 text-[17px] leading-relaxed max-w-[30ch] mx-auto opacity-90">{ui.giftReadySubtitle}</p>
                    </div>
                  </div>
                  <button className={`btn ${chestOpen ? '' : 'btn-glow'} text-[14px]`} style={{ minHeight: 64 }} onClick={open} disabled={chestOpen} data-testid="button-open-gift">
                    {ui.openGift}
                  </button>
                </>
              )}
              {showLetter && (
                <>
                  <div className="letter-chest"><Chest state="open" size={110} /></div>
                  <article className="letter letter-unfold w-full text-left -mt-4" data-testid="card-letter">
                    <button
                      className="star-btn absolute -top-5 -right-1 grid place-items-center"
                      style={{ width: 52, height: 52, borderRadius: 999, background: 'hsl(262 52% 12%)', boxShadow: '0 0 0 3px hsl(var(--gold))' }}
                      onClick={revealStar} aria-expanded={starOpen} aria-controls="bonus" aria-label={ui.bonusStarLabel} title={ui.bonusStarLabel}
                      data-testid="button-star">
                      <svg viewBox="0 0 9 9" width="28" height="28" shapeRendering="crispEdges" aria-hidden="true">
                        <path d="M4 0h1v2h1v1h3v1h-1v1h-1v2h1v2h-1v-1h-2v-1h-1v1h-2v1h-1v-2h1v-2h-1v-1h-1v-1h3v-1h1z" fill="hsl(42 92% 58%)" />
                      </svg>
                    </button>
                    <h2 id="letter-h" ref={setFocus} tabIndex={-1} className="text-[22px] font-extrabold mb-3" data-testid="text-greeting">{letter.greeting}</h2>
                    {letter.paragraphs.map((p, i) => <p key={i} className="mb-3">{p}</p>)}
                    <p className="mt-4 font-extrabold" data-testid="text-signoff">{letter.signoff}</p>
                    {!starOpen && <p className="mt-4 text-[13px] opacity-60">{ui.bonusStarLabel}</p>}
                    <div id="bonus" aria-live="polite">
                      {starOpen && (
                        <div ref={bonusRef} tabIndex={-1} className="reaction mt-4" style={{ background: 'hsl(262 45% 14%)', color: 'hsl(var(--foreground))', borderColor: 'hsl(var(--gold))' }} data-testid="text-bonus">
                          <p className="pixel text-[10px] mb-2 tracking-[.15em]" style={{ color: 'hsl(var(--gold))' }}>{bonus.title}</p>
                          <p>{bonus.message}</p>
                        </div>
                      )}
                    </div>
                  </article>
                  <div className="w-full mt-auto pt-3">
                    <button className="btn btn-ghost" onClick={reset} data-testid="button-play-again">&#8635; {ui.playAgain}</button>
                  </div>
                </>
              )}
            </section>
          )}
        </div>
        <div className="control-deck" aria-hidden="true">
          <span className="deck-stick" />
          <span className="deck-speaker" />
          <span className="deck-buttons"><i /><i /></span>
        </div>
      </div>
      {confetti > 0 && <Confetti key={confetti} />}
    </main>
  );
}
