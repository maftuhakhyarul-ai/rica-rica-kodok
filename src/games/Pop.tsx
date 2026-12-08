import {useEffect,useMemo,useState} from 'react'
import {motion} from 'framer-motion'
import {LEVELS} from '../data/levels'
import {shuffle} from '../utils/questions'
import {sfx} from '../utils/sound'
export default function Pop({level}:{level:number}){
 const w=LEVELS[level-1].words
 const [run,setRun]=useState(0),[time,setTime]=useState(30),[score,setScore]=useState(0),[r,setR]=useState(0),[bad,setBad]=useState(false)
 const order=useMemo(()=>shuffle(w),[level,run])
 const t=order[r%order.length]
 const opts=useMemo(()=>shuffle([t,...shuffle(w.filter(x=>x!==t)).slice(0,4)]),[r,run,level])
 useEffect(()=>{if(time<=0)return;const i=setTimeout(()=>setTime(x=>x-1),1000);return()=>clearTimeout(i)},[time])
 const tap=(x:string[])=>{if(time<=0)return;if(x===t){sfx.ok(false);setScore(s=>s+10);setR(n=>n+1)}else{sfx.bad(false);setScore(s=>Math.max(0,s-5));setBad(true);setTimeout(()=>setBad(false),300)}}
 const restart=()=>{setRun(n=>n+1);setTime(30);setScore(0);setR(0)}
 if(time<=0)return <div className="bg-white rounded-2xl p-6 text-center">⏰ Waktu habis!<div className="text-3xl font-semibold">Skor {score}</div><button onClick={restart} className="mt-3 bg-green-500 text-white rounded-full px-6 py-2">Main Lagi</button></div>
 return <div className="text-center text-white"><div className="flex justify-between"><b>⏱ {time}s</b><b>⭐ {score}</b></div>
 <p className="mt-2">Pecahkan gelembung dengan arti kata:</p><div className="font-arab text-5xl my-2" dir="rtl">{t[0]}</div>
 <div className={`flex flex-wrap justify-center gap-4 mt-4 ${bad?'opacity-60':''}`}>{opts.map((o,k)=><motion.button key={r+'-'+k} whileTap={{scale:0.5,opacity:0}} animate={{y:[0,-12,0]}} transition={{repeat:Infinity,duration:2+k*0.4}} onClick={()=>tap(o)}
 className="w-24 h-24 rounded-full bg-white/40 border-4 border-white/70 text-sm font-semibold text-sky-900 shadow-inner backdrop-blur">{o[1]}</motion.button>)}</div></div>}
