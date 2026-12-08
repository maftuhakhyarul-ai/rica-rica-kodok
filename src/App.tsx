import {useState} from 'react'
import Home from './pages/Home'
import Help from './pages/Help'
import LevelMap from './pages/LevelMap'
import ResultPage from './pages/ResultPage'
import Game from './games/Game'
import Hub from './pages/Hub'
import Waves from './components/Waves'
import Scene from './components/Scene'
import Bubbles from './components/Bubbles'
import {useProgress} from './hooks/useProgress'
import {LEVELS} from './data/levels'
import type {Result} from './types'
export default function App(){
 const [p,setP]=useProgress(),[page,setPage]=useState('home'),[level,setLevel]=useState(1),[run,setRun]=useState(0),[res,setRes]=useState<Result|null>(null)
 const play=(l:number)=>{setLevel(l);setRun(r=>r+1);setPage('game')}
 const finish=(r:Result)=>{setRes(r)
  setP(o=>{const stars=r.stars>0?{...o.stars,[r.level]:Math.max(o.stars[r.level]||0,r.stars)}:o.stars
   const fast=o.fast+r.fast,a=new Set(o.ach);if(r.stars>0)a.add('first');if(Object.keys(stars).length>=5)a.add('beg');if(r.correct===10)a.add('perfect');if(fast>=10)a.add('speed');if(Object.keys(stars).length>=LEVELS.length)a.add('champ')
   return {stars,fast,ach:[...a],best:{...o.best,[r.level]:Math.max(o.best[r.level]||0,r.score)}}});setPage('result')}
 return <><Scene/><Bubbles/><Waves/>{page==='home'&&<Home go={setPage}/>}{page==='hub'&&<Hub go={setPage}/>}{page==='help'&&<Help go={setPage}/>}
 {page==='map'&&<LevelMap p={p} play={play} go={setPage}/>}
 {page==='game'&&<Game key={run} level={level} onFinish={finish} onExit={()=>setPage('map')}/>}
 {page==='result'&&res&&<ResultPage r={res} go={setPage} play={play}/>}</>}
