import {motion} from 'framer-motion'
export default function Waves(){return <div className="fixed bottom-0 inset-x-0 h-20 pointer-events-none overflow-hidden">
 {[0,1].map(i=><motion.svg key={i} viewBox="0 0 1200 100" preserveAspectRatio="none" className="absolute bottom-0 h-full" style={{width:'200%',opacity:0.3+i*0.2}} animate={{x:i?['-50%','0%']:['0%','-50%']}} transition={{duration:12+i*6,repeat:Infinity,ease:'linear'}}>
 <path d="M0 50 Q150 0 300 50 T600 50 T900 50 T1200 50 V100 H0Z" fill="#fff"/></motion.svg>)}</div>}
