import {motion} from 'framer-motion'
export default function Scene(){return <div className="fixed inset-0 pointer-events-none overflow-hidden">
 <motion.div className="absolute -top-20 -right-20 w-72 h-72 rounded-full" style={{background:'radial-gradient(circle,#fef08a,#fde04700 70%)'}} animate={{scale:[1,1.12,1]}} transition={{repeat:Infinity,duration:5}}/>
 {[0,1,2].map(i=><motion.div key={'c'+i} className="absolute text-7xl opacity-80" style={{top:`${3+i*7}%`}} animate={{x:['-20vw','110vw']}} transition={{duration:45+i*15,repeat:Infinity,ease:'linear',delay:-i*15}}>☁️</motion.div>)}
 {['🐟','🐠','🐡','🐟','🐠'].map((f,i)=><motion.div key={'f'+i} className="absolute text-4xl" style={{top:`${50+i*8}%`}} animate={{x:['-10vw','110vw']}} transition={{duration:16+i*5,repeat:Infinity,ease:'linear',delay:-i*6}}><span style={{display:'inline-block',transform:'scaleX(-1)'}}>{f}</span></motion.div>)}
 {[8,32,60,88].map((l,i)=><motion.div key={'l'+i} className="absolute text-5xl" style={{left:`${l}%`,bottom:'9%'}} animate={{y:[0,-8,0],rotate:[-6,6,-6]}} transition={{repeat:Infinity,duration:3+i*0.5}}>🪷</motion.div>)}
 {[0,1,2].map(i=><motion.div key={'b'+i} className="absolute text-3xl" style={{top:`${20+i*12}%`}} animate={{x:['-5vw','105vw'],y:[0,-30,20,-10,0]}} transition={{duration:22+i*6,repeat:Infinity,ease:'linear',delay:-i*8}}>🦋</motion.div>)}</div>}
