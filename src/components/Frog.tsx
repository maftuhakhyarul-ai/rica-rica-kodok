export default function Frog({mood='idle',size=80}:{mood?:'idle'|'happy'|'sad',size?:number}){
 const m={idle:'M36 62 Q50 70 64 62',happy:'M30 58 Q50 80 70 58',sad:'M32 72 Q50 58 68 72'}[mood],ey=mood==='sad'?33:30
 const S={fill:'#4ade80',stroke:'#15803d',strokeWidth:3}
 return <svg viewBox="0 0 100 90" width={size} height={size*0.9} style={{filter:'drop-shadow(0 4px 3px rgba(0,0,0,.25))'}}>
 <ellipse cx="22" cy="78" rx="12" ry="7" {...S}/><ellipse cx="78" cy="78" rx="12" ry="7" {...S}/>
 <ellipse cx="50" cy="58" rx="36" ry="26" {...S}/><ellipse cx="50" cy="66" rx="22" ry="14" fill="#bbf7d0"/>
 <circle cx="30" cy="30" r="14" {...S}/><circle cx="70" cy="30" r="14" {...S}/>
 <circle cx="30" cy="30" r="8" fill="#fff"/><circle cx="70" cy="30" r="8" fill="#fff"/>
 <circle cx="32" cy={ey} r="4.5" fill="#111"/><circle cx="68" cy={ey} r="4.5" fill="#111"/><circle cx="34" cy={ey-2} r="1.5" fill="#fff"/><circle cx="70" cy={ey-2} r="1.5" fill="#fff"/>
 <path d={m} fill="none" stroke="#14532d" strokeWidth="3" strokeLinecap="round"/>
 <circle cx="22" cy="55" r="5" fill="#fda4af" opacity=".7"/><circle cx="78" cy="55" r="5" fill="#fda4af" opacity=".7"/></svg>}
