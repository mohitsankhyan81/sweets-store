import { useId, useState } from 'react'

const useUid = () => useId().replace(/:/g, '')
const RG = ({ id, c1, c2, cx = 0.35, cy = 0.3 }) => (
  <radialGradient id={id} cx={cx} cy={cy} r=".85">
    <stop offset="0" stopColor={c1} />
    <stop offset="1" stopColor={c2} />
  </radialGradient>
)

const spiral = (() => {
  let d = ''
  for (let t = 0; t <= 8 * Math.PI; t += 0.2) {
    const r = 2 + t * 1.27
    d += `${d ? 'L' : 'M'}${(50 + r * Math.cos(t)).toFixed(1)} ${(42 + r * Math.sin(t)).toFixed(1)}`
  }
  return d
})()

export function Lollipop({ c1 = '#ff4f86', c2 = '#fff3f7' }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <rect x="47" y="70" width="6" height="30" rx="3" fill="#f6e7d2" />
      <circle cx="50" cy="42" r="37" fill={c1} />
      <path d={spiral} fill="none" stroke={c2} strokeWidth="6" strokeLinecap="round" />
      <ellipse cx="36" cy="24" rx="12" ry="6" fill="#fff" opacity=".45" transform="rotate(-35 36 24)" />
    </svg>
  )
}

export function Gummy({ c = '#ff7a2f', c2 = '#ffc07a' }) {
  const id = useUid()
  const f = `url(#${id})`
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <defs><RG id={id} c1={c2} c2={c} /></defs>
      <circle cx="35" cy="16" r="7" fill={f} /><circle cx="65" cy="16" r="7" fill={f} />
      <ellipse cx="26" cy="58" rx="7" ry="12" fill={f} transform="rotate(25 26 58)" />
      <ellipse cx="74" cy="58" rx="7" ry="12" fill={f} transform="rotate(-25 74 58)" />
      <ellipse cx="50" cy="62" rx="23" ry="27" fill={f} />
      <ellipse cx="38" cy="87" rx="10" ry="10" fill={f} /><ellipse cx="62" cy="87" rx="10" ry="10" fill={f} />
      <circle cx="50" cy="30" r="18" fill={f} />
      <circle cx="44" cy="28" r="2.4" fill="#3a1d14" /><circle cx="56" cy="28" r="2.4" fill="#3a1d14" />
      <ellipse cx="50" cy="36" rx="6" ry="4" fill="#fff" opacity=".45" />
      <ellipse cx="41" cy="20" rx="7" ry="3.5" fill="#fff" opacity=".55" transform="rotate(-30 41 20)" />
      <ellipse cx="38" cy="54" rx="6" ry="10" fill="#fff" opacity=".3" />
    </svg>
  )
}

export function ChocoBar() {
  const sq = []
  for (let r = 0; r < 4; r++) for (let c = 0; c < 2; c++) sq.push([29 + c * 22, 13 + r * 15.5])
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <rect x="24" y="8" width="52" height="84" rx="7" fill="#3a1a12" />
      {sq.map(([x, y]) => (
        <g key={x + '-' + y}>
          <rect x={x} y={y} width="19" height="13" rx="2.5" fill="#6b3524" />
          <rect x={x + 2} y={y + 1.5} width="10" height="2.5" rx="1.2" fill="#fff" opacity=".18" />
        </g>
      ))}
      <path d="M22 60 L30 55 L38 60 L46 55 L54 60 L62 55 L70 60 L78 55 L78 90 Q78 94 74 94 L26 94 Q22 94 22 90Z" fill="#d4235f" />
      <rect x="22" y="72" width="56" height="8" fill="#f2c35b" />
    </svg>
  )
}

export function Macaron({ c = '#ff9fbb', cream = '#fff3df' }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <path d="M15 52 Q15 20 50 20 Q85 20 85 52Z" fill={c} />
      <rect x="12" y="49" width="76" height="6" rx="3" fill={c} opacity=".75" />
      <rect x="14" y="55" width="72" height="12" rx="6" fill={cream} />
      <path d="M15 67 H85 Q85 88 50 88 Q15 88 15 67Z" fill={c} />
      <ellipse cx="36" cy="32" rx="12" ry="5" fill="#fff" opacity=".45" transform="rotate(-20 36 32)" />
    </svg>
  )
}

export function Wrapped({ c = '#e5307f', c2 = '#ff9ec0' }) {
  const id = useUid()
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <defs><RG id={id} c1={c2} c2={c} /></defs>
      <path d="M30 50 L5 31 L10 50 L5 69Z" fill={c} /><path d="M70 50 L95 31 L90 50 L95 69Z" fill={c} />
      <ellipse cx="50" cy="50" rx="27" ry="20" fill={`url(#${id})`} />
      <path d="M38 32 Q45 50 38 68 M62 32 Q55 50 62 68" stroke="#fff" strokeOpacity=".55" strokeWidth="4" fill="none" strokeLinecap="round" />
      <ellipse cx="42" cy="40" rx="9" ry="4" fill="#fff" opacity=".5" transform="rotate(-20 42 40)" />
    </svg>
  )
}

export function Cherry() {
  const id = useUid()
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <defs><RG id={id} c1="#ff6b7a" c2="#a8102f" /></defs>
      <path d="M32 68 Q36 30 62 12 M70 72 Q68 34 62 12" stroke="#5b8a3a" strokeWidth="3.5" fill="none" strokeLinecap="round" />
      <path d="M62 12 Q80 2 92 14 Q76 24 62 12Z" fill="#6fa843" />
      <circle cx="32" cy="72" r="19" fill={`url(#${id})`} /><circle cx="70" cy="76" r="19" fill={`url(#${id})`} />
      <ellipse cx="25" cy="65" rx="5" ry="3" fill="#fff" opacity=".6" /><ellipse cx="63" cy="69" rx="5" ry="3" fill="#fff" opacity=".6" />
    </svg>
  )
}

export function Sprinkle({ c = '#f6a935' }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <rect x="42" y="12" width="16" height="76" rx="8" fill={c} />
      <rect x="46" y="20" width="4" height="30" rx="2" fill="#fff" opacity=".5" />
    </svg>
  )
}

export function Cone({ scoop = '#ff9fbb', rim = '#ff6f9c' }) {
  const id = useUid()
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <defs><RG id={id} c1="#fff" c2={scoop} cx={0.3} cy={0.25} /></defs>
      <path d="M28 54 L50 99 L72 54Z" fill="#e8b36a" />
      <path d="M34 60 L58 90 M44 56 L64 80 M66 60 L42 90 M56 56 L36 80" stroke="#b9792f" strokeWidth="2.5" opacity=".6" />
      <circle cx="50" cy="36" r="27" fill={`url(#${id})`} />
      <path d="M23 40 Q23 58 33 52 Q40 66 48 54 Q56 64 62 52 Q75 58 77 40 Q50 52 23 40Z" fill={rim} />
      <rect x="40" y="16" width="4" height="10" rx="2" fill="#fff" opacity=".8" transform="rotate(30 42 21)" />
      <rect x="58" y="22" width="4" height="10" rx="2" fill="#f6a935" transform="rotate(-40 60 27)" />
    </svg>
  )
}

export function Cookie() {
  const id = useUid()
  const chips = [[36, 36], [60, 32], [68, 56], [44, 62], [30, 58], [54, 48]]
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <defs><RG id={id} c1="#f0c27f" c2="#b9803a" /></defs>
      <circle cx="50" cy="50" r="42" fill={`url(#${id})`} />
      {chips.map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx="6.5" ry="5" fill="#3a1d14" transform={`rotate(${i * 40} ${x} ${y})`} />)}
      <ellipse cx="34" cy="24" rx="14" ry="5" fill="#fff" opacity=".3" transform="rotate(-30 34 24)" />
    </svg>
  )
}

/** Shows a real photo if /public/img/<file> exists, otherwise the vector art. */
export function Media({ src, className = '', children }) {
  const [bad, setBad] = useState(!src)
  if (bad) return children
  return <img className={className} src={src} alt="" loading="lazy" decoding="async" onError={() => setBad(true)} />
}
