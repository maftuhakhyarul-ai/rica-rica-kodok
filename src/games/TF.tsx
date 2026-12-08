import {useMemo,useState} from 'react'
import {LEVELS} from '../data/levels'
import {shuffle} from '../utils/questions'
import {sfx} from '../utils/sound'
export default function TF({level}:{level:number}){
 const w=LEVELS[level-1].words
 const [run,setRun]=useState(0),[i,setI]=useState(0),[sc,setSc]=useState(0),[st,setSt]=useState(0),[fb,setFb]=useState<boolean|null>(null)
 const rounds=useMemo(()=>shuffle([...w,...w]).slice(0,12).map(x=>{const truth=Math.random()<0.5,o=shuffle(w.filter(y=>y!==x))[0];return {ar:x[0],id:truth?x[1]:o[1],truth}}),[level,run])
 const r=rounds[i]
 if(!r)return <div className="bg-white rounded-2xl p-6 text-center">⚡ Skor akhir: <b>{sc}</b><br/><button onClick={()=>{setRun(n=>n+1);setI(0);setSc(0);setSt(0)}} className="mt-3 bg-green-500 text-white rounded-full px-6 py-2">Main Lagi</button></div>
 const ans=(v:boolean)=>{if(fb!==null)return;const ok=v===r.truth;setFb(ok);if(ok){setSc(s=>s+10*(1+Math.min(st,4)));setSt(s=>s+1);sfx.ok(false)}else{setSt(0);sfx.bad(false)}setTimeout(()=>{setFb(null);setI(n=>n+1)},800)}
 return <div className="text-center text-white"><div className="flex justify-between"><b>{i+1}/12</b><b>🔥 x{1+Math.min(st,4)}</b><b>⭐ {sc}</b></div>
 <p className="mt-3">Apakah artinya benar?</p><div className={`bg-white text-sky-900 rounded-3xl p-6 my-3 shadow-xl ${fb===null?'':fb?'ring-8 ring-green-400':'ring-8 ring-red-400'}`}><div className="font-arab text-5xl" dir="rtl">{r.ar}</div><div className="text-2xl mt-2">= {r.id}</div></div>
 <div className="flex gap-3 justify-center"><button onClick={()=>ans(true)} className="bg-green-500 rounded-full px-8 py-3 text-xl font-semibold active:scale-90">✔ Benar</button><button onClick={()=>ans(false)} className="bg-red-500 rounded-full px-8 py-3 text-xl font-semibold active:scale-90">✘ Salah</button></div></div>}
