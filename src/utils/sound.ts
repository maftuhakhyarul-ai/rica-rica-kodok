let ctx:AudioContext|null=null
export function beep(f:number[],muted:boolean){if(muted)return
 try{ctx=ctx||new AudioContext();f.forEach((fr,i)=>{const o=ctx!.createOscillator(),g=ctx!.createGain();o.frequency.value=fr;o.connect(g);g.connect(ctx!.destination)
 const t=ctx!.currentTime+i*0.12;g.gain.setValueAtTime(0.15,t);g.gain.exponentialRampToValueAtTime(0.001,t+0.11);o.start(t);o.stop(t+0.12)})}catch{}}
export const sfx={pick:(m:boolean)=>beep([500],m),ok:(m:boolean)=>beep([523,659,784],m),bad:(m:boolean)=>beep([300,200],m)}
