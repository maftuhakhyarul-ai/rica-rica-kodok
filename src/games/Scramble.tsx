import {useMemo,useState} from 'react'
import {LEVELS} from '../data/levels'
import {shuffle} from '../utils/questions'
import {speak} from '../utils/speak'
import {sfx} from '../utils/sound'
export default function Scramble({level}:{level:number}){
 const [run,setRun]=useState(0),[i,setI]=useState(0),[sc,setSc]=useState(0),[sel,setSel]=useState<number[]>([]),[res,setRes]=useState<boolean|null>(null)
 const order=useMemo(()=>shuffle(LEVELS[level-1].words.map(([a,b])=>[a.replace(/ /g,''),b])),[level,run]),t=order[i]
 const tiles=useMemo(()=>t?shuffle(Array.from(t[0])):[],[i,run,level])
 if(!t)return <div className="bg-white rounded-2xl p-6 text-center">🔤 Skor: <b>{sc}/10</b><br/><button onClick={()=>{setRun(n=>n+1);setI(0);setSc(0);setSel([])}} className="mt-3 bg-green-500 text-white rounded-full px-6 py-2">Main Lagi</button></div>
 const built=sel.map(j=>tiles[j]).join('')
 const add=(j:number)=>{if(res!==null||sel.includes(j))return;const s=[...sel,j];setSel(s);sfx.pick(false)
  if(s.length===tiles.length){const ok=s.map(x=>tiles[x]).join('')===t[0];setRes(ok);if(ok){setSc(c=>c+1);sfx.ok(false);speak(t[0])}else sfx.bad(false)}}
 return <div className="text-center text-white"><p>Soal {i+1}/10 · Susun huruf menjadi kata Arab dari arti:</p>
 <div className="text-3xl font-semibold my-3">{t[1]}</div>
 <div dir="rtl" className="min-h-[4rem] flex flex-wrap justify-center gap-2 bg-white/30 rounded-2xl p-2">{sel.map((j,k)=><span key={k} className="font-arab text-3xl bg-yellow-200 text-sky-900 rounded-lg px-3">{tiles[j]}</span>)}</div>
 <div dir="rtl" className="flex flex-wrap justify-center gap-2 mt-3">{tiles.map((c,j)=><button key={j} disabled={sel.includes(j)} onClick={()=>add(j)} className="font-arab text-3xl bg-white text-sky-900 rounded-xl w-12 h-14 shadow-lg active:scale-90 disabled:opacity-30">{c}</button>)}</div>
 {res!==null&&<div className={`mt-3 rounded-xl p-2 ${res?'bg-green-200':'bg-red-200'} text-sky-900`}>{res?'Benar! 🎉':'Jawaban:'} <span className="font-arab text-2xl">{t[0]}</span></div>}
 <div className="mt-3 flex justify-center gap-2"><button onClick={()=>{setSel([]);setRes(null)}} className="bg-orange-500 rounded-full px-5 py-2">Ulangi</button>
 {res!==null&&<button onClick={()=>{setI(i+1);setSel([]);setRes(null)}} className="bg-sky-600 rounded-full px-5 py-2">Lanjut</button>}</div>{built&&null}</div>}
