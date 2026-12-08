import {useMemo,useState} from 'react'
import {LEVELS} from '../data/levels'
import {shuffle,isAr} from '../utils/questions'
import {sfx} from '../utils/sound'
export default function Survival(_:{level?:number}){
 const all=useMemo(()=>LEVELS.flatMap(l=>l.words),[])
 const [run,setRun]=useState(0),[lives,setLives]=useState(3),[sc,setSc]=useState(0),[r,setR]=useState(0),[pick,setPick]=useState<number|null>(null)
 const q=useMemo(()=>{const t=shuffle(all)[0];return {t,toAr:Math.random()<0.5,opts:shuffle([t,...shuffle(all.filter(x=>x!==t)).slice(0,2)])}},[r,run,all])
 const k=q.toAr?0:1
 if(lives<=0&&pick===null)return <div className="bg-white rounded-2xl p-6 text-center">💀 Game over!<div className="text-3xl font-semibold">Skor {sc}</div><button onClick={()=>{setRun(n=>n+1);setLives(3);setSc(0);setR(0)}} className="mt-3 bg-green-500 text-white rounded-full px-6 py-2">Coba Lagi</button></div>
 const ans=(j:number)=>{if(pick!==null)return;setPick(j);if(q.opts[j]===q.t){setSc(s=>s+10);sfx.ok(false)}else{setLives(l=>l-1);sfx.bad(false)}}
 return <div className="text-center text-white"><div className="flex justify-between"><b>{'❤️'.repeat(Math.max(lives,0))||'💔'}</b><b>⭐ {sc}</b></div><p className="mt-2">Mode bertahan hidup · semua tema</p>
 <div className={`bg-white text-sky-900 rounded-3xl p-5 my-3 shadow-xl ${q.toAr?'':'font-arab text-5xl'}`} dir="auto">{q.toAr?`Arab dari "${q.t[1]}"?`:q.t[0]}</div>
 <div className="flex flex-col gap-2 max-w-xs mx-auto">{q.opts.map((o,j)=><button key={j} onClick={()=>ans(j)} className={`rounded-full py-3 text-sky-900 font-semibold ${isAr(o[k])?'font-arab text-2xl':''} ${pick===null?'bg-white':o===q.t?'bg-yellow-300':j===pick?'bg-red-300':'bg-white/60'}`}>{o[k]}</button>)}</div>
 {pick!==null&&<button onClick={()=>{setPick(null);setR(n=>n+1)}} className="mt-4 bg-sky-600 rounded-full px-6 py-2">{lives<=0?'Lihat Skor':'Lanjut'}</button>}</div>}
