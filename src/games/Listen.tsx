import {useEffect,useMemo,useState} from 'react'
import {Volume2} from 'lucide-react'
import {LEVELS} from '../data/levels'
import {shuffle} from '../utils/questions'
import {speak} from '../utils/speak'
import {sfx} from '../utils/sound'
export default function Listen({level}:{level:number}){
 const w=LEVELS[level-1].words
 const [run,setRun]=useState(0),[i,setI]=useState(0),[ok,setOk]=useState(0),[pick,setPick]=useState<number|null>(null)
 const order=useMemo(()=>shuffle(w),[level,run]),t=order[i]
 const opts=useMemo(()=>i<10?shuffle([t,...shuffle(w.filter(x=>x!==t)).slice(0,2)]):[],[i,run,level])
 useEffect(()=>{if(i<10)speak(t[0])},[i,run])
 if(i>=10)return <div className="bg-white rounded-2xl p-6 text-center">🎧 Skor kamu: <b>{ok}/10</b><br/><button onClick={()=>{setRun(n=>n+1);setI(0);setOk(0);setPick(null)}} className="mt-3 bg-green-500 text-white rounded-full px-6 py-2">Main Lagi</button></div>
 const ans=(k:number)=>{if(pick!==null)return;setPick(k);if(opts[k]===t){setOk(o=>o+1);sfx.ok(false)}else sfx.bad(false)}
 return <div className="text-center text-white"><p>Soal {i+1}/10 · Dengarkan lalu pilih artinya</p>
 <button onClick={()=>speak(t[0])} className="my-4 w-24 h-24 rounded-full bg-pink-500 shadow-xl active:scale-90 inline-flex items-center justify-center"><Volume2 size={44}/></button>
 {pick!==null&&<div className="font-arab text-4xl" dir="rtl">{t[0]}</div>}
 <div className="flex flex-col gap-2 max-w-xs mx-auto mt-2">{opts.map((o,k)=><button key={k} onClick={()=>ans(k)} className={`rounded-full py-3 font-semibold text-sky-900 ${pick===null?'bg-white':o===t?'bg-yellow-300':k===pick?'bg-red-300':'bg-white/60'}`}>{o[1]}</button>)}</div>
 {pick!==null&&<button onClick={()=>{setI(i+1);setPick(null)}} className="mt-4 bg-sky-600 rounded-full px-6 py-2">Lanjut</button>}</div>}
