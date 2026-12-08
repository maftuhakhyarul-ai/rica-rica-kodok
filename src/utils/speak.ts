export const speak=(t:string)=>{try{const u=new SpeechSynthesisUtterance(t);u.lang='ar-SA';u.rate=0.8;speechSynthesis.cancel();speechSynthesis.speak(u)}catch{}}
