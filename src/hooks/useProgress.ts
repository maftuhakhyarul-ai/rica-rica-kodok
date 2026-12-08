import {useEffect,useState} from 'react'
import type {P} from '../types'
const K='froggy-arabic-v1',init:P={stars:{},best:{},ach:[],fast:0}
export function useProgress(){
 const [p,setP]=useState<P>(()=>{try{return {...init,...JSON.parse(localStorage.getItem(K)||'{}')}}catch{return init}})
 useEffect(()=>{try{localStorage.setItem(K,JSON.stringify(p))}catch{}},[p])
 return [p,setP] as const}
