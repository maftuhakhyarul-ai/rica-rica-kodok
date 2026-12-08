import {motion} from 'framer-motion'
import {Play,HelpCircle,Info,BookOpen} from 'lucide-react'
import {useState} from 'react'
import Frog from '../components/Frog'
import Pad from '../components/Pad'
export default function Home({go}:{go:(p:string)=>void}){
 const [about,setAbout]=useState(false)
 const B=(t:string,I:any,f:()=>void,c:string)=><button onClick={f} className={`flex items-center justify-center gap-2 w-72 py-3 rounded-full text-white text-lg font-semibold shadow-lg active:scale-95 hover:scale-105 transition ${c}`}><I size={22}/>{t}</button>
 return <div className="relative min-h-screen flex flex-col items-center justify-center gap-3 p-4 text-center">
  <div className="relative w-40 h-28"><div className="absolute inset-x-0 bottom-0 h-16"><Pad/></div>
  <motion.div className="absolute left-1/2 bottom-6" style={{x:'-50%'}} animate={{y:[0,-28,0]}} transition={{repeat:Infinity,duration:1.6}}><Frog size={90} mood="happy"/></motion.div></div>
  <h1 className="text-4xl sm:text-6xl font-semibold text-white drop-shadow-lg">Froggy Arabic Adventure</h1>
  <p className="font-arab text-3xl text-yellow-200" dir="rtl">مغامرة الضفدع العربية</p>
  {B('MULAI PETUALANGAN',Play,()=>go('map'),'bg-green-500')}{B('BELAJAR & MINI GAME',BookOpen,()=>go('hub'),'bg-pink-500')}
  {B('PETUNJUK',HelpCircle,()=>go('help'),'bg-orange-500')}{B('TENTANG GAME',Info,()=>setAbout(!about),'bg-purple-500')}
  {about&&<div className="bg-white/90 rounded-2xl p-4 max-w-sm">Game belajar Bahasa Arab untuk siswa MTs: mode petualangan, materi dengan suara, Memory, Bubble Pop, dan Dengar & Pilih. Progres tersimpan otomatis.</div>}
 </div>}
