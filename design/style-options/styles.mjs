import { writeFileSync } from 'fs'
// ---------- shared silhouettes (240x260) ----------
const W = { // Black-throated Blue Warbler
  body:'M 58 87 C 61 70 80 59 98 64 C 113 68 122 80 133 92 C 152 109 168 126 182 146 L 216 192 L 203 199 C 189 183 177 173 165 167 C 146 180 113 181 91 163 C 71 147 62 123 60 104 C 58 98 57 93 58 87 Z',
  bill:'M 60 85.5 C 53 87.5 46 90.5 40 94 C 47 95.5 54 96.5 61 96.5 Z',
  belly:'M 50 122 C 78 124 100 134 122 150 C 142 161 160 162 184 178 L 160 230 L 40 210 Z',
  black:'M 48 88 C 60 78 78 76 90 84 C 101 92 102 106 99 117 C 112 131 132 145 154 156 C 136 160 116 152 101 142 C 84 132 68 127 48 128 Z',
  wing:'M 106 106 C 128 104 156 130 196 178 C 170 172 134 160 116 140 C 106 129 102 116 106 106 Z',
  hanky:'M 133 143 C 138 138 147 141 153 149 C 147 153 138 151 133 143 Z' }
const H = { // Ruby-throated Hummingbird
  body:'M 80 93 C 82 79 96 72 109 79 C 121 86 126 99 134 113 C 144 131 150 149 152 166 L 171 207 L 156 197 L 149 211 L 139 175 C 121 164 104 146 96 127 C 87 116 79 106 80 93 Z',
  bill:'M 82 89 L 17 80 L 81.5 94.5 Z',
  gorget:'M 74 95 C 88 96 104 99 114 107 C 111 120 103 127 95 131 C 86 118 79 108 74 95 Z',
  belly:'M 92 128 C 103 125 112 117 116 110 C 127 130 139 150 143 172 L 139 190 L 90 180 Z',
  near:'M 119 107 C 131 78 158 44 208 24 C 200 64 174 104 135 126 C 126 123 120 116 119 107 Z',
  far:'M 112 96 C 106 68 110 38 130 8 C 143 42 138 76 124 102 Z' }
const E = { // Bald Eagle
  body:'M 84 50 C 88 36 106 30 120 38 C 132 46 133 62 140 78 C 158 94 172 126 172 160 C 172 186 168 206 161 224 C 150 218 140 212 132 206 C 120 214 106 210 100 196 C 78 170 66 134 75 104 C 79 92 84 84 85 72 Z',
  head:'M 60 20 L 160 20 L 150 88 C 138 98 128 90 118 98 C 106 90 92 100 70 92 Z',
  bill:'M 85 47 C 72 43 57 48 51 60 C 48 67 49 74 52 80 C 55 73 60 70 67 69.5 L 87 68 Z',
  jaw:'M 66 70.5 L 87 69 C 86 74 82 77 76 76.5 C 71 76 68 74 66 70.5 Z',
  wing:'M 122 98 C 150 104 168 138 168 170 C 168 192 166 208 161 224 C 138 206 118 168 113 134 C 111 118 114 104 122 98 Z',
  tail:'M 134 198 L 164 206 L 170 246 C 160 251 149 251 141 246 Z',
  brow:'M 85 49 C 92 46 100 47 107 52 C 100 52 92 53 86 55 Z' }
const legs=(x1,x2,y0,y1,c,w=2.2)=>`<path d="M ${x1} ${y0} L ${x1-3} ${y1} M ${x2} ${y0} L ${x2-2} ${y1}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`
const clip=(id,d)=>`<clipPath id="${id}"><path d="${d}"/></clipPath>`
const eye=(x,y,r,iris,c='#15161a')=>`${iris?`<circle cx="${x}" cy="${y}" r="${r}" fill="${iris}"/>`:''}<circle cx="${x}" cy="${y}" r="${iris?r*.55:r}" fill="${c}"/><circle cx="${x-r*.3}" cy="${y-r*.35}" r="${r*.26}" fill="#fff"/>`

// ---------- A: Quiet Shapes ----------
const Acard=(inner,disc)=>`<rect width="240" height="260" rx="18" fill="#16303a"/><circle cx="120" cy="126" r="98" fill="${disc}"/>${inner}`
const A={
 warbler:Acard(`<defs>${clip('aw',W.body)}</defs><path d="M 34 206 C 90 198 150 204 206 194" stroke="#4a3b30" stroke-width="5" fill="none" stroke-linecap="round"/>
 ${legs(112,130,172,202,'#3a2f2a')}<path d="${W.bill}" fill="#22252c"/>
 <g clip-path="url(#aw)"><path d="${W.body}" fill="#2f5597"/><path d="${W.belly}" fill="#fbf8f0"/><path d="${W.black}" fill="#17181d"/></g>
 <path d="${W.wing}" fill="#223f75"/><path d="${W.hanky}" fill="#fbf8f0"/><circle cx="81" cy="87" r="4.9" fill="#5d79ab"/>${eye(81,87,4,'','#05060a')}`,'#dfe6dc'),
 hummer:Acard(`<defs>${clip('ah',H.body)}</defs><path d="${H.far}" fill="#5f8f86" opacity=".45"/><path d="${H.bill}" fill="#1d2126"/>
 <g clip-path="url(#ah)"><path d="${H.body}" fill="#2c7a55"/><path d="${H.belly}" fill="#f4f1e6"/><path d="${H.gorget}" fill="#c2203a"/></g>
 <path d="${H.near}" fill="#3f7f78" opacity=".78"/>${eye(94,88,4)}`,'#e6e2cf'),
 eagle:Acard(`<defs>${clip('ae',E.body)}</defs><path d="${E.tail}" fill="#fbf8f0"/><path d="M 40 220 C 90 212 150 222 206 212" stroke="#6b5646" stroke-width="7" fill="none" stroke-linecap="round"/>
 <g clip-path="url(#ae)"><path d="${E.body}" fill="#4b3527"/><path d="${E.head}" fill="#fbf8f0"/></g><path d="${E.wing}" fill="#38271d"/>
 <path d="M 104 205 V 212 M 97 217 Q 104 209 111 217 M 104 212 V 218 M 121 207 V 213 M 114 218 Q 121 210 128 218 M 121 213 V 219" stroke="#e5a92c" stroke-width="4" fill="none" stroke-linecap="round"/>
 <g transform="translate(86,58) scale(.8) translate(-86,-58)"><path d="${E.jaw}" fill="#cf9220"/><path d="${E.bill}" fill="#efb435"/></g>${eye(94,55.5,3.6,'#f0d46a')}<path d="${E.brow}" fill="#cfc9ba"/>`,'#a9c3cc')}

// ---------- B: Field Plate ----------
const ink='#2c2a28'
const Bcard=(inner,name,lat)=>`<rect width="240" height="260" rx="4" fill="#f4ecd9"/><rect x="7" y="7" width="226" height="246" fill="none" stroke="#b9a98a" stroke-width=".8"/>${inner}
 <text x="120" y="237" text-anchor="middle" font-family="Georgia,serif" font-size="11.5" fill="#3a342c">${name}</text><text x="120" y="248" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-size="8.5" fill="#7a6d58">${lat}</text>`
const line=(d,w=1)=>`<path d="${d}" fill="none" stroke="${ink}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`
const up=(s,k=.86,dx=16,dy=2)=>`<g transform="translate(${dx},${dy}) scale(${k})">${s}</g>`
const B={
 warbler:Bcard(up(`<defs>${clip('bw',W.body)}<linearGradient id="bwb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5377ad"/><stop offset="1" stop-color="#2d4d84"/></linearGradient></defs>
 ${line('M 34 208 C 90 198 150 206 212 192',2.2)}${line('M 188 197 C 198 186 208 182 220 182 C 214 192 204 198 188 197',.9)}<path d="M 188 197 C 198 186 208 182 220 182 C 214 192 204 198 188 197" fill="#8a9a5e" opacity=".7"/>
 ${legs(112,130,172,203,ink,1.6)}<path d="${W.bill}" fill="#4a4a50"/>
 <g clip-path="url(#bw)"><path d="${W.body}" fill="url(#bwb)"/><path d="${W.belly}" fill="#fffdf6"/><path d="M 80 168 C 110 178 140 176 168 164 L 170 190 L 80 190 Z" fill="#c9c3b4" opacity=".5"/><path d="${W.black}" fill="#26262b"/></g>
 <path d="${W.wing}" fill="#34507f"/><path d="${W.hanky}" fill="#fffdf6"/>
 ${line('M 150 152 L 188 174 M 146 158 L 176 172 M 158 148 L 192 176',.7)}${line(W.body,1.1)}${line(W.wing,.8)}${line(W.bill,.7)}<circle cx="81" cy="87" r="4.7" fill="#7d92b8"/>${eye(81,87,3.8,'','#060608')}`),'Black-throated Blue Warbler','Setophaga caerulescens'),
 hummer:Bcard(up(`<defs>${clip('bh',H.body)}<linearGradient id="bhb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5c9a6c"/><stop offset="1" stop-color="#2f6b4c"/></linearGradient></defs>
 <path d="${H.far}" fill="#b7b3a4" opacity=".5"/>${line(H.far,.6)}<path d="${H.bill}" fill="${ink}"/>
 <g clip-path="url(#bh)"><path d="${H.body}" fill="url(#bhb)"/><path d="${H.belly}" fill="#fffdf6"/><path d="${H.gorget}" fill="#b3243a"/></g>
 <path d="${H.near}" fill="#a9a797" opacity=".62"/>${line('M 126 116 C 150 92 176 60 204 28 M 129 120 C 156 98 180 74 200 46 M 132 123 C 158 106 178 88 190 70',.6)}${line(H.near,.8)}${line(H.body,1.1)}${eye(94,88,4)}
 <path d="M 6 60 C 2 72 4 88 14 92 C 22 84 22 68 16 58 Z" fill="#d06a4a" opacity=".85"/>${line('M 6 60 C 2 72 4 88 14 92 C 22 84 22 68 16 58 Z M 11 59 C 10 40 4 26 -4 18',.8)}`,.86,22,6),'Ruby-throated Hummingbird','Archilochus colubris'),
 eagle:Bcard(up(`<defs>${clip('be',E.body)}<linearGradient id="beb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7c5d44"/><stop offset="1" stop-color="#46301f"/></linearGradient></defs>
 <path d="${E.tail}" fill="#fffdf6"/>${line(E.tail,.9)}${line('M 146 206 L 150 247 M 154 208 L 160 248',.6)}
 <path d="M 40 217 C 90 209 150 219 206 208 L 206 216 C 150 227 90 218 40 225 Z" fill="#a8947a"/>${line('M 40 217 C 90 209 150 219 206 208 M 206 216 C 150 227 90 218 40 225',.9)}
 <g clip-path="url(#be)"><path d="${E.body}" fill="url(#beb)"/><path d="${E.head}" fill="#fffdf6"/><path d="M 116 40 C 126 58 128 74 136 90 L 150 90 L 140 40 Z" fill="#cfc7b6" opacity=".6"/></g>
 <path d="${E.wing}" fill="#533a28"/>${line('M 126 150 C 134 176 146 200 160 220 M 136 146 C 142 172 152 196 162 214 M 146 142 C 152 164 158 186 165 200',.7)}
 <path d="M 104 205 V 212 M 97 217 Q 104 209 111 217 M 104 212 V 218 M 121 207 V 213 M 114 218 Q 121 210 128 218 M 121 213 V 219" stroke="#d9a02e" stroke-width="4" fill="none" stroke-linecap="round"/>
 ${line(E.body,1.1)}${line(E.wing,.8)}<g transform="translate(86,58) scale(.8) translate(-86,-58)"><path d="${E.jaw}" fill="#cf9220"/><path d="${E.bill}" fill="#e6b040"/>${line(E.bill,1.1)}${line(E.jaw,.9)}</g>${eye(94,55.5,3.6,'#ecd06a')}${line('M 86 53 C 93 50 100 50 106 53',1.3)}`,.84,20,4),'Bald Eagle','Haliaeetus leucocephalus')}

// ---------- C: Modern Print (geometric) ----------
const Ccard=(bg,inner)=>`<rect width="240" height="260" rx="18" fill="${bg}"/>${inner}`
const rows=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const seg='M 66 62 L 196 184 A 92 92 0 0 1 66 62 Z' // straight back, round belly
const C={
 warbler:Ccard('#e3b23c',`<defs>${clip('cw',seg)}</defs><rect x="0" y="222" width="240" height="6" fill="#2b2b2f"/>
 <path d="M 106 186 V 222 M 126 194 V 222" stroke="#2b2b2f" stroke-width="2.6"/><path d="M 172 162 L 226 212 L 214 220 L 160 172 Z" fill="#1f3f7a"/>
 <path d="M 56 84 L 22 95 L 60 99 Z" fill="#2b2b2f"/>
 <g clip-path="url(#cw)"><rect width="240" height="260" fill="#fbf6e8"/><path d="M 20 40 H 200 V 118 L 128 150 A 84 84 0 0 1 20 128 Z" fill="#1b1b20"/><path d="M 60 40 L 230 200 L 210 220 L 92 108 Z" fill="#2f5aa8"/></g>
 <circle cx="80" cy="84" r="27" fill="#2f5aa8"/><path d="M 53.6 78 A 27 27 0 0 0 92 108.2 L 92 84 A 40 40 0 0 0 53.6 78 Z" fill="#1b1b20"/>
 <path d="M 108 102 L 190 180 A 74 74 0 0 1 108 102 Z" fill="#234888"/>${rows(5,i=>`<path d="M ${122+i*6} ${136+i*3} L ${172+i*4} ${170+i*2}" stroke="#7fa0d6" stroke-width="1.6"/>`)}<rect x="124" y="138" width="14" height="9" rx="1" transform="rotate(42 131 142)" fill="#fbf6e8"/>
 <circle cx="77" cy="80" r="6" fill="#fbf6e8"/><circle cx="77" cy="80" r="3.4" fill="#1b1b20"/>`),
 hummer:Ccard('#f0ddd0',`${rows(9,i=>{const a=(-104+i*6.5)*Math.PI/180;const L=104-Math.abs(i-3)*5;return `<path d="M 122 104 L ${(122+Math.cos(a)*L).toFixed(1)} ${(104+Math.sin(a)*L).toFixed(1)}" stroke="#8fb3a3" stroke-width="6" stroke-linecap="round"/>`})}
 ${rows(9,i=>{const a=(-64+i*5.5)*Math.PI/180;const L=118-Math.abs(i-3)*6;return `<path d="M 126 110 L ${(126+Math.cos(a)*L).toFixed(1)} ${(110+Math.sin(a)*L).toFixed(1)}" stroke="#2f7f68" stroke-width="6.5" stroke-linecap="round"/>`})}
 <path d="M 140 172 L 176 216 L 158 206 L 150 222 Z" fill="#1d3b33"/>
 <path d="M 96 78 L 152 186 A 110 110 0 0 1 80 104 Z" fill="#fbf6e8"/><path d="M 96 70 Q 130 92 154 190 L 118 124 Z" fill="#1f6b53"/>
 <circle cx="94" cy="92" r="20" fill="#1f6b53"/><path d="M 74 94 A 21 21 0 0 0 114 97 Q 112 118 98 130 Q 78 116 74 94 Z" fill="#c4213b"/>
 <path d="M 75 88 L 12 82" stroke="#1d2126" stroke-width="3" stroke-linecap="round"/><circle cx="90" cy="87" r="4.6" fill="#fbf6e8"/><circle cx="90" cy="87" r="2.8" fill="#1d2126"/>`),
 eagle:Ccard('#2f6f83',`<circle cx="176" cy="64" r="34" fill="#f0b63c"/><path d="M 118 186 L 160 186 L 172 246 L 130 246 Z" fill="#fbf6e8"/><path d="M 138 190 L 144 246 M 150 190 L 158 246" stroke="#cfc7b3" stroke-width="1.6"/>
 <path d="M 82 92 H 142 A 120 120 0 0 1 158 222 Q 100 224 84 168 Q 72 130 82 92 Z" fill="#4a3022"/>
 <path d="M 116 96 H 142 A 120 120 0 0 1 158 222 Q 112 190 116 96 Z" fill="#33201a"/>
 ${rows(5,r=>rows(3,c=>`<path d="M ${122+c*10+r*2.6} ${112+r*17} l 5 7 l 5 -7" stroke="#8a6248" stroke-width="1.7" fill="none"/>`))}
 <path d="M 80 98 V 64 A 34 34 0 0 1 114 32 H 116 A 30 30 0 0 1 146 62 V 98 L 135 90 L 124 98 L 113 90 L 102 98 L 91 90 Z" fill="#fbf6e8"/>
 <path d="M 82 50 A 32 32 0 0 0 50 84 L 62 72 H 82 Z" fill="#f0b63c"/><path d="M 64 74 H 82 V 81 H 72 Z" fill="#c98a1c"/>
 <path d="M 86 52 L 112 58 L 86 60 Z" fill="#33201a"/><circle cx="96" cy="61" r="4.4" fill="#f0b63c"/><circle cx="96" cy="61" r="2.3" fill="#1b1b20"/>
 <rect x="30" y="222" width="180" height="8" fill="#1f3f4a"/><path d="M 104 212 V 224 M 124 214 V 224" stroke="#f0b63c" stroke-width="8"/>`)}

const uniq=(s,p)=>s.replace(/id="(\w+)"/g,`id="$1${p}"`).replace(/url\(#(\w+)\)/g,`url(#$1${p})`)
let n=0; const svg=(s,w)=>`<svg viewBox="0 0 240 260" width="${w}">${uniq(s,'_'+(n++))}</svg>`
const birds=['warbler','hummer','eagle']
const row=(t,sub,o)=>`<section><h2>${t}<small>${sub}</small></h2><div class="r">${birds.map(b=>svg(o[b],250)).join('')}<div class="mini">${birds.map(b=>svg(o[b],84)).join('')}<span>at game size</span></div></div></section>`
writeFileSync('styles.html',`<meta charset="utf8"><style>body{margin:0;background:#0d1a1f;color:#e8e4d8;font-family:Georgia,serif;padding:26px;width:950px}h2{font-size:22px;margin:0 0 10px;font-weight:600}small{display:block;font:14px/1.5 system-ui,sans-serif;color:#a9b8b8;font-weight:400}section{margin-bottom:26px}.r{display:flex;gap:14px;align-items:flex-start}.mini{display:flex;flex-direction:column;gap:8px;align-items:center}.mini span{font:11px system-ui;color:#8b9a9a}</style>
${row('A · Quiet Shapes','Your originals, refined: a few flat shapes, one flowing outline, one hero colour',A)}${row('B · Field Plate','Old naturalist’s guide: ink line, soft wash, ivory paper',B)}${row('C · Modern Print','Mid-century poster: geometry and pattern, bold grounds',C)}`)
