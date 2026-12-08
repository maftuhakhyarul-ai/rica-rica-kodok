import {useEffect,useMemo,useRef,useState} from 'react'
import {motion} from 'framer-motion'
import {Volume2,VolumeX,ArrowLeft} from 'lucide-react'
import {buildQuestions,isAr} from '../utils/questions'
import {sfx} from '../utils/sound'
import Frog from '../components/Frog'
import Pad from '../components/Pad'
import {LEVELS} from '../data/levels'
import type {Result} from '../types'
const X=['16%','50%','84%']
export default function Game({level,onFinish,onExit}:{level:number,onFinish:(r:Result)=>void,onExit:()=>void}){
 const qs=useMemo(()=>buildQuestions(level),[level])
 const [i,setI]=useState(0),[score,setScore]=useState(0),[ok,setOk]=useState(0),[fast,setFast]=useState(0)
 const [pick,setPick]=useState<number|null>(null),[mute,setMute]=useState(false),[sec,setSec]=useState(0),[st,setSt]=useState(0)
 const t0=useRef(Date.now()),q=qs[i],right=pick===q.a
 useEffect(()=>{t0.current=Date.now();setSec(0)},[i])
 useEffect(()=>{if(pick!==null)return;const t=setInterval(()=>setSec(Math.floor((Date.now()-t0.current)/1000)),500);return()=>clearInterval(t)},[pick,i])
 const choose=(k:number)=>{if(pick!==null)return;const s=(Date.now()-t0.current)/1000;setPick(k);sfx.pick(mute)
  setTimeout(()=>{if(k===q.a){sfx.ok(mute);setSt(x=>x+1);setOk(o=>o+1);setScore(x=>x+100+Math.max(0,Math.round((5-s)*10)));if(s<3)setFast(f=>f+1)}else{sfx.bad(mute);setSt(0)}},350)}
 const next=()=>{if(i<9){setI(i+1);setPick(null);return}
  const st=ok>=9?3:ok>=7?2:ok>=5?1:0;onFinish({level,score:score+(st>0?100:0),correct:ok,stars:st,fast})}
 const pos:any=pick===null?{left:'50%',top:'78%'}:right?{left:X[pick],top:'18%'}:{left:X[pick],top:['78%','8%','45%'],opacity:[1,1,0]}
 return <div className="relative min-h-screen flex flex-col p-3 max-w-2xl mx-auto">
 <div className="flex items-center justify-between text-white gap-2 text-sm sm:text-base">
  <button onClick={onExit}><ArrowLeft/></button><b>Lv {level}: {LEVELS[level-1].id}</b><b>{i+1}/10</b><b>⏱ {sec}s</b><b>⭐ {score}</b>{st>1&&<b>🔥x{st}</b>}
  <button onClick={()=>setMute(!mute)}>{mute?<VolumeX/>:<Volume2/>}</button></div>
 <div className="bg-white/30 rounded-full h-3 my-2"><div className="bg-yellow-300 h-3 rounded-full transition-all" style={{width:`${(i+(pick!==null?1:0))*10}%`}}/></div>
 <div className="bg-white rounded-2xl p-4 text-center text-xl font-semibold shadow-lg">{q.q.split(/("[^"]*")/).map((s,k)=>s.startsWith('"')?<span key={k} className={isAr(s)?'font-arab text-3xl':''} dir="auto">{s}</span>:s)}</div>
 <div className="relative flex-1 min-h-[22rem] mt-2">
  {q.opts.map((o,k)=><motion.button key={i+'-'+k} onClick={()=>choose(k)} disabled={pick!==null} whileHover={{scale:1.08}} whileTap={{scale:0.93}} className="absolute w-[30%] aspect-[1.3]" style={{left:X[k],top:'5%',x:'-50%'}}><Pad state={pick===null?'idle':k===q.a?'right':k===pick?'wrong':'dim'}><span className={isAr(o)?'font-arab text-2xl':''} dir="auto">{o}</span></Pad></motion.button>)}
  <div className="absolute w-28 h-16" style={{left:'50%',top:'84%',transform:'translateX(-50%)'}}><Pad/></div>
  <motion.div key={i} className="absolute text-6xl z-10" style={{x:'-50%'}} initial={{left:'50%',top:'78%'}} animate={pos} transition={{duration:pick!==null&&!right?1.1:0.5}}><Frog size={64} mood={pick===null?'idle':right?'happy':'sad'}/></motion.div>
  {pick!==null&&!right&&<motion.div className="absolute text-4xl" style={{left:X[pick],top:'40%'}} initial={{scale:0,opacity:1}} animate={{scale:2,opacity:0}} transition={{delay:0.6,duration:0.8}}>💦</motion.div>}
  {pick!==null&&right&&<motion.div className="absolute text-4xl" style={{left:X[pick],top:'8%'}} initial={{scale:0,opacity:1}} animate={{scale:2.5,opacity:0}} transition={{delay:0.4,duration:0.8}}>✨</motion.div>}
 </div>
 {pick!==null&&<motion.div initial={{y:30,opacity:0}} animate={{y:0,opacity:1}} className={`rounded-2xl p-3 text-center shadow-lg ${right?'bg-green-100':'bg-red-100'}`}>
  <b>{right?'Benar! 🎉':'Kurang tepat 😅'}</b><div>Jawaban: <span className={isAr(q.opts[q.a])?'font-arab text-xl':''}>{q.opts[q.a]}</span></div><div className="text-sm">{q.exp}</div>
  <button onClick={next} className="mt-2 bg-sky-600 text-white rounded-full px-6 py-2">{i<9?'Lanjut':'Lihat Hasil'}</button></motion.div>}
 </div>}
