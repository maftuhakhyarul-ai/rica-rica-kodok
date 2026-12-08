import {motion} from 'framer-motion'
export default function Bubbles(){return <div className="fixed inset-0 pointer-events-none overflow-hidden">
 {Array.from({length:14},(_,i)=><motion.div key={i} className="absolute rounded-full bg-white/30" style={{left:`${(i*7+5)%100}%`,width:8+(i%4)*8,height:8+(i%4)*8,bottom:-40}}
 animate={{y:[0,-900],opacity:[0.7,0]}} transition={{duration:6+(i%5),repeat:Infinity,delay:i*0.6,ease:'easeIn'}}/>)}</div>}
