'use client';

import {
  Fragment,
  useState,
  useEffect,
  useRef,
  type ReactNode,
  type CSSProperties,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import FileUploader from './components/FileUploader';
import ScoreCard from './components/ScoreCard';
import CertificateCard from './components/CertificateCard';

/* ────────────────────────────────────────────────────────────
   MOTION LAYER
   Pure CSS keyframes + three tiny helpers (Reveal, Tilt, CountUp).
   No extra dependencies. Fully disabled by prefers-reduced-motion.
   ──────────────────────────────────────────────────────────── */

const UH_CSS = `
:root{--uh-ease:cubic-bezier(.22,1,.36,1)}
.uh-root{overflow-x:hidden;overflow-x:clip}
.uh-anchor{scroll-margin-top:76px}

/* ── keyframes ── */
@keyframes uh-rise{from{opacity:0;transform:translate3d(0,28px,0)}to{opacity:1;transform:none}}
@keyframes uh-fade{from{opacity:0}to{opacity:1}}
@keyframes uh-zoom{from{opacity:0;transform:scale(.92) translateY(12px)}to{opacity:1;transform:none}}
@keyframes uh-popin{from{opacity:0;transform:translateY(-8px) scale(.97)}to{opacity:1;transform:none}}
@keyframes uh-drop{from{opacity:0;transform:translateY(-10px)}to{opacity:1;transform:none}}
@keyframes uh-shimmer{to{background-position:200% 0}}
@keyframes uh-draw{to{stroke-dashoffset:0}}
@keyframes uh-floatup{0%{transform:translateY(0);opacity:0}12%{opacity:.9}88%{opacity:.9}100%{transform:translateY(-880px);opacity:0}}
@keyframes uh-blob1{from{transform:translate3d(0,0,0) scale(1)}to{transform:translate3d(90px,60px,0) scale(1.18)}}
@keyframes uh-blob2{from{transform:translate3d(0,0,0) scale(1.1)}to{transform:translate3d(-100px,40px,0) scale(.92)}}
@keyframes uh-blob3{from{transform:translate3d(0,0,0) scale(.95)}to{transform:translate3d(60px,-70px,0) scale(1.15)}}
@keyframes uh-gridmove{to{background-position:44px 44px,44px 44px}}
@keyframes uh-ping{0%{transform:scale(1);opacity:.7}75%,100%{transform:scale(2.6);opacity:0}}
@keyframes uh-sheen{0%{left:-60%}35%,100%{left:130%}}
@keyframes uh-ringpulse{0%{transform:scale(1);opacity:.55}100%{transform:scale(1.14,1.35);opacity:0}}
@keyframes uh-float{0%,100%{transform:translateY(0) rotate(-1deg)}50%{transform:translateY(-14px) rotate(1deg)}}
@keyframes uh-scan{from{top:-44px}to{top:100%}}
@keyframes uh-dashpulse{0%,100%{border-color:#4b5563;color:#6b7280}50%{border-color:#4ade80;color:#4ade80}}
@keyframes uh-navcycle{0%,22%{opacity:1;transform:scale(1.18)}30%,100%{opacity:.3;transform:scale(1)}}
@keyframes uh-barfill{from{width:0}to{width:94%}}
@keyframes uh-linegrow{to{transform:scaleX(1)}}
@keyframes uh-packet{0%{left:0;opacity:0}8%{opacity:1}92%{opacity:1}100%{left:100%;opacity:0}}
@keyframes uh-stepglow{
  0%{transform:scale(.55);opacity:0}
  60%{transform:scale(1.14);opacity:1;box-shadow:0 0 0 6px rgba(74,222,128,.16),0 0 26px rgba(74,222,128,.5)}
  100%{transform:scale(1);opacity:1;box-shadow:0 0 0 0 rgba(74,222,128,0)}
}
@keyframes uh-flick{0%,100%{transform:scale(1) rotate(-3deg)}25%{transform:scale(1.1) rotate(2deg)}50%{transform:scale(.96) rotate(-2deg)}75%{transform:scale(1.12) rotate(3deg)}}
@keyframes uh-bobk{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
@keyframes uh-beat{0%,100%{transform:scale(1)}50%{transform:scale(1.2)}}

/* ── scroll reveal ── */
.uh-reveal{opacity:0;transition:opacity .9s var(--uh-ease) var(--uh-d,0ms),transform .9s var(--uh-ease) var(--uh-d,0ms)}
.uh-v-up{transform:translate3d(0,36px,0)}
.uh-v-left{transform:translate3d(-48px,0,0)}
.uh-v-right{transform:translate3d(48px,0,0)}
.uh-v-zoom{transform:scale(.92)}
.uh-reveal.uh-in{opacity:1;transform:none}

/* staggered children (inside any .uh-in ancestor) */
.uh-li{opacity:0}
.uh-in .uh-li{animation:uh-rise .7s var(--uh-ease) both;animation-delay:calc(var(--i,0) * 80ms + var(--base,250ms))}

/* ── hero entrance (runs on load, no JS needed) ── */
.uh-hero-in{opacity:0;animation:uh-rise .95s var(--uh-ease) both;animation-delay:var(--d,0ms)}

/* ── hero background ── */
.uh-bg{position:absolute;inset:0;pointer-events:none;overflow:hidden}
.uh-grid{position:absolute;inset:0;
  background-image:linear-gradient(rgba(0,0,0,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(0,0,0,.05) 1px,transparent 1px);
  background-size:44px 44px;
  -webkit-mask-image:radial-gradient(ellipse at 50% 38%,#000 22%,transparent 72%);
  mask-image:radial-gradient(ellipse at 50% 38%,#000 22%,transparent 72%);
  animation:uh-gridmove 30s linear infinite}
.uh-parallax{position:absolute;inset:0;transform:translate3d(0,calc(var(--sy,0) * -0.1px),0)}
.uh-blob{position:absolute;border-radius:50%}
.uh-b1{width:540px;height:540px;left:-140px;top:-160px;background:radial-gradient(circle at 30% 30%,rgba(34,197,94,.22),transparent 65%);animation:uh-blob1 16s ease-in-out infinite alternate}
.uh-b2{width:580px;height:580px;right:-170px;top:30px;background:radial-gradient(circle,rgba(99,102,241,.17),transparent 65%);animation:uh-blob2 20s ease-in-out infinite alternate}
.uh-b3{width:440px;height:440px;left:34%;bottom:-210px;background:radial-gradient(circle,rgba(250,204,21,.18),transparent 65%);animation:uh-blob3 18s ease-in-out infinite alternate}
.uh-spot{position:absolute;inset:0;background:radial-gradient(520px circle at var(--mx,50%) var(--my,35%),rgba(0,0,0,.055),transparent 60%)}
.uh-hash{position:absolute;bottom:-6%;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:11px;letter-spacing:.02em;color:rgba(0,0,0,.28);white-space:nowrap;opacity:0;animation:uh-floatup var(--dur,20s) linear var(--del,0s) infinite}

/* ── headline ── */
.uh-shimmer-text{display:block;padding-bottom:.08em;background:linear-gradient(90deg,#111827 0%,#9ca3af 38%,#111827 62%,#9ca3af 100%);background-size:200% 100%;-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;color:transparent;animation:uh-rise .95s var(--uh-ease) both,uh-shimmer 6s linear infinite}
.uh-rotor{display:inline-grid;justify-items:center;vertical-align:baseline}
.uh-rotor-word{grid-area:1/1;opacity:0;transform:translateY(38%);filter:blur(6px);padding-bottom:.08em;
  transition:opacity .55s var(--uh-ease),transform .55s var(--uh-ease),filter .55s var(--uh-ease);
  background:linear-gradient(90deg,#16a34a,#0ea5e9);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;color:transparent}
.uh-rotor-on{opacity:1;transform:none;filter:none}
.uh-rotor-out{opacity:0;transform:translateY(-38%);filter:blur(6px)}
.uh-draw{stroke-dasharray:1;stroke-dashoffset:1;animation:uh-draw 1.1s var(--uh-ease) 1.15s forwards}

/* ── badge dot ── */
.uh-dot{position:relative;display:inline-block;width:8px;height:8px;border-radius:50%;background:#4ade80;flex-shrink:0}
.uh-dot-ping{position:absolute;inset:0;border-radius:50%;background:#4ade80;animation:uh-ping 1.7s cubic-bezier(0,0,.2,1) infinite}

/* ── buttons & cards ── */
.uh-lift{transition:transform .25s var(--uh-ease),box-shadow .25s var(--uh-ease),background-color .2s,border-color .2s,color .2s}
.uh-lift:hover{transform:translateY(-3px);box-shadow:0 12px 28px -14px rgba(0,0,0,.28)}
.uh-lift:active{transform:translateY(0) scale(.985)}
.uh-arrow{display:inline-block;transition:transform .25s var(--uh-ease)}
.uh-lift:hover .uh-arrow{transform:translateX(4px)}
.uh-icon{transition:transform .35s var(--uh-ease)}
.uh-card:hover .uh-icon{transform:scale(1.14) rotate(-6deg)}
.uh-sheen{position:relative;overflow:hidden}
.uh-sheen::after{content:'';position:absolute;top:0;left:-60%;width:40%;height:100%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.38),transparent);transform:skewX(-20deg);animation:uh-sheen 4.6s ease-in-out 2s infinite;pointer-events:none}
.uh-ring{position:relative}
.uh-ring::before{content:'';position:absolute;inset:-4px;border-radius:calc(1rem + 4px);border:2px solid rgba(0,0,0,.4);animation:uh-ringpulse 2.4s ease-out infinite;pointer-events:none}
.uh-link{transition:transform .2s var(--uh-ease),color .2s}
.uh-link:hover{transform:translateX(3px)}
.uh-bob{height:100%;animation:uh-bobk 5s ease-in-out infinite;animation-delay:calc(var(--i,0) * -1.3s)}
.uh-flicker{display:inline-block;transform-origin:50% 90%;animation:uh-flick 1.6s ease-in-out infinite}
.uh-beat{display:inline-block;animation:uh-beat 3.2s ease-in-out infinite}

/* ── 3D tilt + cursor glow ── */
.uh-tilt{position:relative;transform:perspective(900px) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg));transition:transform .3s var(--uh-ease)}
.uh-tilt::after{content:'';position:absolute;inset:0;border-radius:inherit;pointer-events:none;opacity:0;transition:opacity .3s;
  background:radial-gradient(420px circle at var(--gx,50%) var(--gy,50%),var(--uh-glow,rgba(0,0,0,.07)),transparent 45%)}
.uh-tilt:hover::after{opacity:1}
.uh-glow-dark{--uh-glow:rgba(255,255,255,.15)}

/* ── header ── */
.uh-header{background:rgba(255,255,255,.88);-webkit-backdrop-filter:saturate(160%) blur(14px);backdrop-filter:saturate(160%) blur(14px);transition:box-shadow .3s}
.uh-header.uh-scrolled{box-shadow:0 10px 30px -16px rgba(0,0,0,.28)}
.uh-progress{position:absolute;left:0;bottom:-1px;height:2px;width:100%;transform-origin:left;transform:scaleX(0);background:linear-gradient(90deg,#000,#22c55e)}
.uh-logo-mark{transition:transform .35s var(--uh-ease)}
.uh-logo:hover .uh-logo-mark{transform:rotate(-10deg) scale(1.1)}
.uh-pop{transform-origin:top left;animation:uh-popin .18s var(--uh-ease) both}
.uh-drop{animation:uh-drop .25s var(--uh-ease) both}
.uh-fade{animation:uh-fade .25s ease both}
.uh-zoomin{animation:uh-zoom .35s var(--uh-ease) both}

/* ── how-it-works line ── */
.uh-line{position:absolute;top:24px;left:10%;right:10%;height:2px;background:rgba(255,255,255,.09);border-radius:2px}
.uh-line-fill{position:absolute;inset:0;border-radius:2px;transform-origin:left;transform:scaleX(0);background:linear-gradient(90deg,#4ade80,#facc15,#60a5fa)}
.uh-in .uh-line-fill{animation:uh-linegrow 2.4s var(--uh-ease) .3s forwards}
.uh-packet{position:absolute;top:-3px;left:0;width:8px;height:8px;border-radius:50%;background:#fff;box-shadow:0 0 12px 3px rgba(255,255,255,.85);opacity:0}
.uh-in .uh-packet{animation:uh-packet 3.4s linear 2.8s infinite}
.uh-step-icon{position:relative;z-index:1;opacity:0;background:linear-gradient(rgba(255,255,255,.1),rgba(255,255,255,.1)),#000;border:1px solid rgba(255,255,255,.1)}
.uh-in .uh-step-icon{animation:uh-stepglow .9s var(--uh-ease) both;animation-delay:calc(var(--i,0) * 420ms + 300ms)}

/* ── investor aurora ── */
.uh-aurora{position:absolute;inset:0;pointer-events:none;overflow:hidden}
.uh-a1{position:absolute;width:620px;height:620px;left:-160px;top:-220px;background:radial-gradient(circle,rgba(250,204,21,.17),transparent 65%);animation:uh-blob1 18s ease-in-out infinite alternate}
.uh-a2{position:absolute;width:640px;height:640px;right:-210px;bottom:-260px;background:radial-gradient(circle,rgba(74,222,128,.13),transparent 65%);animation:uh-blob2 22s ease-in-out infinite alternate}

/* ── phone ── */
.uh-float{animation:uh-float 6s ease-in-out infinite}
.uh-scan{position:relative;overflow:hidden}
.uh-scan::after{content:'';position:absolute;left:0;right:0;height:44px;top:-44px;background:linear-gradient(to bottom,transparent,rgba(34,197,94,.38),transparent);animation:uh-scan 3s ease-in-out infinite;pointer-events:none}
.uh-dash{animation:uh-dashpulse 2.6s ease-in-out infinite}
.uh-navicon{opacity:.3;animation:uh-navcycle 8s ease-in-out infinite;animation-delay:calc(var(--i,0) * 2s)}
.uh-bar{height:4px;border-radius:4px;background:#bbf7d0;overflow:hidden;margin-top:6px}
.uh-bar>span{display:block;height:100%;width:0;border-radius:4px;background:#16a34a}
.uh-in .uh-bar>span{animation:uh-barfill 1.8s var(--uh-ease) .6s forwards}

/* ── marquee pause ── */
.uh-marq:hover .animate-marquee{animation-play-state:paused}

/* ── back to top ── */
.uh-top{position:fixed;right:20px;bottom:20px;z-index:40;width:44px;height:44px;border-radius:50%;background:#000;color:#fff;border:0;cursor:pointer;font-size:18px;line-height:1;
  opacity:0;transform:translateY(12px) scale(.9);pointer-events:none;transition:opacity .3s,transform .3s var(--uh-ease),background-color .2s;box-shadow:0 10px 24px -10px rgba(0,0,0,.5)}
.uh-top.uh-show{opacity:1;transform:none;pointer-events:auto}
.uh-top:hover{background:#1f2937}


/* ── word-by-word headings ── */
@keyframes uh-wordup{from{transform:translateY(110%) rotate(4deg);opacity:0}to{transform:none;opacity:1}}
.uh-sw{display:inline-block;overflow:hidden;vertical-align:bottom;padding-bottom:.14em;margin-bottom:-.14em}
.uh-sw-i{display:inline-block;transform:translateY(110%);opacity:0}
.uh-in .uh-sw-i{animation:uh-wordup .85s var(--uh-ease) both;animation-delay:calc(var(--i,0) * 75ms + 120ms)}

/* ── magnetic buttons ── */
.uh-mag{display:inline-block;transition:transform .3s var(--uh-ease)}

/* ── rotating gradient border ── */
@property --uh-ang{syntax:'<angle>';initial-value:0deg;inherits:false}
@keyframes uh-spinang{to{--uh-ang:360deg}}
.uh-conic{border-radius:1.5rem;padding:2px;height:100%;background:conic-gradient(from var(--uh-ang),#facc15,#4ade80,#60a5fa,#c084fc,#facc15);animation:uh-spinang 4s linear infinite}

/* ── ticker bands ── */
@keyframes uh-slide-l{to{transform:translateX(-50%)}}
@keyframes uh-slide-r{from{transform:translateX(-50%)}to{transform:translateX(0)}}
.uh-band{overflow:hidden;background:#000;color:#fff;white-space:nowrap;padding:18px 0;border-top:1px solid #111827;border-bottom:1px solid #111827}
.uh-track{display:inline-flex;align-items:center;gap:2.5rem;animation:uh-slide-l 42s linear infinite;will-change:transform}
.uh-track.r{animation-name:uh-slide-r;animation-duration:52s}
.uh-band:hover .uh-track{animation-play-state:paused}
.uh-big{font-size:clamp(1.5rem,3.2vw,2.4rem);font-weight:900;letter-spacing:-.01em;text-transform:uppercase;color:transparent;-webkit-text-stroke:1.2px rgba(255,255,255,.75)}
.uh-big.fill{color:#fff;-webkit-text-stroke:0}
.uh-mono{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:#6b7280}
.uh-spark{color:#4ade80;font-size:1.2rem;display:inline-block;animation:uh-spinslow 6s linear infinite}
@keyframes uh-spinslow{to{transform:rotate(360deg)}}

/* ── hero network canvas ── */
.uh-net{position:absolute;inset:0;width:100%;height:100%}

/* ── seal walkthrough ── */
@keyframes uh-burst{from{transform:scale(.4);opacity:.85}to{transform:scale(2.6);opacity:0}}
.uh-stage{position:relative;overflow:hidden;background:#000;border:1px solid #1f2937;border-radius:1.5rem}
.uh-stage::before{content:'';position:absolute;inset:0;pointer-events:none;background:radial-gradient(600px circle at 15% 0%,rgba(74,222,128,.14),transparent 60%),radial-gradient(500px circle at 90% 100%,rgba(96,165,250,.12),transparent 60%)}
.uh-dc{background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.1);border-radius:1rem;padding:1.25rem;opacity:.3;transform:translateY(10px) scale(.97);
  transition:opacity .6s var(--uh-ease),transform .6s var(--uh-ease),border-color .6s,box-shadow .6s}
.uh-dc.on{opacity:1;transform:none}
.uh-dc.now{border-color:rgba(74,222,128,.55);box-shadow:0 0 0 1px rgba(74,222,128,.22),0 0 44px -10px rgba(74,222,128,.5)}
.uh-dconn{position:relative;width:44px;height:2px;background:rgba(255,255,255,.1);border-radius:2px;overflow:hidden;flex-shrink:0}
.uh-dconn i{position:absolute;inset:0;transform-origin:left;transform:scaleX(0);background:linear-gradient(90deg,#4ade80,#60a5fa);transition:transform .8s var(--uh-ease)}
.uh-dconn.on i{transform:scaleX(1)}
.uh-filebox{position:relative;overflow:hidden;border-radius:.75rem;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);padding:.9rem;display:flex;align-items:center;gap:.75rem}
.uh-filebox.scanning::after{content:'';position:absolute;left:0;right:0;height:34px;top:-34px;background:linear-gradient(to bottom,transparent,rgba(74,222,128,.45),transparent);animation:uh-scan 1.2s ease-in-out infinite}
.uh-hashbox{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:12px;letter-spacing:.05em;line-height:1.75;color:#86efac;min-height:42px;white-space:nowrap}
.uh-blk{width:34px;height:34px;border-radius:8px;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.06);flex-shrink:0}
.uh-lk{width:10px;height:2px;background:rgba(255,255,255,.22);flex-shrink:0}
.uh-blk-new{opacity:0;transform:translateX(46px) scale(.5);border-color:#4ade80;background:rgba(74,222,128,.2);transition:opacity .6s var(--uh-ease),transform .7s var(--uh-ease)}
.uh-dc.on .uh-blk-new{opacity:1;transform:none}
.uh-cert{position:relative;border-radius:.75rem;background:linear-gradient(135deg,rgba(255,255,255,.1),rgba(255,255,255,.03));border:1px solid rgba(255,255,255,.14);padding:1rem;min-height:92px}
.uh-stamp{position:absolute;right:10px;bottom:10px;padding:4px 10px;border:2px solid #4ade80;color:#4ade80;border-radius:8px;font-weight:900;font-size:12px;letter-spacing:.12em;
  opacity:0;transform:scale(2.4) rotate(-18deg);transition:opacity .35s,transform .55s cubic-bezier(.2,1.5,.4,1)}
.uh-dc.on .uh-stamp{opacity:1;transform:scale(1) rotate(-8deg)}
.uh-burst{position:absolute;right:30px;bottom:14px;width:40px;height:40px;border-radius:50%;border:2px solid #4ade80;animation:uh-burst .9s ease-out both;pointer-events:none}
.uh-cap{animation:uh-fade .5s ease both}
.uh-pdot{width:8px;height:8px;border-radius:50%;background:rgba(255,255,255,.2);transition:background .4s,transform .4s}
.uh-pdot.on{background:#4ade80;transform:scale(1.3)}

/* ── scroll parallax ── */
.uh-par{transform:translate3d(0,var(--py,0px),0);will-change:transform}

/* ── accessibility ── */
@media (prefers-reduced-motion:reduce){
  *,*::before,*::after{animation-duration:.001ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;transition-duration:.001ms!important;transition-delay:0ms!important}
  .uh-reveal{opacity:1;transform:none}
  .uh-hash{display:none}
  .uh-tilt{transform:none!important}
}
`;

const v = (vars: Record<string, string | number>) => vars as unknown as CSSProperties;

const WORDS = ['document', 'contract', 'diploma', 'artwork', 'invoice', 'photo', 'video'];

const HASHES = [
  { t: '0xFD87…E447', l: '6%', d: '19s', s: '-3s' },
  { t: 'sha256:7be1…c9a0', l: '17%', d: '23s', s: '-11s' },
  { t: '✓ sealed', l: '29%', d: '17s', s: '-7s' },
  { t: 'tx 0x4d2f…ac81', l: '41%', d: '25s', s: '-15s' },
  { t: 'BEP20', l: '53%', d: '18s', s: '-1s' },
  { t: 'merkle root', l: '64%', d: '21s', s: '-9s' },
  { t: 'hash(file)', l: '75%', d: '24s', s: '-13s' },
  { t: '0x9a3c…d17b', l: '86%', d: '20s', s: '-5s' },
  { t: 'proof ✓', l: '93%', d: '22s', s: '-17s' },
];

function useInView<T extends Element>(threshold = 0.1) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold, rootMargin: '0px 0px -6% 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, inView] as const;
}

/** Fades/slides its children in the first time they scroll into view. */
function Reveal({
  children,
  delay = 0,
  variant = 'up',
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  variant?: 'up' | 'left' | 'right' | 'zoom';
  className?: string;
}) {
  const [ref, inView] = useInView<HTMLDivElement>(0.1);
  return (
    <div
      ref={ref}
      className={'uh-reveal uh-v-' + variant + (inView ? ' uh-in' : '') + (className ? ' ' + className : '')}
      style={v({ '--uh-d': delay + 'ms' })}
    >
      {children}
    </div>
  );
}

/** Subtle 3D tilt + cursor-following glow (mouse only). */
function Tilt({ children, className = '', max = 5 }: { children: ReactNode; className?: string; max?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.setProperty('--rx', ((0.5 - py) * max * 2).toFixed(2) + 'deg');
    el.style.setProperty('--ry', ((px - 0.5) * max * 2).toFixed(2) + 'deg');
    el.style.setProperty('--gx', (px * 100).toFixed(1) + '%');
    el.style.setProperty('--gy', (py * 100).toFixed(1) + '%');
  };
  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
  };
  return (
    <div ref={ref} className={'uh-tilt ' + className} onPointerMove={onMove} onPointerLeave={onLeave}>
      {children}
    </div>
  );
}

/** Counts up to `to` when scrolled into view; re-animates if `to` changes (e.g. live data arrives). */
function CountUp({ to, suffix = '', duration = 1700 }: { to: number; suffix?: string; duration?: number }) {
  const [ref, seen] = useInView<HTMLSpanElement>(0.2);
  const [val, setVal] = useState(0);
  const fromRef = useRef(0);
  useEffect(() => {
    if (!seen) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVal(to);
      fromRef.current = to;
      return;
    }
    const from = fromRef.current;
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      const next = Math.round(from + (to - from) * eased);
      fromRef.current = next;
      setVal(next);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [seen, to, duration]);
  if (to <= 0) return <span ref={ref}>...</span>;
  return (
    <span ref={ref}>
      {val.toLocaleString()}
      {suffix}
    </span>
  );
}


/** Splits a heading into words that rise into view one by one. */
function Split({ text }: { text: string }) {
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.split(' ').map((w, i) => (
          <Fragment key={i}>
            <span className="uh-sw"><span className="uh-sw-i" style={v({ '--i': i })}>{w}</span></span>{' '}
          </Fragment>
        ))}
      </span>
    </>
  );
}

/** Button wrapper that leans toward the cursor. */
function Magnetic({ children, strength = 0.22 }: { children: ReactNode; strength?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const move = (e: ReactPointerEvent<HTMLSpanElement>) => {
    if (e.pointerType !== 'mouse') return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    el.style.transform = 'translate(' + dx * strength + 'px,' + dy * strength + 'px)';
  };
  const leave = () => {
    if (ref.current) ref.current.style.transform = '';
  };
  return (
    <span ref={ref} className="uh-mag" onPointerMove={move} onPointerLeave={leave}>
      {children}
    </span>
  );
}

/** Living blockchain network behind the hero: drifting nodes, links, data pulses, cursor attraction. */
function HeroNet() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    type Node = { x: number; y: number; vx: number; vy: number; r: number };
    type Pulse = { a: Node; b: Node; t: number; s: number };
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const LINK = 135;
    let w = 0;
    let h = 0;
    let nodes: Node[] = [];
    let pulses: Pulse[] = [];
    let visible = true;
    let raf = 0;
    let tick = 0;
    const mouse = { x: -9999, y: -9999 };

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(72, Math.max(26, (w * h) / 15000)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.42,
        vy: (Math.random() - 0.5) * 0.42,
        r: 1.3 + Math.random() * 1.9,
      }));
      pulses = [];
    };

    const frame = () => {
      raf = requestAnimationFrame(frame);
      if (!visible) return;
      tick++;
      ctx.clearRect(0, 0, w, h);

      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;
        const dx = mouse.x - n.x;
        const dy = mouse.y - n.y;
        const d = Math.hypot(dx, dy);
        if (d < 190 && d > 1) {
          n.x += (dx / d) * 0.45;
          n.y += (dy / d) * 0.45;
        }
      }

      // links
      ctx.lineWidth = 1;
      const near: [Node, Node][] = [];
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < LINK) {
            ctx.strokeStyle = 'rgba(17,24,39,' + ((1 - d / LINK) * 0.2).toFixed(3) + ')';
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
            if (d < LINK * 0.8) near.push([a, b]);
          }
        }
      }

      // cursor links
      for (const n of nodes) {
        const d = Math.hypot(mouse.x - n.x, mouse.y - n.y);
        if (d < 190) {
          ctx.strokeStyle = 'rgba(34,197,94,' + ((1 - d / 190) * 0.55).toFixed(3) + ')';
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      }

      // nodes
      ctx.fillStyle = 'rgba(17,24,39,0.5)';
      for (const n of nodes) {
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // data pulses travelling along links
      if (tick % 22 === 0 && near.length && pulses.length < 14) {
        const [a, b] = near[Math.floor(Math.random() * near.length)];
        pulses.push({ a, b, t: 0, s: 0.018 + Math.random() * 0.014 });
      }
      for (let i = pulses.length - 1; i >= 0; i--) {
        const p = pulses[i];
        p.t += p.s;
        if (p.t >= 1) {
          pulses.splice(i, 1);
          continue;
        }
        const x = p.a.x + (p.b.x - p.a.x) * p.t;
        const y = p.a.y + (p.b.y - p.a.y) * p.t;
        ctx.fillStyle = 'rgba(34,197,94,0.22)';
        ctx.beginPath();
        ctx.arc(x, y, 9, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'rgba(34,197,94,0.95)';
        ctx.beginPath();
        ctx.arc(x, y, 3, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const onMove = (e: MouseEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };
    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };
    const onVis = () => {
      visible = !document.hidden && inView;
    };

    let inView = true;
    const io = new IntersectionObserver(([e]) => {
      inView = e.isIntersecting;
      onVis();
    });
    io.observe(canvas);
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();
    raf = requestAnimationFrame(frame);
    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('visibilitychange', onVis);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);
  return <canvas ref={ref} className="uh-net" aria-hidden="true" />;
}

const DEMO_HASH = 'e3b0c442 98fc1c14 9afbf4c8 996fb924';
const DEMO_CAPTIONS = [
  'Uploading contract.pdf…',
  'Generating the SHA-256 fingerprint…',
  'Writing the hash to the blockchain…',
  'Identity issued. Verifiable forever.',
  'Identity issued. Verifiable forever.',
];

/** Looping animated walkthrough: file → fingerprint → blockchain → certificate. */
function SealDemo() {
  const [ref, seen] = useInView<HTMLDivElement>(0.25);
  const [p, setP] = useState(0);
  const [scr, setScr] = useState('');

  useEffect(() => {
    if (!seen) return;
    const id = setInterval(() => setP(x => (x + 1) % 5), 1800);
    return () => clearInterval(id);
  }, [seen]);

  useEffect(() => {
    if (p !== 1) return;
    const hex = '0123456789abcdef';
    const id = setInterval(() => {
      let out = '';
      for (let i = 0; i < 32; i++) {
        out += hex[Math.floor(Math.random() * 16)];
        if (i % 8 === 7 && i < 31) out += ' ';
      }
      setScr(out);
    }, 70);
    return () => clearInterval(id);
  }, [p]);

  const hashText = p < 1 ? '········ ········ ········ ········' : p === 1 ? scr || DEMO_HASH : DEMO_HASH;
  const col = (i: number) => 'uh-dc' + (p >= i ? ' on' : '') + (p === i || (i === 3 && p === 4) ? ' now' : '');

  return (
    <div ref={ref} className="uh-stage p-5 sm:p-8">
      <div className="relative flex flex-col lg:flex-row lg:items-stretch gap-4 lg:gap-0">
        {/* 1 · file */}
        <div className={'flex-1 ' + col(0)}>
          <p className="text-xs font-mono text-gray-500 mb-3">01 · FILE</p>
          <div className={'uh-filebox' + (p === 0 ? ' scanning' : '')}>
            <span className="text-3xl">📄</span>
            <div>
              <p className="text-white text-sm font-bold">contract.pdf</p>
              <p className="text-gray-400 text-xs">2.4 MB · any file type</p>
            </div>
          </div>
          <p className="text-gray-400 text-xs mt-3 leading-relaxed">Drop in a document, image, video or audio file.</p>
        </div>

        <div className={'uh-dconn hidden lg:block self-center' + (p >= 1 ? ' on' : '')}><i /></div>

        {/* 2 · fingerprint */}
        <div className={'flex-1 ' + col(1)}>
          <p className="text-xs font-mono text-gray-500 mb-3">02 · FINGERPRINT</p>
          <div className="uh-hashbox">
            {[0, 2].map(i => (
              <div key={i}>{hashText.split(' ').slice(i, i + 2).join(' ')}</div>
            ))}
          </div>
          <p className="text-gray-400 text-xs mt-3 leading-relaxed">A unique SHA-256 hash – the file&apos;s permanent DNA.</p>
        </div>

        <div className={'uh-dconn hidden lg:block self-center' + (p >= 2 ? ' on' : '')}><i /></div>

        {/* 3 · blockchain */}
        <div className={'flex-1 ' + col(2)}>
          <p className="text-xs font-mono text-gray-500 mb-3">03 · BLOCKCHAIN</p>
          <div className="flex items-center overflow-hidden py-1">
            <span className="uh-blk" />
            <span className="uh-lk" />
            <span className="uh-blk" />
            <span className="uh-lk" />
            <span className="uh-blk uh-blk-new" />
          </div>
          <p className="text-gray-400 text-xs mt-3 leading-relaxed">Your hash is written on-chain: ETH, BNB, Base or Polygon.</p>
        </div>

        <div className={'uh-dconn hidden lg:block self-center' + (p >= 3 ? ' on' : '')}><i /></div>

        {/* 4 · certificate */}
        <div className={'flex-1 ' + col(3)}>
          <p className="text-xs font-mono text-gray-500 mb-3">04 · IDENTITY</p>
          <div className="uh-cert">
            <p className="text-white text-xs font-black tracking-widest">UHRATE</p>
            <p className="text-gray-400 text-xs mt-1">NFT certificate</p>
            <span className="uh-stamp">✓ SEALED</span>
            {p === 3 && <span key="burst" className="uh-burst" />}
          </div>
          <p className="text-gray-400 text-xs mt-3 leading-relaxed">Download the certificate and share the proof.</p>
        </div>
      </div>

      <div className="relative flex items-center justify-between gap-4 mt-6 pt-5 border-t border-white/10">
        <div className="flex items-center gap-3 min-w-0">
          <span className="uh-dot"><span className="uh-dot-ping" /></span>
          <p key={p} className="uh-cap text-sm text-gray-300 truncate">{DEMO_CAPTIONS[p]}</p>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          {[0, 1, 2, 3].map(i => (
            <span key={i} className={'uh-pdot' + (p >= i ? ' on' : '')} />
          ))}
        </div>
      </div>
    </div>
  );
}

const BAND_A = ['Seal', 'Verify', 'Lookup', 'Permanent Identity', 'Proof of Existence', 'Deepfake Detection', 'NFT Certificate'];
const BAND_B = ['SHA-256', 'BNB Smart Chain', 'Ethereum', 'Base', 'Polygon', 'BEP20', 'Immutable', 'Verifiable Forever'];

/** Two opposing infinite ticker rows. */
function Band() {
  const row = (items: string[], cls: string, big: boolean) => (
    <div className="overflow-hidden">
      <div className={'uh-track ' + cls}>
        {[0, 1].map(k =>
          items.map((t, i) => (
            <Fragment key={k + '-' + i}>
              <span className={big ? 'uh-big' + (i % 2 ? ' fill' : '') : 'uh-mono'}>{t}</span>
              <span className="uh-spark" aria-hidden="true">✦</span>
            </Fragment>
          ))
        )}
      </div>
    </div>
  );
  return (
    <div className="uh-band" aria-hidden="true">
      {row(BAND_A, '', true)}
      <div className="h-3" />
      {row(BAND_B, 'r', false)}
    </div>
  );
}

export default function Home() {
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'verify' | 'lookup'>('verify');
  const [user, setUser] = useState<any>(null);
  const [totalVerifications, setTotalVerifications] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [registryOpen, setRegistryOpen] = useState(false);
  const [tokenOpen, setTokenOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<'identity' | 'verify'>('identity');
  const [appModalOpen, setAppModalOpen] = useState(false);
  const [appPlatform, setAppPlatform] = useState<'android' | 'ios' | null>(null);

  // motion state
  const [scrolled, setScrolled] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [wordIdx, setWordIdx] = useState(0);
  const progressRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const moveBusy = useRef(false);

  useEffect(() => {
    const stored = localStorage.getItem('uhrate_user');
    if (stored) setUser(JSON.parse(stored));
    fetchStats();
  }, []);

  // scroll progress bar, header shadow, hero parallax, back-to-top
  useEffect(() => {
    let ticking = false;
    const par = Array.from(document.querySelectorAll<HTMLElement>('[data-par]'));
    const update = () => {
      const root = document.documentElement;
      const max = root.scrollHeight - root.clientHeight;
      const top = root.scrollTop || window.scrollY;
      if (progressRef.current) progressRef.current.style.transform = 'scaleX(' + (max > 0 ? top / max : 0) + ')';
      if (heroRef.current && top < 1400) heroRef.current.style.setProperty('--sy', String(top));
      const vh = window.innerHeight;
      for (const el of par) {
        const host = el.parentElement;
        if (!host) continue;
        const r = host.getBoundingClientRect();
        if (r.bottom < -300 || r.top > vh + 300) continue;
        el.style.setProperty('--py', ((r.top + r.height / 2 - vh / 2) * -0.07).toFixed(1) + 'px');
      }
      setScrolled(top > 8);
      setShowTop(top > 700);
      ticking = false;
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // rotating hero word
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => setWordIdx(i => (i + 1) % WORDS.length), 2600);
    return () => clearInterval(id);
  }, []);

  // close dropdowns on outside click, close everything on Escape
  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (!(e.target as HTMLElement).closest('[data-dd]')) {
        setRegistryOpen(false);
        setTokenOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setRegistryOpen(false);
        setTokenOpen(false);
        setAppModalOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  const fetchStats = async () => {
    try {
      const response = await fetch('/api/stats');
      const data = await response.json();
      if (data.totalVerifications) setTotalVerifications(data.totalVerifications);
    } catch {}
  };

  const handleLogout = () => {
    localStorage.removeItem('uhrate_user');
    setUser(null);
  };

  const openAppModal = (platform: 'android' | 'ios') => {
    setAppPlatform(platform);
    setAppModalOpen(true);
  };

  const goTo = (id: string, fallback?: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    else if (fallback) window.location.href = fallback;
  };

  // hero cursor spotlight
  const onHeroMove = (e: ReactMouseEvent<HTMLElement>) => {
    const el = heroRef.current;
    if (!el || moveBusy.current) return;
    moveBusy.current = true;
    const { clientX, clientY } = e;
    requestAnimationFrame(() => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', clientX - r.left + 'px');
      el.style.setProperty('--my', clientY - r.top + 'px');
      moveBusy.current = false;
    });
  };

  const prevIdx = (wordIdx - 1 + WORDS.length) % WORDS.length;

  return (
    <main className="min-h-screen bg-white uh-root">
      <style dangerouslySetInnerHTML={{ __html: UH_CSS }} />

      {/* ── COMING SOON MODAL ── */}
      {appModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4" onClick={() => setAppModalOpen(false)}>
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm uh-fade" />
          <div className="relative bg-white rounded-3xl p-8 max-w-sm w-full text-center shadow-2xl uh-zoomin" onClick={e => e.stopPropagation()}>
            <div className="text-5xl mb-4 uh-beat">{appPlatform === 'android' ? '🤖' : '🍎'}</div>
            <h3 className="text-2xl font-black text-gray-900 mb-2">Coming Soon</h3>
            <p className="text-gray-500 mb-2">
              The UHRATE {appPlatform === 'android' ? 'Android' : 'iOS'} app is under development.
            </p>
            <p className="text-sm text-gray-400 mb-6">
              Seal, verify, and lookup files from your phone – launching soon.
            </p>
            <div className="flex flex-col gap-3">
              <button
                onClick={() => setAppModalOpen(false)}
                className="uh-lift w-full py-3 bg-black text-white font-bold rounded-xl hover:bg-gray-800"
              >
                Got it
              </button>
              <button
                onClick={() => setAppModalOpen(false)}
                className="uh-lift w-full py-3 border border-gray-200 text-gray-500 text-sm rounded-xl hover:bg-gray-50"
              >
                Notify me when it launches
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── NAVIGATION ── */}
      <header className={'uh-header border-b border-gray-100 sticky top-0 z-50' + (scrolled ? ' uh-scrolled' : '')}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
          <button onClick={() => window.location.href = '/'} className="uh-logo flex items-center gap-2 bg-transparent border-0 cursor-pointer p-0 flex-shrink-0">
            <div className="uh-logo-mark w-8 h-8 bg-black rounded-lg flex items-center justify-center">
              <span className="text-white text-xs font-bold">UH</span>
            </div>
            <span className="font-bold text-gray-900 text-lg">UHRATE</span>
          </button>

          <nav className="hidden lg:flex items-center gap-1">
            {/* Identity dropdown */}
            <div className="relative" data-dd>
              <button onClick={() => { setRegistryOpen(!registryOpen); setTokenOpen(false); }} className="px-3 py-2 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg bg-transparent border-0 cursor-pointer flex items-center gap-1 font-medium">
                🔐 Give Identity <span className="text-xs">{registryOpen ? '▲' : '▼'}</span>
              </button>
              {registryOpen && (
                <div className="uh-pop absolute top-full left-0 mt-1 bg-white border border-gray-200 rounded-xl shadow-lg p-2 w-56 z-50">
                  <p className="text-xs text-gray-400 px-3 py-1 font-semibold uppercase tracking-wider">Platform</p>
                  {[
                    { icon: '🔏', label: 'Seal', href: '/seal' },
                    { icon: '📄', label: 'Document Registry', href: '/registry' },
                    { icon: '🎓', label: 'Education Registry', href: '/education' },
                    { icon: '⚖️', label: 'Legal Registry', href: '/legal' },
                    { icon: '📰', label: 'Media Registry', href: '/media' },
                  ].map(item => (
                    <button key={item.href} onClick={() => { window.location.href = item.href; setRegistryOpen(false); }} className="w-full flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg bg-transparent border-0 cursor-pointer text-left">
                      <span>{item.icon}</span>{item.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button onClick={() => window.location.href = '/verify'} className="px-3 py-2 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg bg-transparent border-0 cursor-pointer">
              🔍 Verify File
            </button>
            <button onClick={() => window.location.href = '/enterprise'} className="px-3 py-2 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg bg-transparent border-0 cursor-pointer">Bulk</button>
            <button onClick={() => window.location.href = '/api-marketplace'} className="px-3 py-2 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg bg-transparent border-0 cursor-pointer">API</button>
            {/* Token dropdown */}
            <div className="relative" data-dd>
              <button onClick={() => { setTokenOpen(!tokenOpen); setRegistryOpen(false); }} className="px-3 py-2 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg bg-transparent border-0 cursor-pointer flex items-center gap-1">
                Token <span className="text-xs">{tokenOpen ? '▲' : '▼'}</span>
              </button>
              {tokenOpen && (
                <div className="uh-pop absolute top-full left-0 mt-1 bg-white border border-gray-200 rounded-xl shadow-lg p-2 w-56 z-50">
                  {[
                    { icon: '🔥', label: 'Presale – $0.01/UHR', href: '/presale' },
                    { icon: '📊', label: 'Tokenomics', href: '/tokenomics' },
                    { icon: '🗺️', label: 'Roadmap', href: '/roadmap' },
                    { icon: '📄', label: 'Whitepaper', href: '/whitepaper' },
                    { icon: '📈', label: 'Investors', href: '/investors' },
                  ].map(item => (
                    <button key={item.href} onClick={() => { window.location.href = item.href; setTokenOpen(false); }} className="w-full flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg bg-transparent border-0 cursor-pointer text-left">
                      <span>{item.icon}</span>{item.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </nav>

          <div className="hidden lg:flex items-center gap-2 flex-shrink-0">
            {user ? (
              <div className="flex items-center gap-2">
                <button onClick={() => window.location.href = '/dashboard'} className="uh-lift px-4 py-2 text-sm text-gray-700 border border-gray-200 rounded-xl hover:bg-gray-50 bg-transparent cursor-pointer">Dashboard</button>
                <button onClick={handleLogout} className="px-3 py-2 text-xs text-gray-500 hover:text-gray-700 bg-transparent border-0 cursor-pointer">Logout</button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <button onClick={() => window.location.href = '/login'} className="px-4 py-2 text-sm text-gray-700 bg-transparent border-0 cursor-pointer hover:text-gray-900">Login</button>
                <button onClick={() => window.location.href = '/register'} className="uh-lift px-4 py-2 bg-black text-white text-sm font-medium rounded-xl hover:bg-gray-800">Sign up free</button>
              </div>
            )}
          </div>

          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="lg:hidden p-2 text-gray-600 bg-transparent border-0 cursor-pointer" aria-label="Toggle menu">
            {mobileMenuOpen ? '✕' : '☰'}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="uh-drop lg:hidden bg-white border-t border-gray-100 px-4 py-4 space-y-1 max-h-screen overflow-y-auto">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-3 py-1">Platform</p>
            {[
              { label: '🔏 Seal', href: '/seal' },
              { label: '✅ Verify', href: '/scan' },
              { label: '🔍 Lookup', href: '/lookup' },
              { label: '📄 Document Registry', href: '/registry' },
              { label: '🎓 Education Registry', href: '/education' },
              { label: '⚖️ Legal Registry', href: '/legal' },
              { label: '📰 Media Registry', href: '/media' },
            ].map(item => (
              <button key={item.href} onClick={() => { window.location.href = item.href; setMobileMenuOpen(false); }} className="w-full text-left px-3 py-2.5 text-sm text-gray-700 hover:bg-gray-50 rounded-xl bg-transparent border-0 cursor-pointer">{item.label}</button>
            ))}
            <div className="border-t border-gray-100 my-2" />
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-3 py-1">Tools</p>
            {[
              { label: '🔍 Verify File', href: '/verify' },
              { label: '📦 Bulk Verification', href: '/enterprise' },
              { label: '🔌 Developer API', href: '/api-marketplace' },
            ].map(item => (
              <button key={item.href} onClick={() => { window.location.href = item.href; setMobileMenuOpen(false); }} className="w-full text-left px-3 py-2.5 text-sm text-gray-700 hover:bg-gray-50 rounded-xl bg-transparent border-0 cursor-pointer">{item.label}</button>
            ))}
            <div className="border-t border-gray-100 my-2" />
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-3 py-1">Token</p>
            {[
              { label: '🔥 Presale – $0.01/UHR', href: '/presale' },
              { label: '📊 Tokenomics', href: '/tokenomics' },
              { label: '🗺️ Roadmap', href: '/roadmap' },
              { label: '📄 Whitepaper', href: '/whitepaper' },
              { label: '📈 Investors', href: '/investors' },
            ].map(item => (
              <button key={item.href} onClick={() => { window.location.href = item.href; setMobileMenuOpen(false); }} className="w-full text-left px-3 py-2.5 text-sm text-gray-700 hover:bg-gray-50 rounded-xl bg-transparent border-0 cursor-pointer">{item.label}</button>
            ))}
            <div className="border-t border-gray-100 my-2" />
            {user ? (
              <>
                <button onClick={() => { window.location.href = '/dashboard'; setMobileMenuOpen(false); }} className="w-full text-left px-3 py-2.5 text-sm text-gray-700 hover:bg-gray-50 rounded-xl bg-transparent border-0 cursor-pointer">Dashboard</button>
                <button onClick={() => { handleLogout(); setMobileMenuOpen(false); }} className="w-full text-left px-3 py-2.5 text-sm text-red-500 hover:bg-red-50 rounded-xl bg-transparent border-0 cursor-pointer">Logout</button>
              </>
            ) : (
              <>
                <button onClick={() => { window.location.href = '/login'; setMobileMenuOpen(false); }} className="w-full text-left px-3 py-2.5 text-sm text-gray-700 hover:bg-gray-50 rounded-xl bg-transparent border-0 cursor-pointer">Login</button>
                <button onClick={() => { window.location.href = '/register'; setMobileMenuOpen(false); }} className="w-full py-3 bg-black text-white text-sm font-medium rounded-xl hover:bg-gray-800 transition-colors text-center">Sign up free</button>
              </>
            )}
          </div>
        )}

        <div ref={progressRef} className="uh-progress" aria-hidden="true" />
      </header>

      {/* ── HERO ── */}
      <section
        ref={heroRef}
        onMouseMove={onHeroMove}
        className="relative overflow-hidden bg-white py-20 sm:py-28 px-4 text-center border-b border-gray-100"
      >
        {/* animated background */}
        <div className="uh-bg" aria-hidden="true">
          <div className="uh-grid" />
          <HeroNet />
          <div className="uh-parallax">
            <div className="uh-blob uh-b1" />
            <div className="uh-blob uh-b2" />
            <div className="uh-blob uh-b3" />
          </div>
          <div className="uh-spot" />
          {HASHES.map((h, i) => (
            <span
              key={h.t}
              className={'uh-hash' + (i % 2 ? ' hidden sm:block' : '')}
              style={v({ left: h.l, '--dur': h.d, '--del': h.s })}
            >
              {h.t}
            </span>
          ))}
        </div>

        <div className="relative max-w-5xl mx-auto">
          <div
            className="uh-hero-in inline-flex items-center gap-2 px-4 py-2 bg-black text-white rounded-full text-xs font-semibold mb-8"
            style={v({ '--d': '0ms' })}
          >
            <span className="uh-dot"><span className="uh-dot-ping" /></span>
            <span>
              <CountUp to={totalVerifications} /> documents given blockchain identity
            </span>
          </div>

          <h1 className="text-5xl sm:text-7xl font-black text-gray-900 mb-6 tracking-tight leading-none">
            <span className="sr-only">Every document deserves a permanent identity.</span>
            <span aria-hidden="true">
              <span className="uh-hero-in block" style={v({ '--d': '120ms' })}>
                Every{' '}
                <span className="uh-rotor">
                  {WORDS.map((w, i) => (
                    <span
                      key={w}
                      className={'uh-rotor-word' + (i === wordIdx ? ' uh-rotor-on' : i === prevIdx ? ' uh-rotor-out' : '')}
                    >
                      {w}
                    </span>
                  ))}
                </span>
              </span>
              <span className="uh-shimmer-text" style={v({ animationDelay: '260ms, 0s' })}>deserves a</span>
              <span className="uh-hero-in block" style={v({ '--d': '400ms' })}>
                <span className="relative inline-block">
                  permanent identity.
                  <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 400 12" fill="none">
                    <path className="uh-draw" pathLength={1} d="M0 10 Q200 0 400 10" stroke="#000" strokeWidth="3" fill="none" strokeLinecap="round" />
                  </svg>
                </span>
              </span>
            </span>
          </h1>

          <p className="uh-hero-in text-xl text-gray-500 mb-10 max-w-2xl mx-auto leading-relaxed" style={v({ '--d': '520ms' })}>
            UHRATE is the decentralized notary for the digital world. Give any file – document, image, video, audio – a permanent, immutable blockchain identity that proves its existence, ownership, and authenticity forever.
          </p>
          <div className="uh-hero-in flex gap-3 justify-center flex-wrap mb-16" style={v({ '--d': '640ms' })}>
            <Magnetic><button
              onClick={() => window.location.href = '/seal'}
              className="uh-lift uh-sheen px-8 py-4 bg-black text-white font-bold rounded-2xl text-base hover:bg-gray-800 shadow-lg"
            >
              🔏 Seal <span className="uh-arrow">→</span>
            </button></Magnetic>
            <Magnetic><button
              onClick={() => window.location.href = '/scan'}
              className="uh-lift px-8 py-4 border-2 border-gray-200 text-gray-700 font-semibold rounded-2xl text-base hover:border-gray-400 bg-white/60"
            >
              ✅ Verify – Free
            </button></Magnetic>
            <Magnetic><button
              onClick={() => window.location.href = '/lookup'}
              className="uh-lift px-8 py-4 border-2 border-gray-100 text-gray-600 font-semibold rounded-2xl text-base hover:border-gray-300 bg-white/60"
            >
              🔍 File Lookup
            </button></Magnetic>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto">
            {[
              { node: <CountUp to={totalVerifications} suffix="+" />, label: 'Files Identified' },
              { node: <CountUp to={4} duration={1100} />, label: 'Blockchains' },
              { node: <CountUp to={6} duration={1300} />, label: 'AI Models' },
              { node: <span className="uh-beat">∞</span>, label: 'Years of Proof' },
            ].map((stat, i) => (
              <div
                key={stat.label}
                className="uh-hero-in uh-lift bg-gray-50/90 rounded-2xl p-4 text-center"
                style={v({ '--d': 780 + i * 100 + 'ms' })}
              >
                <p className="text-2xl font-black text-gray-900">{stat.node}</p>
                <p className="text-xs text-gray-500 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TICKER BAND ── */}
      <Band />

      {/* ── LIVE WALKTHROUGH ── */}
      <section className="py-20 px-4 bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto">
          <Reveal className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-black text-white rounded-full text-xs font-bold mb-4">▶ Live walkthrough</div>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-3"><Split text="Watch a file get its identity" /></h2>
            <p className="text-gray-500 max-w-xl mx-auto">From upload to permanent blockchain record – in four moves.</p>
          </Reveal>
          <Reveal variant="zoom">
            <SealDemo />
          </Reveal>
        </div>
      </section>

      {/* ── TWO PRODUCTS ── */}
      <section className="py-16 px-4 bg-gray-50 border-b border-gray-100">
        <div className="max-w-5xl mx-auto">
          <Reveal className="text-center mb-10">
            <h2 className="text-3xl font-black text-gray-900 mb-3"><Split text="Two powerful tools. One platform." /></h2>
            <p className="text-gray-500">UHRATE gives you both – permanent digital identity and instant authenticity verification</p>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Identity */}
            <Reveal variant="left" className="h-full">
              <Tilt className="h-full rounded-3xl uh-glow-dark">
                <div className="uh-card bg-black text-white rounded-3xl p-8 h-full">
                  <div className="uh-icon w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-2xl mb-6">🔏</div>
                  <h3 className="text-2xl font-black mb-3">Digital Identity</h3>
                  <p className="text-gray-300 mb-6 leading-relaxed">
                    Give any file a permanent, immutable identity on the blockchain. Timestamped proof of existence, ownership, and authenticity – forever. No central authority. No expiry. No middleman.
                  </p>
                  <ul className="space-y-2 mb-8">
                    {[
                      'Permanent on-chain record',
                      'Proof of existence & ownership',
                      'NFT certificate issued',
                      'Verifiable by anyone, anywhere',
                      'ETH, BNB, Base, Polygon',
                    ].map((f, i) => (
                      <li key={f} className="uh-li flex items-center gap-2 text-sm text-gray-300" style={v({ '--i': i })}>
                        <span className="text-green-400">✓</span> {f}
                      </li>
                    ))}
                  </ul>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-2xl font-black text-white">$0.20 <span className="text-sm font-normal text-gray-400">or $0.10 in UHR</span></p>
                      <p className="text-xs text-gray-500">+ network gas fee</p>
                    </div>
                    <button
                      onClick={() => goTo('identity-section')}
                      className="uh-lift px-5 py-3 bg-white text-black font-bold rounded-xl text-sm hover:bg-gray-100"
                    >
                      Get Identity <span className="uh-arrow">→</span>
                    </button>
                  </div>
                </div>
              </Tilt>
            </Reveal>

            {/* Verify */}
            <Reveal variant="right" delay={120} className="h-full">
              <Tilt className="h-full rounded-3xl">
                <div className="uh-card bg-white border-2 border-gray-200 rounded-3xl p-8 h-full">
                  <div className="uh-icon w-12 h-12 bg-gray-100 rounded-2xl flex items-center justify-center text-2xl mb-6">🔍</div>
                  <h3 className="text-2xl font-black text-gray-900 mb-3">Authenticity Check</h3>
                  <p className="text-gray-500 mb-6 leading-relaxed">
                    Instantly check whether any file is original, AI-generated, deepfaked, or manipulated. Our AI models analyze the file and give you a trust score and detailed report.
                  </p>
                  <ul className="space-y-2 mb-8">
                    {[
                      'AI deepfake detection',
                      'AI generation probability',
                      'Manipulation analysis',
                      'Trust score 0-100',
                      'Free, no account needed',
                    ].map((f, i) => (
                      <li key={f} className="uh-li flex items-center gap-2 text-sm text-gray-600" style={v({ '--i': i, '--base': '400ms' })}>
                        <span className="text-green-500">✓</span> {f}
                      </li>
                    ))}
                  </ul>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-2xl font-black text-gray-900">Free</p>
                      <p className="text-xs text-gray-400">No account required</p>
                    </div>
                    <button
                      onClick={() => goTo('verify-section', '/scan')}
                      className="uh-lift px-5 py-3 bg-black text-white font-bold rounded-xl text-sm hover:bg-gray-800"
                    >
                      Check Now <span className="uh-arrow">→</span>
                    </button>
                  </div>
                </div>
              </Tilt>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── WHY IDENTITY MATTERS ── */}
      <section className="py-20 px-4 bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto">
          <Reveal className="text-center mb-14">
            <h2 className="text-3xl font-black text-gray-900 mb-3"><Split text="Why every file needs a permanent identity" /></h2>
            <p className="text-gray-500 max-w-2xl mx-auto">In a world of deepfakes, AI generation, and digital fraud – provenance is everything. UHRATE makes it impossible to fake the origin of a file.</p>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: '📰', title: 'Journalists & Media', problem: 'Fake images and videos spread as real news', solution: 'Timestamp original footage on-chain before publishing. Prove it was captured when and where you say.' },
              { icon: '🎓', title: 'Universities', problem: 'Fake degrees sold online for $200', solution: 'Issue tamper-proof blockchain certificates. Any employer verifies in 3 seconds – impossible to forge.' },
              { icon: '🎨', title: 'Creators & Artists', problem: 'Work stolen and claimed by others', solution: 'Timestamp your work before publishing. Own permanent, irrefutable proof of creation forever.' },
              { icon: '⚖️', title: 'Law Firms', problem: 'Contracts altered after signing', solution: 'Hash contracts on-chain. Any alteration creates a detectable mismatch – dispute-proof forever.' },
              { icon: '🏦', title: 'Banks & Finance', problem: 'Forged documents cost billions annually', solution: 'Require blockchain identity on all submitted documents. Fraud becomes cryptographically impossible.' },
              { icon: '🏢', title: 'Enterprise', problem: 'No reliable way to verify supplier documents', solution: 'Build document verification into your workflow via UHRATE API. Scale to thousands of files instantly.' },
            ].map((item, i) => (
              <Reveal key={item.title} delay={(i % 3) * 100} className="h-full">
                <div className="uh-lift uh-card h-full p-6 border border-gray-100 rounded-2xl hover:border-gray-300 bg-white">
                  <div className="uh-icon text-3xl mb-3 inline-block">{item.icon}</div>
                  <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-xs text-red-500 font-semibold mb-2">❌ Problem: {item.problem}</p>
                  <p className="text-xs text-green-600 font-semibold">✓ UHRATE: {item.solution}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IDENTITY WORKS ── */}
      <section className="py-20 px-4 bg-black text-white border-b border-gray-800">
        <div className="max-w-5xl mx-auto">
          <Reveal className="text-center mb-14">
            <h2 className="text-3xl font-black mb-3"><Split text="How digital identity works" /></h2>
            <p className="text-gray-400">From file to permanent blockchain record in under 60 seconds</p>
          </Reveal>
          <Reveal className="relative">
            <div className="uh-line hidden sm:block" aria-hidden="true">
              <div className="uh-line-fill" />
              <div className="uh-packet" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-5 gap-4">
              {[
                { num: '01', icon: '📤', title: 'Upload File', desc: 'Any file type. Any size up to 50MB.' },
                { num: '02', icon: '🧬', title: 'DNA Fingerprint', desc: "Unique SHA-256 hash generated – your file's permanent fingerprint." },
                { num: '03', icon: '🤖', title: 'AI Analysis', desc: 'Deepfake, manipulation and AI detection scores generated.' },
                { num: '04', icon: '⛓️', title: 'On-Chain Record', desc: 'Hash deployed to your chosen blockchain. Permanent. Immutable.' },
                { num: '05', icon: '📜', title: 'Identity Issued', desc: 'Download certificate. Share proof. Verifiable forever.' },
              ].map((step, i) => (
                <div key={step.num} className="text-center">
                  <div className="uh-step-icon w-12 h-12 rounded-2xl flex items-center justify-center text-xl mx-auto mb-3" style={v({ '--i': i })}>{step.icon}</div>
                  <div className="uh-li" style={v({ '--i': i * 5, '--base': '500ms' })}>
                    <p className="text-xs text-gray-500 font-mono mb-1">{step.num}</p>
                    <p className="font-bold text-white text-sm mb-1">{step.title}</p>
                    <p className="text-xs text-gray-400 leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── IDENTITY SECTION ── */}
      <section id="identity-section" className="uh-anchor py-16 px-4 bg-gray-50 border-b border-gray-100">
        <div className="max-w-3xl mx-auto">
          <Reveal className="text-center mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-black text-white rounded-full text-xs font-bold mb-4">🔏 Give Your File a Permanent Identity</div>
            <h2 className="text-3xl font-black text-gray-900 mb-3"><Split text="Identity Registry" /></h2>
            <p className="text-gray-500">Choose the type of document to register on the blockchain</p>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            {[
              { icon: '📄', title: 'Document Identity', desc: 'Any document, contract, or file', href: '/registry', color: 'border-gray-200 hover:border-black' },
              { icon: '🎓', title: 'Education Credential', desc: 'Degrees, diplomas, certificates', href: '/education', color: 'border-gray-200 hover:border-blue-400' },
              { icon: '⚖️', title: 'Legal Document', desc: 'Contracts, NDAs, agreements', href: '/legal', color: 'border-gray-200 hover:border-purple-400' },
              { icon: '📰', title: 'Media & Content', desc: 'Photos, videos, audio, articles', href: '/media', color: 'border-gray-200 hover:border-green-400' },
            ].map((item, i) => (
              <Reveal key={item.href} delay={(i % 2) * 110} variant={i % 2 ? 'right' : 'left'} className="h-full">
                <button onClick={() => window.location.href = item.href} className={'uh-lift uh-card w-full h-full bg-white border-2 rounded-2xl p-6 text-left cursor-pointer shadow-sm ' + item.color}>
                  <div className="uh-icon text-3xl mb-3 inline-block">{item.icon}</div>
                  <p className="font-bold text-gray-900 mb-1">{item.title}</p>
                  <p className="text-sm text-gray-500 mb-3">{item.desc}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-400">$0.20 · or $0.10 with UHR</span>
                    <span className="text-xs font-bold text-black">Register <span className="uh-arrow">→</span></span>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
          <Reveal delay={150}>
            <div className="bg-white border border-gray-200 rounded-2xl p-5 text-center">
              <p className="text-sm text-gray-500 mb-2">
                Pay with <strong>ETH, BNB, Base, or Polygon</strong> – or save 50% by paying with <strong>UHR token</strong>
              </p>
              <div className="flex gap-3 justify-center">
                <button onClick={() => window.location.href = '/register'} className="uh-lift px-4 py-2 border border-gray-200 text-gray-700 text-xs font-semibold rounded-xl hover:bg-gray-50">Create Free Account</button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── THREE PRODUCTS ── */}
      <section className="py-16 px-4 bg-white border-b border-gray-100">
        <div className="max-w-5xl mx-auto">
          <Reveal className="text-center mb-10">
            <h2 className="text-3xl font-black text-gray-900 mb-3"><Split text="Three powerful tools. One platform." /></h2>
            <p className="text-gray-500">Everything you need to protect, analyse, and verify digital files</p>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <Reveal delay={0} className="h-full">
              <Tilt className="h-full rounded-3xl uh-glow-dark">
                <div className="uh-conic">
                <button onClick={() => window.location.href = '/seal'} className="uh-card w-full h-full bg-black text-white rounded-[22px] p-8 text-left cursor-pointer border-0 hover:bg-gray-900 transition-colors">
                  <div className="uh-icon text-4xl mb-4 inline-block">🔏</div>
                  <h3 className="text-xl font-black mb-2">Seal</h3>
                  <p className="text-gray-300 text-sm mb-4">Give any file a permanent, immutable identity on the blockchain. Proof of existence, ownership, and authenticity – forever.</p>
                  <p className="text-yellow-400 font-bold text-sm">$0.20 · or $0.10 in UHR →</p>
                </button>
                </div>
              </Tilt>
            </Reveal>
            <Reveal delay={120} className="h-full">
              <Tilt className="h-full rounded-3xl">
                <button onClick={() => window.location.href = '/scan'} className="uh-card w-full h-full bg-white border-2 border-gray-200 rounded-3xl p-8 text-left cursor-pointer hover:border-gray-400 hover:shadow-md transition-all">
                  <div className="uh-icon text-4xl mb-4 inline-block">🧬</div>
                  <h3 className="text-xl font-black text-gray-900 mb-2">Verify</h3>
                  <p className="text-gray-500 text-sm mb-4">AI-powered analysis for deepfakes, manipulation, AI generation. Get a detailed trust report with scores across 6 AI models.</p>
                  <p className="text-green-600 font-bold text-sm">Free – No account needed →</p>
                </button>
              </Tilt>
            </Reveal>
            <Reveal delay={240} className="h-full">
              <Tilt className="h-full rounded-3xl">
                <button onClick={() => window.location.href = '/lookup'} className="uh-card w-full h-full bg-white border-2 border-gray-200 rounded-3xl p-8 text-left cursor-pointer hover:border-gray-400 hover:shadow-md transition-all">
                  <div className="uh-icon text-4xl mb-4 inline-block">🔍</div>
                  <h3 className="text-xl font-black text-gray-900 mb-2">Lookup</h3>
                  <p className="text-gray-500 text-sm mb-4">Check if any file has been sealed on UHRATE. Upload the file, enter a certificate ID, or paste a SHA-256 hash.</p>
                  <p className="text-blue-600 font-bold text-sm">Free – Instant results →</p>
                </button>
              </Tilt>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── INVESTOR SECTION ── */}
      <section className="relative overflow-hidden py-20 px-4 bg-black text-white border-b border-gray-800">
        <div className="uh-aurora" aria-hidden="true">
          <span className="uh-a1" />
          <span className="uh-a2" />
        </div>
        <div className="relative max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <Reveal variant="left">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-yellow-400/10 border border-yellow-400/20 rounded-full text-yellow-400 text-xs font-bold mb-6 uppercase tracking-wider">
                🪙 UHR Token
              </div>
              <h2 className="text-3xl sm:text-4xl font-black mb-4"><Split text="Invest in the trust infrastructure of the internet" /></h2>
              <p className="text-gray-400 mb-6 leading-relaxed">
                UHRATE is building the decentralized notary layer for the digital world. Every document, credential, and piece of content that needs permanent proof of existence will need UHRATE. UHR powers the entire network.
              </p>
              <div className="space-y-3 mb-8">
                {[
                  { label: 'Presale Price', value: '$0.01 per UHR' },
                  { label: 'Total Supply', value: '1,000,000,000 UHR' },
                  { label: 'Network', value: 'BNB Smart Chain (BEP20)' },
                  { label: 'Contract', value: '0xFD87...E447' },
                ].map((item, i) => (
                  <div key={item.label} className="uh-li flex justify-between py-2 border-b border-white/10" style={v({ '--i': i, '--base': '350ms' })}>
                    <span className="text-gray-400 text-sm">{item.label}</span>
                    <span className="text-white font-semibold text-sm">{item.value}</span>
                  </div>
                ))}
              </div>
              <div className="flex gap-3 flex-wrap">
                <button onClick={() => window.location.href = '/tokenomics'} className="uh-lift px-6 py-3 border border-white/20 text-white font-semibold rounded-xl text-sm hover:bg-white/10">Tokenomics</button>
                <button onClick={() => window.location.href = '/whitepaper'} className="uh-lift px-6 py-3 border border-white/20 text-white font-semibold rounded-xl text-sm hover:bg-white/10">Whitepaper</button>
              </div>
            </Reveal>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: '💸', title: '50% Cheaper', desc: 'Pay $0.10 in UHR vs $0.20 in ETH for every identity deployment', anim: 'uh-beat' },
                { icon: '🔥', title: 'Deflationary', desc: '10% of all UHR fees burned permanently on every transaction', anim: 'uh-flicker' },
                { icon: '📈', title: 'Buyback', desc: '20% of platform revenue used quarterly to buy and burn UHR', anim: 'uh-beat' },
                { icon: '🌍', title: 'Global Market', desc: '$50B+ document verification market with zero dominant Web3 player', anim: 'uh-beat' },
              ].map((item, i) => (
                <Reveal key={item.title} variant="zoom" delay={i * 110} className="h-full">
                  <div className="uh-bob" style={v({ '--i': i })}>
                    <div className="uh-lift uh-card h-full bg-white/5 border border-white/10 rounded-2xl p-5">
                      <div className="text-2xl mb-2"><span className={'uh-icon ' + item.anim}>{item.icon}</span></div>
                      <p className="font-bold text-white text-sm mb-1">{item.title}</p>
                      <p className="text-xs text-gray-400">{item.desc}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-16 px-4 bg-white border-b border-gray-100">
        <Reveal className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-black text-gray-900 mb-4"><Split text="Start protecting your files today." /></h2>
          <p className="text-gray-500 mb-8">Give your documents a permanent identity. Check any file for authenticity. Free to start – forever.</p>
          <div className="flex gap-3 justify-center flex-wrap">
            <Magnetic>
              <button onClick={() => goTo('identity-section')} className="uh-lift uh-ring px-8 py-4 bg-black text-white font-bold rounded-2xl text-sm hover:bg-gray-800">
                🔏 Give a File Permanent Identity
              </button>
            </Magnetic>
            <Magnetic>
              <button onClick={() => goTo('verify-section', '/scan')} className="uh-lift px-8 py-4 border-2 border-gray-200 text-gray-700 font-semibold rounded-2xl text-sm hover:border-gray-400">
                🔍 Check File Authenticity
              </button>
            </Magnetic>
          </div>
        </Reveal>
      </section>

      {/* ── MOBILE APP SECTION ── */}
      <section className="py-20 px-4 bg-gray-50 border-b border-gray-100">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <Reveal variant="left">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-black text-white rounded-full text-xs font-bold mb-6 uppercase tracking-wider">
                📱 Mobile App
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-4"><Split text="UHRATE in your pocket" /></h2>
              <p className="text-gray-500 mb-8 leading-relaxed">
                Seal, verify, and lookup files from anywhere. The UHRATE mobile app brings the full power of blockchain document identity to your phone – Android and iOS.
              </p>
              <ul className="space-y-3 mb-10">
                {[
                  'Seal any file directly from your phone',
                  'Verify documents on the go',
                  'Instant blockchain confirmation',
                  'Access your full seal history',
                ].map((f, i) => (
                  <li key={f} className="uh-li flex items-center gap-3 text-sm text-gray-700" style={v({ '--i': i, '--base': '300ms' })}>
                    <span className="w-5 h-5 bg-black rounded-full flex items-center justify-center text-white text-xs flex-shrink-0">✓</span>
                    {f}
                  </li>
                ))}
              </ul>
              <div className="flex gap-4 flex-wrap">
                {/* Google Play Button */}
                <button
                  onClick={() => openAppModal('android')}
                  className="uh-lift flex items-center gap-3 px-5 py-3 bg-black text-white rounded-2xl hover:bg-gray-800 border-0 cursor-pointer"
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
                    <path d="M3.18 23.76c.35.2.74.24 1.12.12l12.2-6.89-2.64-2.64-10.68 9.41zm16.28-9.18L16.8 12l2.66-2.58-9.96-5.62c-.38-.22-.82-.24-1.2-.06l10.16 10.84zm-16.28-9.34L13.86 14.4l2.64-2.64L4.3.12C3.92-.08 3.53-.04 3.18.16c-.58.33-.58 1.1 0 1.44l-.58 3.64zm15.36 5.44L16.8 12l1.94-1.92c.64-.36.64-1.28 0-1.64l-2.08-1.18L14 9.92l2.66 2.66-2.66 2.66 2.66 2.66 2.08-1.18c.64-.36.64-1.28 0-1.64z"/>
                  </svg>
                  <div className="text-left">
                    <p className="text-xs text-gray-300 leading-none">Get it on</p>
                    <p className="text-sm font-bold leading-tight">Google Play</p>
                  </div>
                </button>

                {/* App Store Button */}
                <button
                  onClick={() => openAppModal('ios')}
                  className="uh-lift flex items-center gap-3 px-5 py-3 bg-black text-white rounded-2xl hover:bg-gray-800 border-0 cursor-pointer"
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                  </svg>
                  <div className="text-left">
                    <p className="text-xs text-gray-300 leading-none">Download on the</p>
                    <p className="text-sm font-bold leading-tight">App Store</p>
                  </div>
                </button>
              </div>
            </Reveal>

            {/* Phone mockup */}
            <Reveal variant="right" delay={100} className="flex justify-center lg:justify-end">
              <div className="uh-par" data-par>
              <div className="uh-float relative">
                {/* Phone frame */}
                <div className="w-64 h-[520px] bg-black rounded-[3rem] border-4 border-gray-800 shadow-2xl overflow-hidden relative">
                  {/* Notch */}
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-6 bg-black rounded-b-2xl z-10" />
                  {/* Screen content */}
                  <div className="bg-white h-full pt-8 px-4 pb-4 flex flex-col">
                    {/* App header */}
                    <div className="flex items-center gap-2 mb-4 pt-2">
                      <div className="w-6 h-6 bg-black rounded-md flex items-center justify-center">
                        <span className="text-white text-xs font-black">UH</span>
                      </div>
                      <span className="font-black text-gray-900 text-sm">UHRATE</span>
                    </div>
                    {/* Mock seal card */}
                    <div className="bg-black rounded-2xl p-4 mb-3">
                      <p className="text-white text-xs font-bold mb-1">🔏 Seal Document</p>
                      <p className="text-gray-400 text-xs">Drop any file to give it a permanent blockchain identity</p>
                      <div className="uh-dash mt-3 border border-dashed border-gray-600 rounded-xl p-3 text-center">
                        <p className="text-xs" style={{ color: 'inherit' }}>Tap to upload</p>
                      </div>
                    </div>
                    {/* Mock verify card */}
                    <div className="uh-scan bg-gray-50 border border-gray-200 rounded-2xl p-4 mb-3">
                      <p className="text-gray-900 text-xs font-bold mb-1">🧬 Verify File</p>
                      <div className="flex items-center gap-2 mt-2">
                        <div className="flex-1 bg-green-100 rounded-lg p-2">
                          <p className="text-green-700 text-xs font-bold">Trust Score</p>
                          <p className="text-green-900 text-lg font-black"><CountUp to={94} duration={1800} /></p>
                          <div className="uh-bar"><span /></div>
                        </div>
                        <div className="flex-1 bg-gray-100 rounded-lg p-2">
                          <p className="text-gray-500 text-xs">AI Detection</p>
                          <p className="text-gray-900 text-xs font-bold">Original</p>
                        </div>
                      </div>
                    </div>
                    {/* Bottom nav mock */}
                    <div className="mt-auto border-t border-gray-100 pt-3 flex justify-around">
                      {['🔏', '🧬', '🔍', '👤'].map((icon, i) => (
                        <div key={i} className="uh-navicon text-lg" style={v({ '--i': i })}>{icon}</div>
                      ))}
                    </div>
                  </div>
                </div>
                {/* Glow effect */}
                <div className="absolute -inset-4 bg-black/5 rounded-[4rem] -z-10 blur-xl" />
              </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-white border-t border-gray-100 py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-7 h-7 bg-black rounded-lg flex items-center justify-center">
                  <span className="text-white text-xs font-bold">UH</span>
                </div>
                <span className="font-bold text-gray-900">UHRATE</span>
              </div>
              <p className="text-xs text-gray-500 leading-relaxed mb-3">The decentralized notary for the digital world. Permanent identity for every file.</p>
              <p className="text-xs text-gray-400 mb-3">hello@uhrate.online</p>
              <div>
                <p className="text-xs text-gray-400 mb-2">Follow us</p>
                <div className="flex gap-2 flex-wrap">
                  <button onClick={() => window.open('https://x.com/uhrate_official', '_blank')} className="uh-lift flex items-center gap-1 px-2.5 py-1.5 bg-gray-100 rounded-lg hover:bg-gray-200 border-0 cursor-pointer">
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.748l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                    <span className="text-xs text-gray-600">X</span>
                  </button>
                  <button onClick={() => window.open('https://t.me/uhrateofficial', '_blank')} className="uh-lift flex items-center gap-1 px-2.5 py-1.5 bg-gray-100 rounded-lg hover:bg-gray-200 border-0 cursor-pointer">
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.248-1.97 9.289c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12L7.088 14.86l-2.95-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.718.726z"/></svg>
                    <span className="text-xs text-gray-600">Telegram</span>
                  </button>
                  <button onClick={() => window.open('https://www.instagram.com/uhrate', '_blank')} className="uh-lift flex items-center gap-1 px-2.5 py-1.5 bg-gray-100 rounded-lg hover:bg-gray-200 border-0 cursor-pointer">
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                    <span className="text-xs text-gray-600">Instagram</span>
                  </button>
                </div>
              </div>
            </div>
            <div>
              <p className="font-semibold text-gray-900 text-sm mb-3">Platform</p>
              <div className="space-y-2">
                {[
                  { label: '🔏 Seal', href: '/seal' },
                  { label: '✅ Verify', href: '/scan' },
                  { label: '🔍 Lookup', href: '/lookup' },
                  { label: 'Document Registry', href: '/registry' },
                  { label: 'Education Registry', href: '/education' },
                  { label: 'Legal Registry', href: '/legal' },
                  { label: 'Media Registry', href: '/media' },
                  { label: 'Bulk Verification', href: '/enterprise' },
                  { label: 'Developer API', href: '/api-marketplace' },
                ].map(item => (
                  <button key={item.href} onClick={() => window.location.href = item.href} className="uh-link block text-xs text-gray-500 hover:text-gray-900 bg-transparent border-0 cursor-pointer text-left">{item.label}</button>
                ))}
              </div>
            </div>
            <div>
              <p className="font-semibold text-gray-900 text-sm mb-3">Token</p>
              <div className="space-y-2">
                {[
                  { label: 'Tokenomics', href: '/tokenomics' },
                  { label: '🗺️ Roadmap', href: '/roadmap' },
                  { label: 'Whitepaper', href: '/whitepaper' },
                  { label: 'Investors', href: '/investors' },
                  { label: 'Analytics', href: '/analytics' },
                ].map(item => (
                  <button key={item.href} onClick={() => window.location.href = item.href} className="uh-link block text-xs text-gray-500 hover:text-gray-900 bg-transparent border-0 cursor-pointer text-left">{item.label}</button>
                ))}
              </div>
            </div>
            <div>
              <p className="font-semibold text-gray-900 text-sm mb-3">Company</p>
              <div className="space-y-2">
                {[
                  { label: 'Dashboard', href: '/dashboard' },
                  { label: 'Contact', href: '/contact' },
                  { label: 'Terms of Service', href: '/terms' },
                  { label: 'Privacy Policy', href: '/privacy' },
                ].map(item => (
                  <button key={item.href} onClick={() => window.location.href = item.href} className="uh-link block text-xs text-gray-500 hover:text-gray-900 bg-transparent border-0 cursor-pointer text-left">{item.label}</button>
                ))}
                <p className="text-xs text-gray-400 pt-2">uhrate.online</p>
              </div>
              {/* App download in footer */}
              <div className="mt-4">
                <p className="text-xs text-gray-400 mb-2">Mobile App</p>
                <div className="flex flex-col gap-1.5">
                  <button onClick={() => openAppModal('android')} className="uh-lift flex items-center gap-2 px-3 py-1.5 bg-black text-white rounded-lg hover:bg-gray-800 border-0 cursor-pointer w-full">
                    <span className="text-xs">🤖</span>
                    <span className="text-xs font-semibold">Google Play</span>
                  </button>
                  <button onClick={() => openAppModal('ios')} className="uh-lift flex items-center gap-2 px-3 py-1.5 bg-black text-white rounded-lg hover:bg-gray-800 border-0 cursor-pointer w-full">
                    <span className="text-xs">🍎</span>
                    <span className="text-xs font-semibold">App Store</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Partners Ticker */}
          <div className="border-t border-gray-100 pt-6 mb-6">
            <p className="text-xs text-gray-400 mb-4 text-center font-semibold uppercase tracking-wider">Partners & Ecosystem</p>
            <div className="uh-marq overflow-hidden relative">
              <div className="flex animate-marquee gap-8 whitespace-nowrap">
                {[
                  { name: 'IQ.wiki', url: 'https://iq.wiki/wiki/uhrate', bg: 'bg-blue-600', text: 'IQ', desc: 'Listed' },
                  { name: 'CryptoPulse', url: 'https://www.cryptopulse.top/', bg: 'bg-purple-600', text: 'CP', desc: 'Web3 SocialFi' },
                  { name: 'ATT Global', url: 'https://www.attglobal.io/', bg: 'bg-orange-500', text: 'ATT', desc: 'Web3 Advertising' },
                  { name: 'CoinGecko', url: 'https://www.coingecko.com/', bg: 'bg-green-500', text: 'G', desc: 'Listed' },
                  { name: 'CoinMarketCap', url: 'https://coinmarketcap.com/', bg: 'bg-blue-500', text: 'CMC', desc: 'Listed' },
                  { name: 'IQ.wiki', url: 'https://iq.wiki/wiki/uhrate', bg: 'bg-blue-600', text: 'IQ', desc: 'Listed' },
                  { name: 'CryptoPulse', url: 'https://www.cryptopulse.top/', bg: 'bg-purple-600', text: 'CP', desc: 'Web3 SocialFi' },
                  { name: 'ATT Global', url: 'https://www.attglobal.io/', bg: 'bg-orange-500', text: 'ATT', desc: 'Web3 Advertising' },
                  { name: 'CoinGecko', url: 'https://www.coingecko.com/', bg: 'bg-green-500', text: 'G', desc: 'Listed' },
                  { name: 'CoinMarketCap', url: 'https://coinmarketcap.com/', bg: 'bg-blue-500', text: 'CMC', desc: 'Listed' },
                ].map((partner, i) => (
                  <a key={i} href={partner.url} target="_blank" rel="noopener noreferrer" className="uh-lift flex items-center gap-2 px-4 py-2 border border-gray-100 rounded-xl hover:border-gray-300 hover:bg-gray-50 no-underline flex-shrink-0">
                    <div className={`w-7 h-7 ${partner.bg} rounded-lg flex items-center justify-center`}>
                      <span className="text-white text-xs font-black">{partner.text}</span>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-900">{partner.name}</p>
                      <p className="text-xs text-gray-400">{partner.desc}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-gray-100 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-xs text-gray-400">© 2026 UHRATE. All rights reserved.</p>
            <p className="text-xs text-gray-400">The decentralized notary for the digital world · BNB Smart Chain</p>
          </div>
        </div>
      </footer>

      {/* back to top */}
      <button
        className={'uh-top' + (showTop ? ' uh-show' : '')}
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        ↑
      </button>
    </main>
  );
}
