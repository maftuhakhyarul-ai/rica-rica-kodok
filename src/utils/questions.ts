import {LEVELS} from '../data/levels'
import type {Q} from '../types'
export const shuffle=<T,>(a:T[])=>{const r=[...a];for(let i=r.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[r[i],r[j]]=[r[j],r[i]]}return r}
export function buildQuestions(level:number):Q[]{
 const w=LEVELS[level-1].words
 return w.map((x,i)=>{const toAr=i%2===1,k=toAr?0:1,d=[w[(i+3)%10],w[(i+7)%10]]
  const opts=shuffle([x[k],d[0][k],d[1][k]])
  return {q:toAr?`Apa bahasa Arabnya "${x[1]}"?`:`Apa arti kata "${x[0]}"?`,opts,a:opts.indexOf(x[k]),exp:`${x[0]} = ${x[1]}`}})
}
export const isAr=(s:string)=>/[\u0600-\u06FF]/.test(s)
