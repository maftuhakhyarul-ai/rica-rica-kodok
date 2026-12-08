import {useState} from 'react'
import {ArrowLeft} from 'lucide-react'
import {LEVELS} from '../data/levels'
import Study from './Study'
import Memory from '../games/Memory'
import Pop from '../games/Pop'
import Listen from '../games/Listen'
import Scramble from '../games/Scramble'
import TF from '../games/TF'
import Survival from '../games/Survival'
const M=[['study','📘 Materi Belajar','Kartu, hiwar, catatan, flashcard','#f59e0b'],['memory','🃏 Memory Match','Cocokkan pasangan kata','#10b981'],['pop','🫧 Bubble Pop','Pecahkan gelembung 30 detik','#06b6d4'],['listen','🎧 Dengar & Pilih','Latih telinga bahasa Arab','#ec4899'],['scramble','🔤 Susun Huruf','Rangkai huruf jadi kata','#8b5cf6'],['tf','⚡ Benar / Salah','Combo kilat berlipat skor','#ef4444'],['survive','💀 Bertahan Hidup','3 nyawa, semua tema','#6366f1']]
const C:Record<string,any>={study:Study,memory:Memory,pop:Pop,listen:Listen,scramble:Scramble,tf:TF,survive:Survival}
export default function Hub({go}:{go:(p:string)=>void}){
 const [mode,setMode]=useState<string|null>(null),[level,setLevel]=useState(1),Cmp=mode?C[mode]:null
 return <div className="relative min-h-screen p-4 max-w-2xl mx-auto pb-24">
 <button onClick={()=>mode?setMode(null):go('home')} className="text-white flex gap-1 mb-3"><ArrowLeft/>{mode?'Menu':'Beranda'}</button>
 <label className="text-white block mb-3">Pilih tema: <select value={level} onChange={e=>setLevel(+e.target.value)} className="rounded-lg p-1 text-sky-900">{LEVELS.map((l,i)=><option key={i} value={i+1}>{i+1}. {l.id}</option>)}</select></label>
 {!mode&&<div className="grid sm:grid-cols-2 gap-3">{M.map(([k,t,d,c])=><button key={k} onClick={()=>setMode(k)} style={{background:`linear-gradient(135deg,${c},${c}bb)`}} className="rounded-2xl p-4 text-left shadow-xl text-white hover:scale-105 active:scale-95 transition"><div className="text-xl font-semibold">{t}</div><div className="text-sm opacity-90">{d}</div></button>)}</div>}
 {Cmp&&<Cmp level={level}/>}</div>}
