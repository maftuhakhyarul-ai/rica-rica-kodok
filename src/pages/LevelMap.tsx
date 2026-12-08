import {ArrowLeft,Lock,Star,Trophy} from 'lucide-react'
import {LEVELS} from '../data/levels'
import type {P} from '../types'
const AN:Record<string,string>={first:'First Adventure',beg:'Arabic Beginner',perfect:'Perfect Ten',speed:'Speed Master',champ:'Arabic Champion'}
export default function LevelMap({p,play,go}:{p:P,play:(l:number)=>void,go:(p:string)=>void}){
 const done=Object.keys(p.stars).length
 return <div className="relative min-h-screen p-4 max-w-3xl mx-auto">
 <button onClick={()=>go('home')} className="text-white flex gap-1 mb-2"><ArrowLeft/>Beranda</button>
 <h2 className="text-3xl text-white font-semibold">Peta Petualangan</h2>
 <div className="bg-white/30 rounded-full h-4 my-2"><div className="bg-yellow-300 h-4 rounded-full transition-all" style={{width:`${done/LEVELS.length*100}%`}}/></div>
 <p className="text-white mb-3">Progres: {done}/{LEVELS.length} level selesai</p>
 <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">{LEVELS.map((L,i)=>{const n=i+1,s=p.stars[n]||0,open=true
  return <button key={n} disabled={!open} onClick={()=>play(n)} style={{background:`linear-gradient(135deg,hsl(${i*37%360} 85% 65%),hsl(${(i*37+50)%360} 85% 55%))`}} className={`rounded-2xl p-3 shadow-lg text-center transition hover:scale-105 active:scale-95`}>
  <div className="font-semibold">Level {n}</div><div className="font-arab text-2xl" dir="rtl">{L.theme}</div><div className="text-sm">{L.id}</div>
  <div className="flex justify-center mt-1">{open?[1,2,3].map(k=><Star key={k} size={20} className={k<=s?'fill-yellow-300 text-yellow-500':'text-white/70'}/>):<Lock size={20}/>}</div></button>})}</div>
 <h3 className="text-white text-xl mt-6 mb-2 flex gap-2"><Trophy/>Pencapaian</h3>
 <div className="flex flex-wrap gap-2">{Object.entries(AN).map(([k,v])=><span key={k} className={`px-3 py-1 rounded-full ${p.ach.includes(k)?'bg-yellow-300':'bg-white/40 text-white'}`}>{p.ach.includes(k)?'🏆':'🔒'} {v}</span>)}</div></div>}
