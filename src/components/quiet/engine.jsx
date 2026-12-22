// "Quiet Shapes" art system (Jared, 2026-12-22). Each bird is drawn ONCE, as a short list of flat
// shapes on a 240×260 canvas, and rendered two ways:
//   <QuietBird>  – in play: bold ground + choice-colour disc (scene=false: bird only)
//   <FieldPlate> – unlocked in the Aviary: same shapes, ink line + soft wash on ivory paper
//
// Layer: [path, colour, opts]. opts: c = clip to body · s = stroke width (line, not fill)
//   o = opacity · k = ink outline · q = colour version only · r = cream plate only
//   w = world (perch, trunk, ground, water): hidden in the binoculars, where the lens has its own scene
import { useId } from 'react'

const INK = '#2c2a28'

function Eye({ x, y, r = 4, iris, ring, matte }) {
  return (
    <g>
      {ring && <circle cx={x} cy={y} r={r + 1} fill={ring}/>}
      {iris && <circle cx={x} cy={y} r={r} fill={iris}/>}
      <circle cx={x} cy={y} r={iris ? r * 0.58 : r} fill="#08090d"/>
      {!matte && <circle cx={x - r * 0.3} cy={y - r * 0.34} r={r * 0.27} fill="#fff"/>}
    </g>
  )
}

function Layers({ list = [], clip, plate, scene = true }) {
  return list.map(([d, f, o = {}], i) => {
    if (o.w && !scene) return null
    if ((o.q && plate) || (o.r && !plate)) return null
    const common = { d, opacity: o.o, clipPath: o.c ? `url(#${clip})` : undefined }
    return (
      <g key={i}>
        {o.s
          ? <path {...common} fill="none" stroke={f} strokeWidth={o.s} strokeDasharray={o.dash} strokeLinecap="round" strokeLinejoin="round"/>
          : <path {...common} fill={f}/>}
        {o.k && <path d={d} fill="none" stroke={INK} strokeWidth="0.9" strokeLinejoin="round"/>}
      </g>
    )
  })
}

function Bird({ art, plate, uid, scene = true }) {
  const clip = `c${uid}`, wash = `w${uid}`
  return (
    <g transform={art.flip ? 'translate(240,0) scale(-1,1)' : undefined}>
      <defs>
        <clipPath id={clip}><path d={art.body[0]}/></clipPath>
        <linearGradient id={wash} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.2"/><stop offset="0.5" stopColor="#fff" stopOpacity="0"/><stop offset="1" stopColor="#000" stopOpacity="0.16"/>
        </linearGradient>
      </defs>
      <Layers list={art.behind} clip={clip} plate={plate} scene={scene}/>
      <path d={art.body[0]} fill={art.body[1]}/>
      <Layers list={art.marks} clip={clip} plate={plate} scene={scene}/>
      <path d={art.body[0]} fill={`url(#${wash})`} stroke={INK} strokeWidth="1.1" strokeLinejoin="round"/>
      <Layers list={art.front} clip={clip} plate={plate} scene={scene}/>
      {(art.eyes || []).map((e, i) => <Eye key={i} {...e}/>)}
    </g>
  )
}

// art.flip: draw facing left, show facing right
const useUid = () => useId().replace(/[^a-zA-Z0-9]/g, '')

export function QuietBird({ art, name, size = 120, style, scene = true }) {
  const uid = useUid()
  return (
    <svg viewBox="0 0 240 260" width={size} height={size} style={style} aria-label={name}>
      {scene && <><rect width="240" height="260" rx="20" fill={art.ground}/><circle cx="120" cy="126" r="98" fill={art.disc}/></>}
      {scene && <Layers list={art.scene}/>}
      <Bird art={art} uid={uid} scene={scene}/>
    </svg>
  )
}

export function FieldPlate({ art, name, latin, width = 240, style }) {
  const uid = useUid()
  return (
    <svg viewBox="0 0 240 260" width={width} style={style} aria-label={`${name} field plate`}>
      <rect width="240" height="260" rx="4" fill="#f4ecd9"/>
      <rect x="7" y="7" width="226" height="246" fill="none" stroke="#b9a98a" strokeWidth="0.8"/>
      <g transform="translate(18,6) scale(0.84)"><Bird art={art} plate uid={uid}/></g>
      <text x="120" y="236" textAnchor="middle" fontFamily="Georgia, serif" fontSize="11.5" fill="#3a342c">{name}</text>
      <text x="120" y="247" textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize="8.5" fill="#7a6d58">{latin}</text>
    </svg>
  )
}
