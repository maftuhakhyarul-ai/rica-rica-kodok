import {ArrowLeft} from 'lucide-react'
export default function Help({go}:{go:(p:string)=>void}){
 const s=['🐸 Froggy ada di daun bawah. Baca soal di atas layar.','🌿 Ada 3 daun teratai berisi pilihan jawaban. Klik atau sentuh daun yang benar.','✅ Benar: Froggy melompat dan kamu dapat +100 poin (bonus jika cepat).','💦 Salah: Froggy jatuh ke air. 0 poin.','⭐ Selesaikan 10 soal. Benar ≥5 membuka level berikutnya: 5 = 1⭐, 7 = 2⭐, 9 = 3⭐.']
 return <div className="relative min-h-screen p-4 max-w-xl mx-auto"><button onClick={()=>go('home')} className="text-white flex gap-1 mb-4"><ArrowLeft/>Kembali</button>
 <h2 className="text-3xl text-white font-semibold mb-4">Cara Bermain</h2>{s.map((t,i)=><div key={i} className="bg-white/90 rounded-2xl p-4 mb-3 text-lg">{t}</div>)}</div>}
