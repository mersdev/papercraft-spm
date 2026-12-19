import {story,ui,labels,animals,animalCaptions} from './story.js?v=full-animal-narration-1';
import {markup,drawBreathing,drawBreathAir,breathSeconds,placeStillWisps} from './scene.js?v=fish-water-arrows-1';
import {voicePlayer} from './sound.js?v=full-animal-narration-1';
const $=s=>document.getElementById(s),app=$('app'),stage=$('stage'),art=$('art'),gate=$('opening'),menu=$('menu'),note=$('note');
const narrow=matchMedia('(max-width:640px)'),reduce=matchMedia('(prefers-reduced-motion:reduce)');
const cues={},done=new Set(),key='spm-lungs-v1';
let lang='en',index=0,state='before',elapsed=0,last=-1,spoken=false,paused=false,animal=null,breath=null,freeze=false,chest=0,breathAge=0,breathStart=0;
try{
 const preferredLanguage=localStorage.getItem(key+'-lang');
 if(preferredLanguage==='en'||preferredLanguage==='ms')lang=preferredLanguage;
 const a=JSON.parse(localStorage.getItem(key+'-done')||'[]');if(Array.isArray(a))a.filter(x=>Number.isInteger(x)&&x>=0&&x<story.length).forEach(x=>done.add(x));
}catch{}
const sound=voicePlayer(cues,e=>{const s=e?ui[lang].missing:'';if($('tip').textContent!==s)$('tip').textContent=s});
const U=()=>ui[lang],C=()=>story[index][lang];
const set=(id,s)=>{const n=$(id);if(n.textContent!==s)n.textContent=s};
function progress(){
 set('progress',(index+1)+' / '+story.length);
 $('chapters').setAttribute('aria-label',U().chapters+' · '+(index+1)+' / '+story.length)
}
function localize(){
 document.documentElement.lang=lang;document.title=U().name+' · '+U().tag;
 for(const [node,label] of Object.entries({brand:'name',tag:'tag',chapterLabel:'chapters',diagram:'diagram',legendO:'oxygen',legendC:'carbon',sources:'reference',gateTitle:'name',gateLead:'lead',gateHint:'pick',soundOn:'voice',soundOff:'silent',menuTitle:'chapterMenu'}))set(node,U()[label]);
 const label=lang==='ms'?'Tukar ke Bahasa Inggeris':'Switch to Malay',nav=$('language');
 nav.lang=$('gateLanguage').lang=lang;
 nav.setAttribute('aria-label',label);
 nav.querySelector('.lang-full').textContent=label;
 nav.querySelector('.lang-code').textContent=lang==='en'?'BM':'EN';
 set('gateLanguage',label);
 set('gateTag',U().tag.toUpperCase());set('menuTag',U().tag);
 $('audio').setAttribute('aria-label',U().sound);$('replay').setAttribute('aria-label',U().replay);$('replay').title=U().replay;
 document.querySelectorAll('[data-close]').forEach(x=>x.textContent=U().close);
 progress()
}
function chooseSound(v){
 spoken=sound.enable(v,lang);$('audio').setAttribute('aria-pressed',String(spoken));
 if(spoken&&index===4)prepareAnimals();
}
function prepareAnimals(){Object.keys(animals).forEach(id=>sound.prepare(lang,id));}
function begin(i,focus=true){
 sound.stop();set('tip','');
 index=i;elapsed=0;last=-1;state='before';paused=false;animal=null;breath=null;freeze=false;chest=0;breathAge=0;breathStart=0;
 sound.prepare(lang);
 if(index===4)prepareAnimals();
 progress();set('title',C().title);set('sub',(lang==='ms'?'Babak ':'Chapter ')+String(i+1).padStart(2,'0')+' / 05 · '+C().sub);
 set('caption',C().before[0]);
 $('steps').replaceChildren(...story.map((_,j)=>{const span=document.createElement('i');if(j<=i)span.className='on';return span}));
 syncUI();paint();if(focus)$('replay').focus({preventScroll:true})
}
function toggleLanguage(){
 lang=lang==='ms'?'en':'ms';
 try{localStorage.setItem(key+'-lang',lang)}catch{}
 sound.stop();localize();if(spoken)chooseSound(true);
 begin(index,false)
}
function paint(){
 art.innerHTML=markup({index,language:lang,phase:state,animal,breath,quiet:reduce.matches,narrow:narrow.matches});
 const svg=art.querySelector('svg');
 if(reduce.matches)placeStillWisps(svg);
 if(index===1){drawBreathing(svg,chest);if(breath&&!reduce.matches)drawBreathAir(svg,breathAge/breathSeconds(breath));}
 if(freeze)svg.pauseAnimations?.()
}
function syncUI(){
 app.dataset.phase=state;
 app.dataset.chapter=String(index+1);
 const action=state==='action',finished=state==='done',payoff=state==='after';
 $('legend').hidden=index!==2&&index!==3;
 $('action').hidden=!action;
 set('action',C().action);
 $('skip').hidden=action||finished;$('pause').hidden=action||finished;
 $('next').hidden=!finished;$('notes').hidden=!finished;
 set('pause',paused?U().resume:U().pause);set('skip',payoff?U().finish:U().skip);
 set('next',index===story.length-1?U().end:U().next+' →');set('notes',U().notes);
 const animalPicked=index===4&&animal;
 $('prompt').hidden=!action;
 if(animalPicked&&(payoff||finished))set('caption',animalCaptions[animal][lang]);
 set('prompt',U().how);
 const compare=$('breathing-options');
 compare.hidden=index!==1||!finished;
 if(!compare.hidden){
  compare.setAttribute('aria-label',lang==='ms'?'Bandingkan pernafasan':'Compare breathing');
  for(const [id,mode,ms,en] of [['compareIn','in','Tarik nafas','Breathe in'],['compareOut','out','Hembus nafas','Breathe out']]){
   set(id,lang==='ms'?ms:en);
   $(id).setAttribute('aria-pressed',String(breath===mode));
  }
 }
 const options=$('animal-options');options.hidden=index!==4||(!action&&!payoff&&!finished);
 if(!options.hidden){
  options.replaceChildren(...Object.keys(animals).map(id=>{
   const b=document.createElement('button');b.type='button';b.dataset.animal=id;
   b.textContent=animals[id][lang][0];b.setAttribute('aria-pressed',String(id===animal));
   b.onclick=()=>{
    if(state==='action'){perform(id);return;}
    animal=id;
    if(spoken)sound.refocus();
    phase('after',false);
    options.querySelector('[data-animal="'+id+'"]')?.focus({preventScroll:true});
   };
   return b
  }))
 }
}
function phase(s,focus){
 sound.stop();state=s;elapsed=0;last=-1;paused=false;
 syncUI();paint();
 if(focus&&s==='action')$('action').focus({preventScroll:true});
 if(focus&&s==='done')$('next').focus({preventScroll:true});
}
function startBreath(mode,replay=false){
 if(breath===mode&&!replay)return;
 if(replay&&mode==='in'&&chest>.94)chest=0;
 if(replay&&mode==='out'&&chest<.06)chest=1;
 breath=mode;breathAge=0;breathStart=chest;
}
function perform(sel=null){
 if(state!=='action')return;
 if(index===1)startBreath('in');
 if(index===4){animal=typeof sel==='string'?sel:'insect';if(spoken)sound.refocus();}
 set('caption',C().after[0]);phase('after',false)
}
function finish(){
 if(index===1)startBreath('out');
 set('caption',C().after[1]);done.add(index);
 try{localStorage.setItem(key+'-done',JSON.stringify([...done]))}catch{}
 progress();phase('done',true);
}
function skip(){
 if(state==='before'){set('caption',C().before[1]);phase('action',true);return}
 if(state==='after')finish();
}
function compareBreathing(mode){
 if(index!==1||state!=='done')return;
 startBreath(mode,true);
 set('caption',C().after[mode==='in'?0:1]);syncUI();paint();
}
$('compareIn').onclick=()=>compareBreathing('in');
$('compareOut').onclick=()=>compareBreathing('out');
function next(){if(index<story.length-1)begin(index+1);else showMenu()}
function showMenu(){
 sound.stop(true);const l=$('chapterList');
 l.replaceChildren(...story.map((c,i)=>{
  const b=document.createElement('button'),t=document.createElement('span'),s=document.createElement('small');b.type='button';
  t.textContent=(i+1)+'. '+c[lang].title;s.textContent=done.has(i)?U().done+' ✓':U().open+' →';
  if(i===index)b.setAttribute('aria-current','step');b.append(t,s);b.onclick=()=>{menu.close();begin(i)};return b
 }));
 menu.showModal()
}
function showNote(label=null){
 sound.stop(true);
 const info=label?labels[label]?.[lang]:null;
 const animalNotes=index===4&&animal?animals[animal][lang]:null;
 set('noteTag',U().notes);set('noteTitle',info?.[0]||animalNotes?.[0]||C().title);
 set('noteBody',info?.[1]||(animalNotes?animalNotes[1]+' '+C().note:C().note));
 note.showModal()
}
function startAudio(on){chooseSound(on);gate.close();last=-1;$('replay').focus({preventScroll:true})}
$('language').onclick=$('gateLanguage').onclick=toggleLanguage;
$('soundOn').onclick=()=>startAudio(true);$('soundOff').onclick=()=>startAudio(false);
gate.oncancel=e=>{e.preventDefault();startAudio(false)};
$('audio').onclick=()=>chooseSound(!spoken);
$('chapters').onclick=showMenu;$('notes').onclick=()=>showNote();
$('next').onclick=next;$('action').onclick=()=>perform();$('skip').onclick=skip;$('replay').onclick=()=>begin(index);
$('pause').onclick=()=>{paused=!paused;if(paused)sound.stop(true);last=-1;syncUI()};
document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>b.closest('dialog').close());
function svgInput(e){
 const p=e.target.closest('[data-tag],[data-action],[data-animal-art]');
 if(!p)return;if(p.dataset.animalArt)perform(p.dataset.animalArt);else if(p.hasAttribute('data-action'))perform();else showNote(p.dataset.tag)
}
art.addEventListener('click',svgInput);art.addEventListener('keydown',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();svgInput(e)}});
document.addEventListener('visibilitychange',()=>{if(document.hidden)sound.stop(true);else sound.refocus();last=-1});
window.addEventListener('pagehide',()=>sound.stop(true));window.addEventListener('pageshow',sound.refocus);
narrow.addEventListener('change',paint);reduce.addEventListener('change',paint);
function tick(ms){
 requestAnimationFrame(tick);
 const held=paused||gate.open||menu.open||note.open||document.hidden;
 if(held!==freeze){
  freeze=held;stage.classList.toggle('frozen',freeze);
  if(freeze)art.querySelector('svg')?.pauseAnimations?.();else art.querySelector('svg')?.unpauseAnimations?.()
 }
 const delta=last<0?0:Math.max(0,Math.min(.15,(ms-last)/1000));last=ms;
 if(held)return;
 if(index===1&&breath){
  const duration=breathSeconds(breath),target=breath==='in'?1:0;
  if(breathAge<duration){
   const svg=art.querySelector('svg');
   breathAge=reduce.matches?duration:Math.min(duration,breathAge+delta);
   const t=breathAge/duration, ease=t*t*(3-2*t);
   chest=breathStart+(target-breathStart)*ease;
   drawBreathing(svg,chest);
   if(!reduce.matches)drawBreathAir(svg,t);
  }
 }
 if(!(state==='before'||state==='after'))return;
 const focusAnimal=index===4&&state==='after'?animal:null;
 const cue=sound.timing(lang,index,state,focusAnimal);elapsed=sound.advance(lang,index,state,elapsed,delta,focusAnimal);
 if(elapsed>=cue.mark){
  if(!focusAnimal)set('caption',C()[state][1]);
  if(index===1&&state==='after'&&breath==='in'){startBreath('out');paint()}
 }
 if(elapsed>=cue.end){if(state==='before')phase('action',true);else finish()}
}
async function launch(){
 const m=await Promise.race([import('./cues.js?v=breath-1').catch(()=>null),new Promise(ok=>setTimeout(()=>ok(null),1250))]);
 if(m?.cues)Object.assign(cues,m.cues);
 localize();begin(0,false);gate.showModal();requestAnimationFrame(tick)
}
launch().catch(e=>{set('caption','Cerita tidak dapat dibuka. Reload to try again.');console.error(e)});
