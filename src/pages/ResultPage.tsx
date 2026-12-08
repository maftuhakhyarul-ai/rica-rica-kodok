import Confetti from '../components/Confetti'
import {Star} from 'lucide-react'
import {LEVELS} from '../data/levels'
import type {Result} from '../types'
export default function ResultPage({r,go,play}:{r:Result,go:(p:string)=>void,play:(l:number)=>void}){
 const pass=r.stars>0,next=r.level<LEVELS.length
 return <div className="relative min-h-screen flex items-center justify-center p-4">{r.stars>=2&&<Confetti/>}<div className="bg-white/95 rounded-3xl p-6 max-w-sm w-full text-center shadow-2xl">
 <div className="text-6xl">{pass?'🐸🎉':'🐸💦'}</div><h2 className="text-2xl font-semibold">{pass?'Level Selesai!':'Coba Lagi Ya!'}</h2>
 <div className="flex justify-center my-2">{[1,2,3].map(k=><Star key={k} size={40} className={k<=r.stars?'fill-yellow-300 text-yellow-500':'text-gray-300'}/>)}</div>
 <p>Skor: <b>{r.score}</b></p><p>Benar: {r.correct} · Salah: {10-r.correct}</p><p>Keberhasilan: {r.correct*10}%</p>
 <div className="flex flex-col gap-2 mt-4">
 <button className="bg-orange-500 text-white rounded-full py-2" onClick={()=>play(r.level)}>ULANGI LEVEL</button>
 {next&&<button className="bg-green-500 text-white rounded-full py-2" onClick={()=>play(r.level+1)}>LEVEL SELANJUTNYA</button>}
 <button className="bg-sky-600 text-white rounded-full py-2" onClick={()=>go('map')}>KEMBALI KE PETA</button></div></div></div>}
