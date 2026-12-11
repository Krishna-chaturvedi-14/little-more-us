// Hand-drawn SVG doodles. Her character is drawn from the reference photo: dark curly hair
// (long curls over one shoulder), arched brows, winged liner, side-glancing eyes, nose ring, ear studs, freckled cheeks.
// The hero is an original masked character (not a licensed one), in blue and pink.

export const C = {
  ink: '#14183a', midnight: '#0b1437', royal: '#2a4bd7', baby: '#bcd9ff', powder: '#ffd1e3',
  rose: '#d98aa6', magenta: '#b0457f', lav: '#e7dcff', paper: '#fff8f4', skin: '#d99a74',
  hair: '#1d1322', gold: '#ffc83d',
}

// Global defs: wobbly ink filter + shared gradients. Rendered once in <App/>.
export function Defs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <defs>
        <filter id="rough" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="2.6" />
        </filter>
        <radialGradient id="seed" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#6b3a1e" /><stop offset="1" stopColor="#3b1f10" />
        </radialGradient>
      </defs>
    </svg>
  )
}

const Heart = ({ x, y, s = 1, fill = C.rose, rot = 0, cls = '' }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} className={'ink ' + cls}>
    <path d="M0 6 C-14 -4 -9 -16 0 -9 C9 -16 14 -4 0 6Z" fill={fill} />
  </g>
)
export const Star = ({ x, y, s = 1, fill = C.gold, cls = '' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} className={'ink ' + cls}>
    <path d="M0 -9 L2.6 -2.8 L9 -2.4 L4 1.8 L5.6 8 L0 4.6 L-5.6 8 L-4 1.8 L-9 -2.4 L-2.6 -2.8Z" fill={fill} />
  </g>
)
export const Sparkle = ({ x, y, s = 1, cls = '' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} className={cls}>
    <path d="M0 -8 Q1 -1 8 0 Q1 1 0 8 Q-1 1 -8 0 Q-1 -1 0 -8Z" fill="#fff" />
  </g>
)

// ---------------------------------------------------------------- HER
export function Her({ x = 0, y = 0, s = 1, flip = false, mood = 'smile', look = 'side', legs = true, body = true, rot = 0, holdUp = false }) {
  const eyeDx = look === 'side' ? -3.2 : look === 'right' ? 3 : 0
  const fairSkin = '#edb99a'
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${flip ? -s : s} ${s})`} className="ink" filter="url(#rough)">
      {/* fuller curly hair on both sides */}
      <g fill={C.hair}>
        {[[-42,-22,18],[-36,-40,20],[-20,-48,21],[-2,-50,20],[18,-48,21],[36,-38,20],[43,-20,18],
          [-46,-4,20],[-48,16,18],[-46,36,18],[-42,56,17],[-38,76,15],[-30,94,12],
          [46,-4,20],[48,16,18],[46,36,18],[42,56,17],[38,76,15],[30,94,12]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} />)}
      </g>
      <g fill="none" style={{ stroke: '#3a2230', strokeWidth: 5.5, strokeLinecap: 'round' }}>
        <path d="M-44 58 q10 8 0 18 q-10 9 0 18" /><path d="M44 58 q-10 8 0 18 q10 9 0 18" />
      </g>

      {body && (
        <g>
          {/* arm raised? */}
          {holdUp && <path d="M26 50 Q50 20 46 -18" fill="none" style={{ stroke: C.ink, strokeWidth: 16 }} />}
          {holdUp && <path d="M26 50 Q50 20 46 -18" fill="none" style={{ stroke: C.royal, strokeWidth: 11 }} />}
          {/* legs */}
          {legs && (
            <g>
              <rect x="-25" y="92" width="21" height="46" rx="10" fill={C.powder} />
              <rect x="4" y="92" width="21" height="46" rx="10" fill={C.powder} />
              <rect x="-28" y="128" width="27" height="14" rx="7" fill={C.midnight} />
              <rect x="1" y="128" width="27" height="14" rx="7" fill={C.midnight} />
            </g>
          )}
          {/* torso: blue suit, pink side panels, faint web lines on the sleeves */}
          <path d="M-30 38 Q-36 32 -14 30 L14 30 Q36 32 30 38 L35 98 Q0 108 -35 98 Z" fill="#b59a25" />
          <path d="M-30 38 Q-18 25 -8 31 L0 40 L8 31 Q18 25 30 38 L17 66 L0 58 L-17 66Z" fill="#d7b82d" />
          <g fill="none" style={{ stroke: '#8f7620', strokeWidth: 1.2 }} opacity=".8">
            <path d="M-32 46 Q-25 52 -18 46 M-33 60 Q-25 66 -18 60 M-34 74 Q-26 80 -18 74" />
            <path d="M32 46 Q25 52 18 46 M33 60 Q25 66 18 60 M34 74 Q26 80 18 74" />
          </g>
          {/* the halter neckline ties at the back */}
          <path d="M-12 32 L12 32 L8 46 L0 40 L-8 46Z" fill={C.magenta} />
          <path d="M2 40 Q14 54 6 70 Q0 56 -2 44Z" fill={C.rose} />
        </g>
      )}

      {/* ears + studs */}
      <ellipse cx="-31" cy="3" rx="5" ry="7" fill={fairSkin} />
      <ellipse cx="31" cy="3" rx="5" ry="7" fill={fairSkin} />
      <circle cx="-31" cy="-1" r="1.8" fill="#e9eeff" style={{ stroke: '#8a95c9', strokeWidth: 1 }} />
      <circle cx="31" cy="-1" r="1.8" fill="#e9eeff" style={{ stroke: '#8a95c9', strokeWidth: 1 }} />
      {/* face */}
      <ellipse cx="0" cy="2" rx="31" ry="33" fill={fairSkin} />
      <ellipse cx="-17" cy="13" rx="8" ry="4.5" fill="#ffb0ba" opacity=".55" className="ns" />
      <ellipse cx="17" cy="13" rx="8" ry="4.5" fill="#ffb0ba" opacity=".55" className="ns" />
      {[[-20,8],[-14,14],[-23,14],[19,9],[14,15],[22,15]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r="1" fill="#8d4a32" className="ns" opacity=".7" />)}
      {/* curly fringe */}
      <g fill={C.hair}>
        {[[-24,-26,11],[-12,-31,12],[2,-33,12],[16,-29,11],[27,-22,10],[-30,-14,9]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} />)}
      </g>
      <path d="M-26 -20 q-8 8 0 16 q8 5 4 -4" fill="none" style={{ stroke: C.hair, strokeWidth: 3.5, strokeLinecap: 'round' }} />
      <path d="M26 -20 q8 8 0 16 q-8 5 -4 -4" fill="none" style={{ stroke: C.hair, strokeWidth: 3.5, strokeLinecap: 'round' }} />
      {/* brows: strong, arched */}
      <path d="M-24 -9 Q-14 -17 -4 -10" fill="none" style={{ stroke: C.hair, strokeWidth: 3.6 }} />
      <path d="M4 -10 Q14 -17 24 -9" fill="none" style={{ stroke: C.hair, strokeWidth: 3.6 }} />
      {/* eyes */}
      {mood === 'cheeky' ? (
        <g>
          <ellipse cx="-13" cy="0" rx="9" ry="7" fill="#fff" /><ellipse cx="13" cy="0" rx="9" ry="7" fill="#fff" />
          <circle cx="-13" cy="0.5" r="5.2" fill="#3a1d14" className="ns" /><circle cx="13" cy="0.5" r="5.2" fill="#3a1d14" className="ns" />
          <Star x={-14} y={-1} s={0.42} fill="#fff" /><Star x={12} y={-1} s={0.42} fill="#fff" />
          <path d="M-22 -2 Q-13 -9 -4 -3" fill="none" style={{ stroke: C.ink, strokeWidth: 3 }} />
          <path d="M4 -3 Q13 -9 22 -2 L27 -6" fill="none" style={{ stroke: C.ink, strokeWidth: 3 }} />
          <path d="M-22 -2 L-27 -6" fill="none" style={{ stroke: C.ink, strokeWidth: 3 }} />
        </g>
      ) : mood === 'sleep' ? (
        <g fill="none" style={{ stroke: C.ink, strokeWidth: 2.6 }}>
          <path d="M-22 0 Q-13 6 -4 0" /><path d="M4 0 Q13 6 22 0" />
          <path d="M-22 0 l-4 -2 M22 0 l4 -2" />
        </g>
      ) : (
        <g>
          <ellipse cx="-13" cy="0" rx="9" ry={mood === 'wow' ? 8 : 6.5} fill="#fff" />
          <ellipse cx="13" cy="0" rx="9" ry={mood === 'wow' ? 8 : 6.5} fill="#fff" />
          <circle cx={-13 + eyeDx} cy="0.5" r="4.6" fill="#3a1d14" className="ns" />
          <circle cx={13 + eyeDx} cy="0.5" r="4.6" fill="#3a1d14" className="ns" />
          <circle cx={-14.5 + eyeDx} cy="-1.2" r="1.5" fill="#fff" className="ns" />
          <circle cx={11.5 + eyeDx} cy="-1.2" r="1.5" fill="#fff" className="ns" />
          {/* winged liner */}
          <path d="M-22 -2 Q-13 -9 -4 -3" fill="none" style={{ stroke: C.ink, strokeWidth: 3 }} />
          <path d="M4 -3 Q13 -9 22 -2 L27 -6" fill="none" style={{ stroke: C.ink, strokeWidth: 3 }} />
          <path d="M-22 -2 L-27 -6" fill="none" style={{ stroke: C.ink, strokeWidth: 3 }} />
        </g>
      )}
      {/* nose + nose ring */}
      <path d="M-1 5 Q-5 14 0 15 Q4 15 3 12" fill="none" style={{ stroke: '#8d4a32', strokeWidth: 1.8 }} />
      <circle cx="-4.4" cy="14.5" r="3.1" fill="none" style={{ stroke: '#e9eeff', strokeWidth: 1.9 }} />
      <circle cx="-4.4" cy="14.5" r="3.1" fill="none" style={{ stroke: '#6c78b8', strokeWidth: 0.6 }} />
      {/* mouth */}
      {mood === 'cheeky' ? (
        <g>
          <path d="M-9 21 Q0 28 9 21 Q0 24 -9 21Z" fill="#c25d7c" />
          <path d="M-4 24 Q0 40 5 24Z" fill="#ff7fa6" />
          <path d="M0 26 V33" fill="none" style={{ stroke: '#c25d7c', strokeWidth: 1.4 }} />
        </g>
      ) : mood === 'wow' ? (
        <ellipse cx="0" cy="25" rx="4" ry="5" fill="#8a2b4d" />
      ) : (
        <path d="M-8 22 Q0 31 8 22 Q0 25 -8 22Z" fill="#c25d7c" />
      )}
    </g>
  )
}

// ---------------------------------------------------------------- HERO (red and blue Spiderman-inspired)
export function Hero({ x = 0, y = 0, s = 1, flip = false, mood = 'smile', legs = true, rot = 0, armOut = false, children }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${flip ? -s : s} ${s})`} className="ink" filter="url(#rough)">
      {legs && (
        <g>
          <path d="M-21 91 Q-27 112 -24 134 L-3 134 L-1 94Z" fill="#245fae" />
          <path d="M1 94 L3 134 L24 134 Q27 112 21 91Z" fill="#245fae" />
          <path d="M-24 126 Q-13 130 -3 126 L-3 134 L-25 134Z" fill="#c91d25" />
          <path d="M3 126 Q13 130 24 126 L25 134 L3 134Z" fill="#c91d25" />
          <path d="M-28 134 Q-15 130 -2 134 L-2 142 Q-18 145 -30 140Z" fill="#a50f18" />
          <path d="M2 134 Q15 130 28 134 L30 140 Q18 145 2 142Z" fill="#a50f18" />
        </g>
      )}

      <path d="M-27 36 Q-34 32 -21 29 Q0 24 21 29 Q34 32 27 36 L31 91 Q0 102 -31 91Z" fill="#c91d25" />
      <path d="M-31 72 Q-17 80 0 80 Q17 80 31 72 L31 91 Q0 102 -31 91Z" fill="#245fae" />
      <path d="M-27 36 Q-15 42 -9 58 L-12 73 Q-22 68 -27 57Z" fill="#245fae" />
      <path d="M27 36 Q15 42 9 58 L12 73 Q22 68 27 57Z" fill="#245fae" />
      <path d="M0 26 V82 M-25 38 Q0 49 25 38 M-29 57 Q0 69 29 57 M-20 30 Q0 48 20 30" fill="none" style={{ stroke: '#231830', strokeWidth: 1.15, opacity: .9 }} />

      <path d="M-7 48 Q-12 40 -18 44 Q-19 53 -7 63Z" fill="#111125" />
      <path d="M7 48 Q12 40 18 44 Q19 53 7 63Z" fill="#111125" />
      <path d="M-7 48 Q0 55 7 48 L5 66 Q0 61 -5 66Z" fill="#ececf4" stroke="#111125" strokeWidth="1" />
      <path d="M0 52 l4 7 l-4 5 l-4 -5Z" fill="#111125" />

      {armOut ? (
        <g>
          <path d="M-25 42 Q-46 48 -58 31 L-67 42 Q-52 64 -28 57Z" fill="#c91d25" />
          <circle cx="-68" cy="34" r="7" fill="#c91d25" />
          {children}
        </g>
      ) : (
        <>
          <path d="M-27 43 Q-37 57 -31 79 Q-29 88 -21 84 L-15 58Z" fill="#c91d25" />
          <path d="M27 43 Q37 57 31 79 Q29 88 21 84 L15 58Z" fill="#c91d25" />
        </>
      )}

      <path d="M-22 -17 Q-20 -34 0 -38 Q20 -34 22 -17 Q20 9 0 20 Q-20 9 -22 -17Z" fill="#d5222b" />
      <path d="M-22 -17 Q0 -8 22 -17 M0 -38 V20 M-16 -25 Q0 -16 16 -25 M-18 -6 Q0 6 18 -6" fill="none" style={{ stroke: '#2a1a2d', strokeWidth: 1.35 }} />

      {mood === 'love' ? (
        <g>
          <path d="M-19 -18 Q-10 -28 -2 -18 Q-9 -8 -19 -18Z" fill="#fff" stroke="#111125" strokeWidth="1.2" />
          <path d="M19 -18 Q10 -28 2 -18 Q9 -8 19 -18Z" fill="#fff" stroke="#111125" strokeWidth="1.2" />
          <Heart x={-10} y={-18} s={0.35} fill={C.magenta} />
          <Heart x={10} y={-18} s={0.35} fill={C.magenta} />
        </g>
      ) : (
        <g>
          <path d="M-20 -16 Q-11 -27 -2 -17 Q-11 -7 -20 -16Z" fill="#fff" stroke="#111125" strokeWidth="1.2" />
          <path d="M20 -16 Q11 -27 2 -17 Q11 -7 20 -16Z" fill="#fff" stroke="#111125" strokeWidth="1.2" />
          <circle cx="-11" cy="-17" r="2.3" fill={C.ink} />
          <circle cx="11" cy="-17" r="2.3" fill={C.ink} />
        </g>
      )}
      <path d="M-5 7 Q0 11 5 7" fill="none" style={{ stroke: '#281827', strokeWidth: 1.8 }} />
    </g>
  )
}

// ---------------------------------------------------------------- props
export function SunflowerDoodle({ x = 0, y = 0, s = 1, rot = 0, stem = false }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} className="ink" filter="url(#rough)">
      {stem && <path d="M0 14 Q4 50 -2 90" fill="none" style={{ stroke: '#3e8a5a', strokeWidth: 5 }} />}
      {stem && <path d="M2 56 q16 -14 24 -4 q-12 12 -24 4Z" fill="#5bb27a" />}
      {Array.from({ length: 12 }).map((_, i) => (
        <ellipse key={i} cx="0" cy="-19" rx="6.5" ry="13" fill={C.gold} transform={`rotate(${i * 30})`} />
      ))}
      <circle r="12" fill="url(#seed)" />
      {[[-4, -3], [3, -4], [0, 3], [-5, 4], [5, 3]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r="1.1" fill="#c68b4a" className="ns" />)}
    </g>
  )
}

export function Bubble({ x, y, w = 120, h = 44, text, tail = 'left', size = 15 }) {
  const tx = tail === 'left' ? x + 18 : x + w - 18
  return (
    <g className="ink">
      <path d={`M${x + 10} ${y} h${w - 20} q10 0 10 10 v${h - 20} q0 10 -10 10 h${-(w - 20) + (tail === 'left' ? 0 : 0)} H${tx + 10} l${tail === 'left' ? -8 : 8} 14 l-2 -14 H${x + 10} q-10 0 -10 -10 v${-(h - 20)} q0 -10 10 -10Z`} fill="#fff" />
      <text x={x + w / 2} y={y + h / 2 + 5} textAnchor="middle" className="ns" style={{ fontFamily: 'Patrick Hand, cursive', fontSize: size, fill: C.ink, stroke: 'none' }}>{text}</text>
    </g>
  )
}

export function Skyline({ y = 190, tone = '#0e1a5c', glow = true, seed = 1 }) {
  const b = [[0,50,34],[34,80,28],[62,40,40],[102,95,30],[132,60,36],[168,110,26],[194,70,40],[234,52,32],[266,100,34],[300,66,38],[338,88,30],[368,56,40]]
  return (
    <g>
      {b.map(([bx, bh, bw], i) => (
        <g key={i}>
          <rect x={bx} y={y - bh + (i % 3) * 6} width={bw} height={bh + 200} fill={tone} />
          {glow && Array.from({ length: Math.floor(bh / 18) }).map((_, k) => (
            (k + i + seed) % 2 === 0 && <rect key={k} x={bx + 6 + ((k * 7) % (bw - 12))} y={y - bh + 10 + k * 16 + (i % 3) * 6} width="5" height="7" fill={(k + i) % 3 ? C.powder : C.baby} opacity=".85" />
          ))}
        </g>
      ))}
    </g>
  )
}

export function Sky({ id, stops, h = 300, stars = 22, moon = false, sun = false }) {
  const rnd = (n) => ((n * 9301 + 49297) % 233280) / 233280
  return (
    <g>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          {stops.map(([o, c], i) => <stop key={i} offset={o} stopColor={c} />)}
        </linearGradient>
      </defs>
      <rect width="400" height={h} fill={`url(#${id})`} />
      {sun && <circle cx="200" cy="196" r="62" fill="#ffc6dc" opacity=".55" />}
      {sun && <circle cx="200" cy="196" r="38" fill="#ffdce8" opacity=".9" />}
      {moon && <g><circle cx="318" cy="60" r="26" fill="#fff6e6" /><circle cx="328" cy="52" r="22" fill="#2a3a9e" opacity=".0" /></g>}
      {Array.from({ length: stars }).map((_, i) => (
        <circle key={i} cx={rnd(i + 1) * 400} cy={rnd(i + 40) * (h * 0.55)} r={0.8 + rnd(i + 7) * 1.5} fill="#fff" className="twinkle" style={{ animationDelay: `${(i % 7) * 0.4}s` }} />
      ))}
    </g>
  )
}

export function Wall({ y = 224, w = 400, h = 76 }) {
  return (
    <g className="ink">
      <rect x="-6" y={y} width={w + 12} height={h} fill="#c9b6f0" />
      <rect x="-6" y={y} width={w + 12} height="12" fill="#e7dcff" />
      {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${i * 54 - 4} ${y + 12} v${h}`} fill="none" style={{ strokeWidth: 1.3, opacity: 0.5 }} />)}
    </g>
  )
}

export function WebCorner({ x = 0, y = 0, s = 1, flip = false, color = '#fff', op = 0.5 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} fill="none" style={{ stroke: color, strokeWidth: 1.2, opacity: op }}>
      {[0, 18, 36, 54, 72, 90].map((a) => <path key={a} d={`M0 0 L${90 * Math.cos((a * Math.PI) / 180)} ${90 * Math.sin((a * Math.PI) / 180)}`} />)}
      {[24, 48, 72].map((r) => <path key={r} d={`M${r} 0 ` + [18, 36, 54, 72, 90].map((a) => `Q${(r * 0.9) * Math.cos(((a - 9) * Math.PI) / 180)} ${(r * 0.9) * Math.sin(((a - 9) * Math.PI) / 180)} ${r * Math.cos((a * Math.PI) / 180)} ${r * Math.sin((a * Math.PI) / 180)}`).join(' ')} />)}
    </g>
  )
}

// ---------------------------------------------------------------- scenes (viewBox 0 0 400 300)
const Svg = ({ children, label, cls = '' }) => (
  <svg viewBox="0 0 400 300" role="img" aria-label={label} className={'scene ' + cls}>{children}</svg>
)

export function RooftopScene({ id = 'rt' }) {
  return (
    <Svg label="A rooftop evening with two heroes under the stars" cls="landing-couple">
      <Sky id={id} stops={[[0, '#17206f'], [0.48, '#4d62c8'], [0.78, '#a06fd0'], [1, '#ef9bd2']]} stars={34} />

      {/* glowing city and rooftop */}
      <Skyline y={230} tone="#18246f" seed={8} />
      <g fill="#dfe7ff" opacity=".85">
        {[[-4,180,18,48],[24,198,28,30],[62,182,24,46],[104,205,30,23],[326,188,26,40],[358,174,34,54],[390,200,22,28]].map(([x,y,w,h],i) => (
          <g key={i}><rect x={x} y={y} width={w} height={h} fill="#263783" /><path d={`M${x+7} ${y+8} h6 M${x+w-13} ${y+8} h6 M${x+7} ${y+20} h6`} stroke="#fff6a7" strokeWidth="3" /></g>
        ))}
      </g>
      <Wall y={230} />
      <rect x="0" y="226" width="400" height="74" fill="#c7b7db" opacity=".95" />

      {/* web border detail */}
      <WebCorner x={0} y={0} s={1.15} op={0.28} />
      <WebCorner x={400} y={0} s={1.15} flip op={0.28} />

      {/* boy seated on the left */}
      <g className="bob" transform="translate(0 8)">
        <Hero x={108} y={116} s={1.22} mood="smile" />
      </g>

      {/* girl seated on the right, leaning in */}
      <g className="bob b2" transform="translate(0 18)">
        <Her x={280} y={124} s={1.05} rot={7} mood="smile" look="side" />
      </g>

      <Heart x={196} y={104} s={1.15} fill="#ff8fb8" cls="float" />
      <Star x={62} y={52} s={1.1} cls="twinkle" /><Star x={338} y={42} s={.9} cls="twinkle" />
      <Sparkle x={318} y={118} s={.85} cls="twinkle" />
    </Svg>
  )
}

export function SwingScene({ id = 'sw' }) {
  return (
    <Svg label="Swinging through a dreamy city on a glowing line">
      <Sky id={id} stops={[[0, '#10185a'], [0.55, '#5a63d6'], [1, '#f5b2d2']]} stars={26} />
      <Skyline y={250} tone="#16227a" seed={3} />
      <rect x="-10" y="40" width="48" height="300" fill="#0f1a62" className="ink" />
      <rect x="368" y="20" width="48" height="320" fill="#0f1a62" className="ink" />
      <path d="M36 52 Q200 -18 372 40" fill="none" style={{ stroke: '#fff', strokeWidth: 2.4, opacity: 0.9 }} />
      <g className="swing" style={{ transformOrigin: '200px 20px' }}>
        <path d="M168 30 L176 96 M232 30 L226 96" fill="none" style={{ stroke: '#fff', strokeWidth: 1.8 }} />
        <Her x={162} y={118} s={0.7} look="front" legs mood="wow" holdUp={false} rot={-6} />
        <Hero x={238} y={118} s={0.7} mood="love" rot={6} />
      </g>
      <Sparkle x={90} y={110} s={1.2} cls="twinkle" /><Sparkle x={330} y={150} s={1} cls="twinkle" />
      <Heart x={200} y={170} s={1} fill="#ff8fb8" cls="float" />
    </Svg>
  )
}

export function StarsScene({ id = 'st' }) {
  return (
    <Svg label="Sitting side by side under a starry sky">
      <Sky id={id} stops={[[0, '#070d2e'], [0.6, '#1d2c8f'], [1, '#6a5bc2']]} stars={46} moon />
      <path d="M-10 246 Q120 200 230 236 T410 222 V310 H-10Z" fill="#1c2a7e" className="ink" />
      <path d="M60 30 L110 56" fill="none" style={{ stroke: '#fff', strokeWidth: 2, opacity: 0.8 }} className="shoot" />
      <Her x={166} y={134} s={0.9} rot={-4} look="right" mood="wow" />
      <Hero x={238} y={138} s={0.9} rot={3} mood="smile" />
      <Star x={90} y={90} cls="twinkle" /><Star x={300} y={120} s={0.7} cls="twinkle" /><Sparkle x={40} y={140} cls="twinkle" />
    </Svg>
  )
}

export function QuietScene({ id = 'qt' }) {
  return (
    <Svg label="A quiet moment, her head resting on his shoulder">
      <Sky id={id} stops={[[0, '#ffe3ee'], [1, '#c9dcff']]} stars={0} />
      <WebCorner x={0} y={300} s={1.2} op={0.5} color="#8aa0e8" />
      <g transform="translate(0 40)">
        <Hero x={232} y={110} s={1.05} mood="smile" legs={false} />
        <Her x={166} y={128} s={1.0} rot={14} mood="sleep" body legs={false} />
      </g>
      <Bubble x={246} y={22} w={90} h={36} text="shhh... ♡" tail="left" />
      <Heart x={90} y={70} s={0.9} cls="float" fill="#ff8fb8" /><Heart x={320} y={150} s={0.7} cls="float f2" fill={C.rose} />
    </Svg>
  )
}

export function SunflowerScene({ id = 'sf' }) {
  return (
    <Svg label="He holds out a sunflower for her">
      <Sky id={id} stops={[[0, '#b9d4ff'], [0.7, '#ffd5e6'], [1, '#ffeaf0']]} stars={0} />
      <path d="M-10 250 Q150 226 410 250 V310 H-10Z" fill="#9ccf9f" className="ink" />
      <Hero x={126} y={110} s={1} mood="shy" armOut legs>
        <g transform="translate(-60 -8) rotate(-12)"><SunflowerDoodle s={0.95} stem /></g>
      </Hero>
      <Her x={272} y={116} s={1} flip mood="wow" look="right" />
      <Bubble x={150} y={14} w={104} h={38} text="for you!" tail="left" />
      <Heart x={226} y={110} s={1.2} fill="#ff8fb8" cls="float" /><Sparkle x={60} y={60} cls="twinkle" />
    </Svg>
  )
}

export function HeartsScene({ id = 'ht' }) {
  return (
    <Svg label="Sitting together with little hearts floating around">
      <Sky id={id} stops={[[0, '#cfe0ff'], [1, '#ffd9e8']]} stars={0} />
      <Wall y={232} />
      <Hero x={238} y={140} s={0.9} mood="love" />
      <Her x={160} y={140} s={0.92} rot={5} mood="smile" look="right" />
      {[[110,60,1.2],[210,40,1.6],[300,80,1],[70,130,0.8],[340,150,1.1],[250,110,0.8],[150,30,0.7]].map(([a, b, c], i) => (
        <Heart key={i} x={a} y={b} s={c} fill={i % 2 ? C.powder : '#ff8fb8'} cls={'float f' + (i % 3)} />
      ))}
    </Svg>
  )
}

export function FinalScene({ id = 'fs' }) {
  return (
    <Svg label="The two of them watching a pink and blue sunset" cls="wide">
      <Sky id={id} stops={[[0, '#202c8c'], [0.38, '#7c7fe6'], [0.7, '#f7a9cf'], [1, '#ffe4e9']]} stars={20} />
      <Skyline y={230} tone="#27369a" seed={5} />
      <Wall y={226} />
      <g className="bob"><Hero x={236} y={134} s={0.92} mood="love" /></g>
      <g className="bob b2"><Her x={160} y={132} s={0.95} rot={6} mood="smile" look="right" /></g>
      <SunflowerDoodle x={60} y={80} s={0.6} cls="" />
      <g className="float"><SunflowerDoodle x={340} y={60} s={0.55} rot={14} /></g>
      <g className="float f2"><SunflowerDoodle x={92} y={150} s={0.4} rot={-12} /></g>
      <Star x={300} y={30} cls="twinkle" /><Star x={30} y={30} s={0.8} cls="twinkle" /><Sparkle x={200} y={40} s={1.3} cls="twinkle" />
    </Svg>
  )
}

// close-up panels for the "things I love" section
export function AdorePanel({ n, id }) {
  const bg = (a, b) => <Sky id={id} stops={[[0, a], [1, b]]} stars={0} />
  const W = (props) => <svg viewBox="0 0 400 300" role="img" aria-hidden="true" className="scene">{props.children}</svg>
  // 1: sparkly eyes + tongue
  if (n === 1) return <W>{bg('#d6e6ff', '#ffe0ec')}<Her x={190} y={122} s={1.7} mood="cheeky" legs={false} body={false} look="front" /><Sparkle x={86} y={70} s={1.5} cls="twinkle" /><Sparkle x={316} y={80} s={1.2} cls="twinkle" /><Star x={330} y={170} s={1} cls="twinkle" /><g className="bob"><Hero x={346} y={240} s={0.55} mood="shy" legs={false} /></g></W>
  // 2: Old Monk turned cocktail
  if (n === 2) return <W>{bg('#e7dcff', '#ffd9e8')}
    <g className="ink" filter="url(#rough)">
      <path d="M130 70 H270 L214 168 V226 H186 V168Z" fill="#ffffff66" />
      <path d="M142 92 H258 L214 168 H186Z" fill="#ff8fb8" />
      <rect x="168" y="226" width="64" height="9" rx="4" fill="#fff" />
      <circle cx="262" cy="74" r="20" fill="#ffd26a" /><circle cx="262" cy="74" r="12" fill="#ffe9a8" />
      <path d="M244 66 L288 40" fill="none" style={{ strokeWidth: 3.5 }} />
    </g>
    <Heart x={214} y={124} s={1.1} fill={C.powder} />
    <g transform="translate(70 170)"><g className="ink" filter="url(#rough)"><rect x="-14" y="-6" width="28" height="64" rx="7" fill="#2b0f1a" /><rect x="-7" y="-26" width="14" height="24" rx="3" fill="#2b0f1a" /><rect x="-10" y="14" width="20" height="22" rx="3" fill={C.powder} /></g><Heart x={0} y={25} s={0.5} fill={C.magenta} /></g>
    <Sparkle x={320} y={160} s={1.3} cls="twinkle" /><Heart x={118} y={52} s={0.9} fill="#ff8fb8" cls="float" /></W>
  // 3: curls forming a heart
  if (n === 3) return <W>{bg('#e7dcff', '#ffd9e8')}
    <g className="ink" filter="url(#rough)" fill={C.hair}>
      {Array.from({ length: 22 }).map((_, k) => { const t = (k / 22) * Math.PI * 2; const x = 16 * Math.pow(Math.sin(t), 3); const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)); return <circle key={k} cx={200 + x * 7.2} cy={128 + y * 7} r="13" /> })}
    </g>
    <path d="M132 132 q-8 10 0 18 M268 132 q8 10 0 18" fill="none" style={{ stroke: '#3a2230', strokeWidth: 4 }} />
    <Her x={200} y={134} s={0.82} mood="smile" look="front" legs={false} body={false} />
    <Heart x={92} y={60} s={0.9} fill="#ff8fb8" cls="float" /><Heart x={320} y={210} s={0.8} fill={C.powder} cls="float f2" /><Sparkle x={316} y={60} s={1.2} cls="twinkle" /></W>
  // 4: baby, cuddles, little kisses on hair and forehead
  if (n === 4) return <W>{bg('#ffe9f1', '#cfe0ff')}
    <Hero x={206} y={188} s={0.95} mood="love" legs={false} />
    <Her x={226} y={84} s={0.95} rot={-8} mood="smile" look="front" legs={false} body={false} />
    <g className="ink"><path d="M196 118 q10 8 18 -2" fill="none" style={{ strokeWidth: 3, stroke: C.magenta }} /></g>
    <Heart x={150} y={64} s={1.2} fill="#ff8fb8" cls="float" /><Heart x={118} y={96} s={0.8} fill={C.powder} cls="float f2" /><Heart x={304} y={70} s={0.9} fill="#ff8fb8" cls="float f1" />
    <Bubble x={246} y={206} w={120} h={40} text="my baby ♡" tail="left" /></W>
  // 5: the extra "I"
  if (n === 5) return <W>{bg('#d3e3ff', '#ffe1ec')}
    <Her x={104} y={150} s={0.95} mood="smile" look="right" legs={false} /><Hero x={302} y={154} s={0.95} mood="shy" legs={false} />
    <g className="ink" filter="url(#rough)"><path d="M118 14 h164 q12 0 12 12 v44 q0 12 -12 12 h-96 l-22 20 l4 -20 h-46 q-12 0 -12 -12 v-44 q0 -12 12 -12Z" fill="#fff" /></g>
    <text x="200" y="62" textAnchor="middle" style={{ fontFamily: 'Bangers, cursive', fontSize: 34, letterSpacing: 2, stroke: 'none', fill: C.magenta }}><tspan fill={C.magenta}>I</tspan> love you</text>
    <Heart x={344} y={50} s={1} fill="#ff8fb8" cls="float" /></W>
  // 6: already looking at me
  return <W>{bg('#16206b', '#3e55c7')}<Star x={60} y={40} cls="twinkle" /><Star x={344} y={60} s={0.7} cls="twinkle" /><Sparkle x={300} y={30} cls="twinkle" />
    <g className="ink" filter="url(#rough)"><rect x="-10" y="212" width="420" height="100" fill="#cdb8f5" /><rect x="-10" y="196" width="420" height="24" rx="10" fill="#fff" /></g>
    <Hero x={110} y={150} s={0.95} mood="shy" legs={false} />
    <Her x={274} y={160} s={0.95} flip rot={-6} mood="smile" look="side" legs={false} />
    <Heart x={196} y={110} s={1.2} fill="#ff8fb8" cls="float" /></W>
}

// ---------------------------------------------------------------- favourite things
export function Sunflower({ size = 120, wiggle = false, note = false }) {
  return (
    <svg viewBox="-50 -50 100 150" width={size} height={size * 1.5} className={'sunflower ' + (wiggle ? 'wiggle' : '')} aria-hidden="true">
      <SunflowerDoodle x={0} y={0} s={1} stem />
      {note && <g className="ink"><circle cx="30" cy="-34" r="11" fill={C.powder} /><text x="30" y="-29" textAnchor="middle" style={{ fontSize: 14, fill: C.magenta, stroke: 'none' }}>♪</text></g>}
    </svg>
  )
}

export function Cassette({ size = 90 }) {
  return (
    <svg viewBox="0 0 120 80" width={size} aria-hidden="true" className="ink">
      <g filter="url(#rough)">
        <rect x="4" y="6" width="112" height="68" rx="8" fill={C.powder} />
        <rect x="14" y="14" width="92" height="30" rx="4" fill="#fff" />
        <path d="M18 24 h40 M18 32 h28" fill="none" style={{ stroke: C.magenta, strokeWidth: 1.6 }} />
        <circle cx="42" cy="58" r="9" fill={C.baby} /><circle cx="78" cy="58" r="9" fill={C.baby} />
        <circle cx="42" cy="58" r="3" fill="#fff" /><circle cx="78" cy="58" r="3" fill="#fff" />
        <path d="M30 74 l6 -8 h48 l6 8Z" fill={C.rose} />
        <Heart x={86} y={28} s={0.7} fill="#ff8fb8" />
      </g>
    </svg>
  )
}

export function KitBar({ broken }) {
  const fingers = [0, 1, 2, 3]
  return (
    <svg viewBox="0 0 260 150" width="100%" aria-hidden="true" className="ink kit">
      <defs>
        <linearGradient id="kit-wrapper" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ef2a2e" /><stop offset=".55" stopColor="#ca171c" /><stop offset="1" stopColor="#a90d13" />
        </linearGradient>
        <linearGradient id="kit-choc" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#9e5a32" /><stop offset=".35" stopColor="#75401f" /><stop offset="1" stopColor="#4b2717" />
        </linearGradient>
        <linearGradient id="kit-wafer" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d39a52" /><stop offset="1" stopColor="#a66a31" />
        </linearGradient>
      </defs>
      <g filter="url(#rough)">
        {!broken && (
          <g>
            <path d="M18 30 Q130 20 242 30 L250 120 Q130 132 10 120Z" fill="url(#kit-wrapper)" stroke="#8e0d12" strokeWidth="3" />
            <path d="M20 38 Q130 29 240 38" fill="none" stroke="#ff7778" strokeWidth="3" opacity=".8" />
            <path d="M14 30 L18 30 L10 120 L3 118Z" fill="#b90f15" />
            <path d="M242 30 L250 31 L257 119 L250 120Z" fill="#b90f15" />
            <ellipse cx="130" cy="78" rx="75" ry="31" fill="#fff" stroke="#8e0d12" strokeWidth="2" />
            <ellipse cx="130" cy="78" rx="66" ry="25" fill="none" stroke="#ef2a2e" strokeWidth="3" />
            <text x="130" y="66" textAnchor="middle" fill="#ef2a2e" stroke="none" style={{ fontFamily: 'Arial, sans-serif', fontSize: 10, fontWeight: 700 }}>Nestlé</text>
            <text x="130" y="98" textAnchor="middle" fill="#ef2a2e" stroke="none" style={{ fontFamily: 'Arial Rounded MT Bold, Arial, sans-serif', fontSize: 34, fontWeight: 900, letterSpacing: -2 }}>KitKat</text>
          </g>
        )}
        {broken && fingers.map((i) => (
          <g key={i} className="finger" style={{ transform: `translate(${(i - 1.5) * 14}px, ${(i % 2 ? 7 : -4)}px) rotate(${(i - 1.5) * 8}deg)`, transformOrigin: `${48 + i * 52}px 80px`, transition: 'transform .7s cubic-bezier(.3,1.6,.5,1)' }}>
            <rect x={24 + i * 52} y="40" width="46" height="76" rx="8" fill="url(#kit-choc)" stroke="#3d2115" strokeWidth="2" />
            <rect x={29 + i * 52} y="47" width="36" height="62" rx="4" fill="url(#kit-wafer)" />
            {[56,68,80,92,104].map((y) => (
              <g key={y}>
                <path d={`M${29 + i * 52} ${y} Q${47 + i * 52} ${y - 5} ${65 + i * 52} ${y}`} fill="none" stroke="#7b4827" strokeWidth="2" opacity=".8" />
                <path d={`M${29 + i * 52} ${y + 3} Q${47 + i * 52} ${y - 2} ${65 + i * 52} ${y + 3}`} fill="none" stroke="#e2b46d" strokeWidth="1.2" opacity=".55" />
              </g>
            ))}
            <rect x={24 + i * 52} y="34" width="46" height="16" rx="7" fill="#562f1d" stroke="#351e14" strokeWidth="2" />
            <rect x={24 + i * 52} y="110" width="46" height="12" rx="5" fill="#562f1d" stroke="#351e14" strokeWidth="2" />
          </g>
        ))}
      </g>
    </svg>
  )
}

export function RamenBowl({ lifted }) {
  return (
    <svg viewBox="0 0 260 220" width="100%" aria-hidden="true" className="ink">
      <g filter="url(#rough)">
        <g className="steam" fill="none" style={{ stroke: '#fff', strokeWidth: 3, opacity: 0.8 }}>
          <path d="M92 52 q-10 -14 0 -26 q10 -12 0 -24" /><path d="M130 48 q-10 -14 0 -26 q10 -12 0 -24" /><path d="M168 52 q-10 -14 0 -26 q10 -12 0 -24" />
        </g>
        <ellipse cx="130" cy="96" rx="92" ry="26" fill="#ffe7a8" />
        {[[-60,0],[-30,6],[0,0],[34,6],[62,0]].map(([dx, dy], i) => <path key={i} d={`M${130 + dx - 22} ${92 + dy} q11 -10 22 0 t22 0`} fill="none" style={{ stroke: '#f5c15a', strokeWidth: 4 }} />)}
        <ellipse cx="96" cy="94" rx="20" ry="12" fill="#fff" /><ellipse cx="96" cy="94" rx="8" ry="6" fill="#ffb02e" className="ns" />
        <circle cx="168" cy="92" r="13" fill="#fff" /><path d="M160 92 q8 -9 16 0 q-8 9 -16 0" fill="none" style={{ stroke: C.rose, strokeWidth: 2.5 }} />
        <path d="M122 80 q14 -4 20 6 l-6 8 q-14 2 -16 -8Z" fill="#6aa86b" />
        <path d="M36 98 Q40 190 130 196 Q220 190 224 98 Q130 128 36 98Z" fill={C.royal} />
        <path d="M52 130 Q130 152 208 130" fill="none" style={{ stroke: C.powder, strokeWidth: 4 }} />
        {[78,112,148,182].map((x,i) => <Heart key={i} x={x} y={156+(i%2)*8} s={0.6} fill={C.powder} />)}
        <g style={{ transform: lifted ? 'translate(18px,-46px) rotate(10deg)' : 'none', transition: 'transform .6s cubic-bezier(.3,1.6,.5,1)', transformOrigin: '190px 70px' }}>
          <path d="M204 18 L150 100" fill="none" style={{ stroke: '#e9b27a', strokeWidth: 6 }} />
          <path d="M216 24 L166 104" fill="none" style={{ stroke: '#e9b27a', strokeWidth: 6 }} />
        </g>
      </g>
    </svg>
  )
}

export function MonkSticker() {
  return (
    <svg viewBox="0 0 200 200" width="100%" aria-hidden="true" className="sticker-svg">
      <g filter="url(#rough)">
        <path d="M100 5 Q178 10 190 58 Q198 116 184 166 Q168 196 100 197 Q32 196 16 166 Q2 116 10 58 Q22 10 100 5Z" fill="#fff" style={{ stroke: '#fff', strokeWidth: 10, strokeLinejoin: 'round' }} />
        <g className="ink">
          <rect x="79" y="31" width="42" height="26" rx="5" fill="#171d3d" />
          <rect x="84" y="25" width="32" height="10" rx="4" fill="#252b55" />
          <text x="100" y="47" textAnchor="middle" style={{ fontFamily: 'Caveat, cursive', fontSize: 8, fill: '#fff', stroke: 'none' }}>Limited Edition</text>
          <path d="M86 55 Q100 49 114 55 L124 67 Q128 83 124 96 Q150 112 152 145 L152 178 Q130 190 100 190 Q70 190 48 178 L48 145 Q50 112 76 96 Q72 83 76 67Z" fill="#8f3f20" />
          <path d="M78 76 Q100 66 122 76 L118 104 Q100 112 82 104Z" fill="#d3a46b" />
          <path d="M82 82 Q100 74 118 82 L114 98 Q100 104 86 98Z" fill="#9a511f" />
          <path d="M56 132 Q100 118 144 132 L144 172 Q100 184 56 172Z" fill="#b98a5a" opacity=".45" />
          <ellipse cx="100" cy="137" rx="45" ry="39" fill="none" stroke="#171d3d" strokeWidth="7" />
          <ellipse cx="100" cy="137" rx="38" ry="32" fill="none" stroke="#d94a50" strokeWidth="3" strokeDasharray="5 4" />
          <circle cx="100" cy="119" r="18" fill="#f3c98a" />
          <path d="M82 123 Q100 105 118 123 Q120 143 100 154 Q80 143 82 123Z" fill="#f4d7a5" />
          <path d="M84 119 Q100 108 116 119 Q110 132 100 136 Q90 132 84 119Z" fill="#d6ad70" />
          <circle cx="92" cy="122" r="2.5" fill="#171d3d" /><circle cx="108" cy="122" r="2.5" fill="#171d3d" />
          <path d="M94 130 Q100 135 106 130" fill="none" stroke="#171d3d" strokeWidth="2" />
          <text x="100" y="149" textAnchor="middle" style={{ fontFamily: 'Georgia, serif', fontSize: 17, fontWeight: 700, fill: '#171d3d', stroke: 'none' }}>Old Monk</text>
          <text x="100" y="164" textAnchor="middle" style={{ fontFamily: 'Georgia, serif', fontSize: 9, fill: '#d94a50', stroke: 'none' }}>THE LEGENDARY MONK</text>
        </g>
        <path d="M30 48 Q50 28 74 26" fill="none" style={{ stroke: '#fff', strokeWidth: 4, opacity: .5, strokeLinecap: 'round' }} />
        <text x="100" y="205" textAnchor="middle" style={{ fontFamily: 'Bangers, cursive', fontSize: 12, fill: '#171d3d', letterSpacing: 1.2, stroke: 'none' }}>MY PERSONAL WINGMAN</text>
      </g>
    </svg>
  )
}

export function PhotoPlaceholder({ n = 1 }) {
  return (
    <svg viewBox="0 0 200 200" width="100%" height="100%" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <rect width="200" height="200" fill={n % 2 ? '#dbe8ff' : '#ffe1ec'} />
      <g className="ink" transform="translate(100 96)"><rect x="-38" y="-24" width="76" height="52" rx="8" fill="#fff" /><circle r="17" fill={C.baby} /><circle r="9" fill="#fff" /><Heart x={26} y={-14} s={0.5} fill="#ff8fb8" /></g>
      <text x="100" y="172" textAnchor="middle" style={{ fontFamily: 'Caveat, cursive', fontSize: 20, fill: C.magenta }}>your photo goes here</text>
    </svg>
  )
}
