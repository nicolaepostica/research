import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {LINES} from './lines';

const FPS = 30;
const GAP = 9; // frames between lines
const LEAD = 6; // frames before first line

type Seg = {id: string; who: string; text: string; from: number; dur: number};
const SEGS: Seg[] = (() => {
  let t = LEAD;
  return LINES.map((l) => {
    const dur = Math.ceil(l.dur * FPS);
    const s = {id: l.id, who: l.who, text: l.text, from: t, dur};
    t += dur + GAP;
    return s;
  });
})();
export const totalFrames = SEGS[SEGS.length - 1].from + SEGS[SEGS.length - 1].dur + 45;

const C = {
  bgWarm: '#f6e7d0', bgDark: '#1d1b2e', red: '#d7263d', ink: '#22223b', skin: '#f2c9a0', skinDark: '#d9a77c',
  hair: '#c9c9c9', cardigan: '#7b5ea7', hoodie: '#2b2d42', white: '#ffffff', yellow: '#ffd23f', green: '#2a9d8f',
};

const speakingAt = (frame: number, who: string) =>
  SEGS.some((s) => s.who === who && frame >= s.from && frame < s.from + s.dur);

const mouthOpen = (frame: number, talking: boolean) =>
  talking ? 4 + Math.abs(Math.sin(frame * 0.85)) * 16 + Math.abs(Math.sin(frame * 0.37)) * 6 : 3;

const Grandma: React.FC<{frame: number; worried?: number; phone?: boolean}> = ({frame, worried = 0, phone = true}) => {
  const talk = speakingAt(frame, 'bunica');
  const m = mouthOpen(frame, talk);
  const blink = frame % 90 < 4 ? 1 : 0;
  const bob = Math.sin(frame / 12) * 4;
  return (
    <svg width={700} height={900} viewBox="0 0 700 900" style={{transform: `translateY(${bob}px)`}}>
      {/* body */}
      <path d="M140 900 Q150 600 350 580 Q550 600 560 900 Z" fill={C.cardigan} />
      <path d="M350 590 L320 900 M350 590 L380 900" stroke="#5e4689" strokeWidth={8} />
      {/* neck + head */}
      <rect x={315} y={500} width={70} height={100} fill={C.skinDark} />
      <ellipse cx={350} cy={380} rx={170} ry={190} fill={C.skin} />
      {/* hair + bun */}
      <circle cx={350} cy={175} r={70} fill={C.hair} />
      <path d="M180 360 Q190 190 350 200 Q510 190 520 360 Q500 260 350 255 Q200 260 180 360 Z" fill={C.hair} />
      {/* brows (raise when worried) */}
      <path d={`M240 ${300 - worried * 18} Q275 ${285 - worried * 28} 310 ${300 - worried * 8}`} stroke="#8d8d8d" strokeWidth={9} fill="none" strokeLinecap="round" />
      <path d={`M390 ${300 - worried * 8} Q425 ${285 - worried * 28} 460 ${300 - worried * 18}`} stroke="#8d8d8d" strokeWidth={9} fill="none" strokeLinecap="round" />
      {/* glasses */}
      <circle cx={275} cy={355} r={48} fill="#ffffff55" stroke={C.ink} strokeWidth={8} />
      <circle cx={425} cy={355} r={48} fill="#ffffff55" stroke={C.ink} strokeWidth={8} />
      <line x1={323} y1={355} x2={377} y2={355} stroke={C.ink} strokeWidth={8} />
      {/* eyes */}
      <ellipse cx={275} cy={358} rx={12} ry={blink ? 2 : 14 + worried * 4} fill={C.ink} />
      <ellipse cx={425} cy={358} rx={12} ry={blink ? 2 : 14 + worried * 4} fill={C.ink} />
      {/* cheeks + nose */}
      <circle cx={230} cy={430} r={26} fill="#f4a3a3" opacity={0.6} />
      <circle cx={470} cy={430} r={26} fill="#f4a3a3" opacity={0.6} />
      <path d="M350 380 Q365 420 345 430" stroke={C.skinDark} strokeWidth={7} fill="none" strokeLinecap="round" />
      {/* mouth */}
      <ellipse cx={350} cy={480} rx={36} ry={m} fill="#7a2e2e" />
      {/* phone in hand */}
      {phone && (
        <g transform={`rotate(-12 560 420)`}>
          <rect x={520} y={330} width={90} height={170} rx={16} fill={C.ink} />
          <rect x={530} y={345} width={70} height={130} rx={8} fill="#8ecae6" />
          <ellipse cx={560} cy={520} rx={55} ry={40} fill={C.skin} />
        </g>
      )}
    </svg>
  );
};

const Scammer: React.FC<{frame: number; smirk?: number}> = ({frame, smirk = 0}) => {
  const talk = speakingAt(frame, 'escroc');
  const m = mouthOpen(frame, talk) * 0.8;
  const glint = frame % 60 < 30;
  return (
    <svg width={700} height={800} viewBox="0 0 700 800">
      {/* hoodie body */}
      <path d="M120 800 Q140 560 350 540 Q560 560 580 800 Z" fill={C.hoodie} />
      {/* hood */}
      <path d="M160 470 Q150 150 350 140 Q550 150 540 470 Q530 560 350 570 Q170 560 160 470 Z" fill={C.hoodie} />
      {/* face in shadow */}
      <ellipse cx={350} cy={380} rx={135} ry={155} fill="#b08968" />
      <ellipse cx={350} cy={300} rx={140} ry={70} fill="#00000055" />
      {/* eyes */}
      <path d="M270 360 Q295 345 320 362" stroke={C.ink} strokeWidth={10} fill="none" strokeLinecap="round" />
      <path d="M380 362 Q405 345 430 360" stroke={C.ink} strokeWidth={10} fill="none" strokeLinecap="round" />
      {glint && <circle cx={300} cy={352} r={4} fill={C.white} />}
      {/* sly mouth */}
      <path d={`M300 ${450 - smirk * 6} Q350 ${470 + m} 410 ${440 - smirk * 14}`} stroke="#5a2a2a" strokeWidth={10} fill={talk ? '#5a2a2a' : 'none'} strokeLinecap="round" />
      {/* headset */}
      <path d="M205 360 Q200 200 350 195 Q500 200 495 360" stroke="#111" strokeWidth={16} fill="none" />
      <rect x={185} y={330} width={40} height={80} rx={14} fill="#111" />
      <rect x={475} y={330} width={40} height={80} rx={14} fill="#111" />
      <path d="M205 400 Q230 470 300 470" stroke="#111" strokeWidth={8} fill="none" />
      <circle cx={305} cy={470} r={12} fill={C.red} />
    </svg>
  );
};

const Subtitle: React.FC<{seg: Seg; frame: number}> = ({seg, frame}) => {
  const local = frame - seg.from;
  const chars = Math.floor(interpolate(local, [0, seg.dur * 0.85], [0, seg.text.length], {extrapolateRight: 'clamp'}));
  const color = seg.who === 'escroc' ? C.red : seg.who === 'bunica' ? C.cardigan : C.ink;
  const label = seg.who === 'escroc' ? '„BANCA”' : seg.who === 'bunica' ? 'MARIA' : '';
  return (
    <div style={{position: 'absolute', bottom: 150, left: 60, right: 60, background: C.white, borderRadius: 32, padding: '34px 40px', boxShadow: '0 12px 0 #00000022', fontFamily: 'Noto Sans, Liberation Sans, Arial, sans-serif'}}>
      {label && <div style={{color, fontWeight: 800, fontSize: 34, marginBottom: 8, letterSpacing: 2}}>{label}</div>}
      <div style={{color: C.ink, fontSize: 50, lineHeight: 1.25, fontWeight: 700}}>{seg.text.slice(0, chars)}</div>
    </div>
  );
};

const Title: React.FC<{frame: number}> = ({frame}) => {
  const {fps} = useVideoConfig();
  const s = spring({frame, fps, config: {damping: 12}});
  const ring = Math.sin(frame * 1.6) * 10;
  return (
    <AbsoluteFill style={{background: C.bgDark, alignItems: 'center', justifyContent: 'center', fontFamily: 'Noto Sans, Liberation Sans, Arial, sans-serif'}}>
      <div style={{fontSize: 230, fontWeight: 900, color: C.yellow, transform: `scale(${s})`, letterSpacing: 6}}>ȚEAPA</div>
      <div style={{fontSize: 56, color: C.white, marginTop: 20, opacity: s}}>Ep. 1 · Apelul de la „bancă”</div>
      <div style={{fontSize: 200, marginTop: 80, transform: `rotate(${ring}deg)`}}>📞</div>
    </AbsoluteFill>
  );
};

const CallScene: React.FC<{frame: number; smsAt?: number}> = ({frame, smsAt}) => {
  const shake = frame < SEGS[1].from + 20 ? Math.sin(frame * 2.2) * 6 : 0;
  const sms = smsAt !== undefined ? spring({frame: frame - smsAt, fps: FPS, config: {damping: 14}}) : 0;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{height: '50%', background: C.bgDark, alignItems: 'center', justifyContent: 'flex-end', overflow: 'hidden'}}>
        <div style={{position: 'absolute', top: 40, left: 50, color: '#ffffff66', fontSize: 34, fontFamily: 'Noto Sans, Liberation Sans, Arial, sans-serif'}}>undeva, într-un call-center…</div>
        <Scammer frame={frame} smirk={smsAt !== undefined ? 1 : 0} />
      </AbsoluteFill>
      <AbsoluteFill style={{top: '50%', height: '50%', background: C.bgWarm, alignItems: 'center', justifyContent: 'flex-end', overflow: 'hidden', transform: `translateX(${shake}px)`}}>
        <Grandma frame={frame} worried={speakingAt(frame, 'escroc') || speakingAt(frame, 'bunica') ? 1 : 0.3} />
        {smsAt !== undefined && (
          <div style={{position: 'absolute', top: 60, right: 50, width: 430, background: C.white, borderRadius: 28, padding: 26, fontSize: 32, fontFamily: 'Noto Sans, Liberation Sans, Arial, sans-serif', color: C.ink, transform: `scale(${sms})`, boxShadow: '0 10px 0 #00000022'}}>
            <b>SMS · Banca</b><br />Codul tău: <b>482913</b>.<br />Nu-l comunica nimănui!
          </div>
        )}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const StopScene: React.FC<{frame: number; from: number}> = ({frame, from}) => {
  const s = spring({frame: frame - from, fps: FPS, config: {damping: 8}});
  return (
    <AbsoluteFill style={{background: C.red, alignItems: 'center', justifyContent: 'center', fontFamily: 'Noto Sans, Liberation Sans, Arial, sans-serif'}}>
      <svg width={560} height={560} viewBox="0 0 100 100" style={{transform: `scale(${s}) rotate(${(1 - s) * -40}deg)`}}>
        <polygon points="30,2 70,2 98,30 98,70 70,98 30,98 2,70 2,30" fill={C.white} />
        <polygon points="32,7 68,7 93,32 93,68 68,93 32,93 7,68 7,32" fill={C.red} />
        <text x="50" y="60" textAnchor="middle" fontSize="26" fontWeight="900" fill={C.white} fontFamily="Noto Sans, Liberation Sans, Arial, sans-serif">STOP</text>
      </svg>
      <div style={{color: C.white, fontSize: 64, fontWeight: 900, textAlign: 'center', marginTop: 40, padding: '0 60px', opacity: s}}>Banca NU îți cere<br />codul din SMS</div>
    </AbsoluteFill>
  );
};

const TipsScene: React.FC<{frame: number; from: number}> = ({frame, from}) => {
  const tips = ['Închide apelul', 'Sună tu la numărul de pe card', 'Nu dicta coduri nimănui'];
  return (
    <AbsoluteFill style={{background: C.bgWarm, padding: 80, paddingTop: 220, fontFamily: 'Noto Sans, Liberation Sans, Arial, sans-serif'}}>
      <div style={{fontSize: 70, fontWeight: 900, color: C.ink, marginBottom: 50}}>Ce faci?</div>
      {tips.map((t, i) => {
        const s = spring({frame: frame - from - i * 25, fps: FPS, config: {damping: 14}});
        return (
          <div key={t} style={{display: 'flex', alignItems: 'center', gap: 30, marginBottom: 40, opacity: s, transform: `translateX(${(1 - s) * 200}px)`}}>
            <div style={{width: 90, height: 90, borderRadius: 45, background: C.green, color: C.white, fontSize: 52, fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{i + 1}</div>
            <div style={{fontSize: 54, fontWeight: 700, color: C.ink}}>{t}</div>
          </div>
        );
      })}
      <div style={{position: 'absolute', bottom: 520, left: 80, fontSize: 48, color: C.red, fontWeight: 800, opacity: interpolate(frame - from, [90, 110], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>Partea 2: ce a făcut Maria →</div>
    </AbsoluteFill>
  );
};

export const Episode: React.FC = () => {
  const frame = useCurrentFrame();
  const [l1, l2, l3, l4, l5, l6] = SEGS;
  const current = SEGS.find((s) => frame >= s.from && frame < s.from + s.dur + GAP);
  let scene: React.ReactNode;
  if (frame < l2.from) scene = <Title frame={frame} />;
  else if (frame < l4.from) scene = <CallScene frame={frame} />;
  else if (frame < l5.from) scene = <CallScene frame={frame} smsAt={l4.from + 50} />;
  else if (frame < l6.from) scene = <StopScene frame={frame} from={l5.from} />;
  else scene = <TipsScene frame={frame} from={l6.from} />;
  return (
    <AbsoluteFill style={{background: C.bgDark}}>
      {scene}
      {current && current.id !== 'l1' && <Subtitle seg={current} frame={frame} />}
      {SEGS.map((s) => (
        <Sequence key={s.id} from={s.from} durationInFrames={s.dur + GAP}>
          <Audio src={staticFile(`${s.id}.mp3`)} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
