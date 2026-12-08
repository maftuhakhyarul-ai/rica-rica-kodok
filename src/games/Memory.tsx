import {useMemo,useState} from 'react'
import {motion} from 'framer-motion'
import {LEVELS} from '../data/levels'
import {shuffle,isAr} from '../utils/questions'
import {sfx} from '../utils/sound'
export default function Memory({level}:{level:number}){
 const [seed,setSeed]=useState(0)
 const cards=useMemo(()=>shuffle(shuffle(LEVELS[level-1].words).slice(0,6).flatMap(([a,b],i)=>[{id:i,t:a},{id:i,t:b}])),[level,seed])
 const [open,setOpen]=useState<number[]>([]),[done,setDone]=useState<number[]>([]),[moves,setMoves]=useState(0)
 const flip=(k:number)=>{if(open.length===2||open.includes(k)||done.includes(cards[k].id))return
  const o=[...open,k];setOpen(o);sfx.pick(false)
  if(o.length===2){setMoves(m=>m+1);const [a,b]=o
   if(cards[a].id===cards[b].id)setTimeout(()=>{sfx.ok(false);setDone(d=>[...d,cards[a].id]);setOpen([])},500);else setTimeout(()=>setOpen([]),900)}}
 const reset=()=>{setSeed(s=>s+1);setOpen([]);setDone([]);setMoves(0)}
 return <div className="text-center"><p className="text-white mb-2">Cocokkan kata Arab dengan artinya · Langkah: {moves} · Cocok: {done.length}/6</p>
 <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">{cards.map((c,k)=>{const show=open.includes(k)||done.includes(c.id)
  return <motion.button key={k+String(show)} initial={{rotateY:90}} animate={{rotateY:0}} onClick={()=>flip(k)} className={`h-20 rounded-xl shadow-lg font-semibold ${show?(done.includes(c.id)?'bg-yellow-300':'bg-white'):'bg-green-500 text-3xl'}`}>
  {show?<span className={isAr(c.t)?'font-arab text-2xl':'text-sm'} dir="auto">{c.t}</span>:'🌿'}</motion.button>})}</div>
 {done.length===6&&<div className="bg-white rounded-2xl p-4 mt-4">🎉 Hebat! Selesai dalam {moves} langkah.</div>}
 <button onClick={reset} className="mt-4 bg-orange-500 text-white rounded-full px-6 py-2">Acak Ulang</button></div>}
