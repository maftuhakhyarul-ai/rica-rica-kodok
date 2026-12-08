import {useState} from 'react'
import {Volume2} from 'lucide-react'
import {LEVELS} from '../data/levels'
import {MATERI,HIWAR,KALIMAT} from '../data/materi'
import {speak} from '../utils/speak'
const T=[['kartu','🃏 Kartu'],['hiwar','💬 Hiwar'],['catatan','📝 Catatan'],['flash','⚡ Flashcard']]
export default function Study({level}:{level:number}){
 const [tab,setTab]=useState('kartu'),[seen,setSeen]=useState<number[]>([]),[k,setK]=useState(0),[flip,setFlip]=useState(false),[known,setKnown]=useState(0)
 const w=LEVELS[level-1].words,c=w[k%w.length]
 const Sp=({t}:{t:string})=><button onClick={()=>speak(t)} className="text-pink-500"><Volume2 size={20}/></button>
 return <div><div className="flex flex-wrap gap-2 mb-3">{T.map(([id,l])=><button key={id} onClick={()=>setTab(id)} className={`px-4 py-1 rounded-full font-semibold ${tab===id?'bg-yellow-300 text-sky-900':'bg-white/40 text-white'}`}>{l}</button>)}</div>
 {tab==='kartu'&&<><p className="text-white text-sm mb-2">Ketuk kartu untuk melihat arti · Dilihat {seen.length}/{w.length}</p><div className="grid grid-cols-2 sm:grid-cols-3 gap-2">{w.map(([a,b],j)=><div key={j} onClick={()=>setSeen(s=>s.includes(j)?s:[...s,j])} className="bg-white/90 backdrop-blur rounded-2xl p-3 text-center shadow-lg cursor-pointer hover:scale-105 transition"><div className="font-arab text-3xl" dir="rtl">{a}</div><div className="text-sm h-5 text-green-700">{seen.includes(j)?b:'• • •'}</div><Sp t={a}/></div>)}</div></>}
 {tab==='hiwar'&&<div className="space-y-2">{HIWAR[level-1]?.map(([a,b],j)=><div key={j} className={`max-w-[85%] rounded-2xl p-3 shadow ${j%2?'ml-auto bg-green-200':'bg-white'}`}><div className="font-arab text-2xl" dir="rtl">{a}</div><div className="text-sm text-sky-800">{b}</div><Sp t={a}/></div>)}</div>}
 {tab==='catatan'&&<><div className="bg-yellow-100 rounded-2xl p-4 text-sky-900 shadow" dir="auto">📝 {MATERI[level-1]}</div><div className="bg-white rounded-2xl p-4 mt-3 text-center shadow"><div className="text-sm text-sky-700">Contoh kalimat</div><div className="font-arab text-3xl" dir="rtl">{KALIMAT[level-1]?.[0]}</div><div>{KALIMAT[level-1]?.[1]}</div><Sp t={KALIMAT[level-1]?.[0]||''}/></div></>}
 {tab==='flash'&&<div className="text-center"><p className="text-white mb-2">Ingat artinya? Tahu: {known} · Kartu {k%w.length+1}/{w.length}</p>
 <div onClick={()=>setFlip(!flip)} className="bg-white rounded-3xl p-8 shadow-xl cursor-pointer min-h-[9rem] flex items-center justify-center">{flip?<span className="text-3xl text-green-700">{c[1]}</span>:<span className="font-arab text-6xl" dir="rtl">{c[0]}</span>}</div>
 <div className="flex gap-2 justify-center mt-3"><button onClick={()=>{setK(k+1);setFlip(false)}} className="bg-orange-500 text-white rounded-full px-5 py-2">Belum</button><button onClick={()=>{setKnown(n=>n+1);setK(k+1);setFlip(false)}} className="bg-green-500 text-white rounded-full px-5 py-2">Tahu</button></div></div>}</div>}
