import {motion} from 'framer-motion'
import type {ReactNode} from 'react'
const C={idle:['#4ade80','#16a34a'],right:['#fde047','#eab308'],wrong:['#fca5a5','#dc2626'],dim:['#15803d','#14532d']}
export default function Pad({state='idle',children}:{state?:keyof typeof C,children?:ReactNode}){
 const [a,b]=C[state],id='g'+state
 return <div className="relative w-full h-full flex items-center justify-center"><motion.div className="absolute inset-[-6%] rounded-[50%] border-2 border-white/70" animate={{scale:[0.9,1.18],opacity:[0.8,0]}} transition={{repeat:Infinity,duration:2.4}}/>{state==='idle'&&<span className="absolute -top-3 -right-1 text-2xl z-20">🪷</span>}
 <svg viewBox="0 0 120 90" className="absolute inset-0 w-full h-full" style={{filter:'drop-shadow(0 6px 4px rgba(0,50,80,.4))'}}>
 <defs><radialGradient id={id}><stop offset="0" stopColor={a}/><stop offset="1" stopColor={b}/></radialGradient></defs>
 <path d="M60 6 C95 6 116 28 113 52 C109 76 85 86 60 86 C30 86 6 72 7 48 C8 24 28 6 60 6Z" fill={`url(#${id})`} stroke="#14532d" strokeWidth="2"/>
 <g stroke="#14532d" strokeWidth="1.2" opacity=".35"><path d="M60 46 L60 8M60 46 L20 30M60 46 L102 30M60 46 L18 62M60 46 L104 62M60 46 L60 84"/></g>
 <path d="M60 46 L72 4 L90 10Z" fill="#0ea5e9" opacity=".55"/></svg>
 <span className="relative z-10 text-green-950 font-semibold text-center text-base sm:text-lg px-2">{children}</span></div>}
