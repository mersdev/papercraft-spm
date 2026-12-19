// One local narration buffer per language. No music, browser speech or effects.
export function voicePlayer(cues,notice){
 let enabled=false,ctx,voice=null,resume=null;const decoded={};
 const C=window.AudioContext||window.webkitAudioContext;
 const animalSplit={en:102.55,ms:117.38};
 function timing(lang,index,phase,animal=null){
  const pair=cues[lang]?.[index],n=phase==='after'?2:0,a=pair?.[n],b=pair?.[n+1];
  if(!a||!b)return {mark:3.45,end:7.5};
  if(index===4&&phase==='after'&&animal){
   const split=animalSplit[lang];
   const [from,stop]=animal==='frog'?[b[0],b[1]+.06]:animal==='fish'?[split,a[1]+.06]:[a[0],split];
   return {from,stop,mark:Infinity,end:Math.max(5,stop-from+.45)};
  }
  return {from:a[0],mark:b[0]-a[0],stop:b[1]+.06,end:Math.max(5.7,b[1]-a[0]+.32)};
 }
 function prepare(l){
  if(!enabled||!ctx||decoded[l])return;
  const s=decoded[l]={at:performance.now(),failed:false,buffer:null};
  fetch('./assets/narration-'+l+'.mp3?v=breath-1').then(r=>{if(!r.ok)throw Error('Audio unavailable');return r.arrayBuffer()}).then(b=>ctx.decodeAudioData(b)).then(b=>{s.buffer=b},()=>{s.failed=true});
 }
 function stop(keep=false){
  if(voice){
   if(keep)resume={code:voice.code,at:voice.offset+Math.max(0,ctx.currentTime-voice.start)};
   if(voice.source){try{voice.source.stop()}catch{}voice.source.disconnect()}
  }
  voice=null;if(!keep)resume=null;
 }
 function enable(on,l){
  if(!on){enabled=false;stop(true);notice(false);return false}
  if(!C){notice(true);return false}
  try{
   ctx||=new C();enabled=true;ctx.resume().catch(()=>notice(true));prepare(l);return true
  }catch{enabled=false;notice(true);return false}
 }
 function advance(l,i,p,t,dt,animal=null){
  if(!enabled)return t+dt;
  prepare(l);
  const data=decoded[l],slice=timing(l,i,p,animal),buf=data?.buffer;
  if(!buf||slice.from===undefined){
   if(data?.failed||slice.from===undefined||performance.now()-(data?.at??0)>1800)notice(true);
   return t===0&&data&&!data.failed&&performance.now()-data.at<1700?t:t+dt
  }
  if(ctx.state!=='running')return t+dt;
  notice(false);
  const code=l+'/'+i+'/'+p+(animal?'/'+animal:'');
  if(voice?.code===code)return Math.max(t,voice.offset+Math.max(0,ctx.currentTime-voice.start));
  stop(true);
  const offset=resume?.code===code?Math.max(t,resume.at):t;
  resume=null;const start=ctx.currentTime,from=slice.from+offset,dur=Math.min(buf.duration,slice.stop)-from;
  voice={code,offset,start,source:null};
  if(dur>.03){
   const s=ctx.createBufferSource();s.buffer=buf;s.connect(ctx.destination);voice.source=s;
   s.start(start,from,dur)
  }
  return offset;
 }
 function refocus(){if(enabled&&ctx?.state!=='running')ctx?.resume().catch(()=>{})}
 return {timing,enable,advance,stop,prepare,refocus};
}
