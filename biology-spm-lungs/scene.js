import {labels,animals,ui} from './story.js?v=breath-paper-stream-1';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const strings={ms:{airspace:'UDARA ALVEOLUS',blood:'KAPILARI DARAH',lower:'TEKANAN TURUN',higher:'TEKANAN NAIK',volumeUp:'RUANG MEMBESAR',volumeDown:'RUANG MENGECIL',cells:'TISU BADAN',plasma:'PLASMA',thin:'DINDING NIPIS',outside:'UDARA LUAR'},en:{airspace:'ALVEOLAR AIR',blood:'BLOOD CAPILLARY',lower:'PRESSURE FALLS',higher:'PRESSURE RISES',volumeUp:'CHEST EXPANDS',volumeDown:'CHEST SHRINKS',cells:'BODY TISSUE',plasma:'PLASMA',thin:'THIN WALL',outside:'OUTSIDE AIR'}};
// The guides share colours, but each route is registered to that chapter's own paper art.
const pigment={
 air:['#f5e8bc','#fff7d2','#594a30'],
 water:['#a8def1','#d5f5ff','#214752'],
 o:['#8bdabe','#dafbed','#193e34'],
 c:['#ec9d73','#ffe5c1','#6b3024']
};
// One photographed paper cutout, tinted without losing its folds or paper grain.
const paperTints={
 o:'0 .57 0 0 .028 0 .96 0 0 .055 0 .84 0 0 .028 0 0 0 1 0',
 c:'0 1.12 0 0 .023 0 .61 0 0 .035 0 .38 0 0 .047 0 0 0 1 0',
 water:'0 .57 0 0 .055 0 .84 0 0 .068 0 1.02 0 0 .040 0 0 0 1 0'
};
const defs=()=>'<defs>'+Object.entries(paperTints).map(([type,matrix])=>
 '<filter id="wisp-'+type+'" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="'+matrix+'"/></filter>'
 ).join('')+'<clipPath id="gas-paper-face"><circle r="20"/></clipPath><clipPath id="air-paper-face"><circle r="5.5"/></clipPath></defs>';
const path=(p,fill,edge='#e1ccaa',w=1.7)=>'<path d="'+p+'" fill="'+fill+'" stroke="'+edge+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round"/>';
const line=(p,ink,w=2,extra='')=>'<path d="'+p+'" fill="none" stroke="'+ink+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round" '+extra+'/>';
const E=(x,y,rx,ry,col,edge='none',sw=1)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+col+'" stroke="'+edge+'" stroke-width="'+sw+'"/>';
const print=(x,y,t,{ink='#f7e5bf',size=15,ls=1.5,anchor='middle'}={})=>'<text x="'+x+'" y="'+y+'" text-anchor="'+anchor+'" fill="'+ink+'" font-family="ui-monospace,monospace" font-size="'+size+'" font-weight="750" letter-spacing="'+ls+'">'+esc(t)+'</text>';
const edition=(name,x,y,w,h)=>'<image x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" preserveAspectRatio="none" href="./assets/'+name+'-imagegen.webp?v=layers-1" pointer-events="none" aria-hidden="true"/>';
function numbered(x,y,n){
 return E(x,y,14,14,'#1d3d3e','#ffe5b0',1.4)+print(x,y+5,String(n),{size:13,ls:0});
}
function tag(id,lang,x,y,ax,ay,tone='cream',large=false){
 const [label,desc]=labels[id][lang],w=Math.max(87,Math.min(205,label.length*(large?10:8.5)+28)),h=large?40:34;
 const fill=tone==='cool'?'#bde6da':tone==='red'?'#f8d2a0':'#f9e7be';
 const d='M'+(x-w/2+6)+' '+y+'H'+(x+w/2-5)+'l5 5v'+(h-10)+'l-5 5H'+(x-w/2+5)+'l-5 -5v-'+(h-10)+'Z';
 const ex=large?x:ax<x?x-w/2+9:x+w/2-9,ey=large?y+(ay<y?1:h-1):ay<y?y+1:y+h-1;
 return '<g class="svg-tag" role="button" tabindex="0" data-tag="'+id+'" aria-label="'+esc(label)+'"><title>'+esc(desc)+'</title><rect x="'+(x-w/2)+'" y="'+(y-12)+'" width="'+w+'" height="'+(h+24)+'" fill="transparent"/>'+line('M'+ax+' '+ay+'Q'+ax+' '+ey+' '+ex+' '+ey,'#ffddb3',1.9)+E(ax,ay,4.2,4.2,'#fbe1ac','#3b5a52',1.4)+path(d,'#18383299','none').replace('<path ','<path transform="translate(2 5)" ')+path(d,fill,'#ad8d6b',1.4).replace('<path ','<path class="tag-fill" ')+print(x,y+(large?26:22),label,{ink:'#26332b',size:large?18:15,ls:0})+'</g>';
}
function hot(x,y,lang){
 return '<g transform="translate('+x+' '+y+')" class="svg-action" tabindex="0" role="button" data-action="" aria-label="'+esc(ui[lang].target)+'">'
 +'<circle r="42" fill="#e6d9a2" fill-opacity=".075" stroke="#ffe5ac" stroke-width="2.3"/><circle class="action-pulse" r="33" fill="none" stroke="#fdf0bd" stroke-width="2" stroke-dasharray="4 7"/><circle r="15" fill="#213d3f" stroke="#ffdfa5" stroke-width="1.4"/><path d="m-5-6 11 6-11 6z" fill="#ffdda8"/></g>';
}
const wispAsset='./assets/airflow-paper-imagegen.webp?v=paper-wisps-1';
function paperWisp(type,width){
 const h=width*.40;
 return '<image class="wisp-sprite" href="'+wispAsset+'" x="'+(-width*.53)+'" y="'+(-h/2)+
  '" width="'+width+'" height="'+h+'" preserveAspectRatio="none"'+
  (type==='air'?'':' filter="url(#wisp-'+type+')"')+'/>';
}
const isGas=type=>type==='o'||type==='c';
function gasToken(type){
 const mint=type==='o',face=mint?'#b3e6d3':'#ffd2ac',edge=mint?'#40735f':'#975239';
 const ink=mint?'#15362c':'#522619',sym=mint?'O₂':'CO₂';
 return '<g class="gas-token" data-gas="'+sym+'">'+
  '<circle cy="2.6" r="22" fill="'+edge+'"/>'+
  '<circle r="21.5" fill="'+face+'" stroke="'+edge+'" stroke-width="1.35"/>'+
  '<image class="gas-paper-grain" href="'+wispAsset+'" x="-288" y="-66" width="448" height="144" clip-path="url(#gas-paper-face)" opacity=".24" style="mix-blend-mode:multiply"/>'+
  '<circle r="19.6" fill="none" stroke="#fff4d8" stroke-opacity=".72" stroke-width=".85"/>'+
  print(0,6,sym,{ink,size:21,ls:-.55})+'</g>';
}
function airCircle(i=0){
 const radius=[6.2,5.1,6.6,5.4,6.0,5.3,6.4][i%7];
 const lane=[-2.1,2.5,0,-2.7,2.2,-.8,1.6][i%7];
 const face=['#c2d8d1','#d2e4dd','#b9d0ca'][i%3];
 const paper='M-.15-5.75C3.03-5.9 5.7-3.29 5.82-.19C5.94 3.10 3.26 5.67.21 5.74C-2.99 5.92-5.80 3.35-5.81.21C-5.99-2.97-3.48-5.56-.15-5.75Z';
 return '<g class="air-circle" transform="translate(0 '+lane+') scale('+(radius/5.8)+')">'+
   '<path d="'+paper+'" transform="translate(.3 1.35)" fill="#294743"/>'+
   path(paper,face,'#4d6b63',.78)+
   '<image href="'+wispAsset+'" x="-72" y="-16.5" width="112" height="36" clip-path="url(#air-paper-face)" opacity=".42" style="mix-blend-mode:multiply"/>'+
   line('M-5.15-.37Q-4.22-4.45-.86-5.10','#f4f6e8',.67,'opacity=".83"')+'</g>';
}
function particle(d,dur,begin,travel,contents,klass,rotate='0',once=false){
 const repeat=once?'1':'indefinite', slow=travel*.25, fast=travel*.74;
 return '<g class="'+klass+'" opacity="0">'+
  '<animateMotion path="'+d+'" dur="'+dur+'s" begin="'+begin+'s" rotate="'+rotate+'" calcMode="spline" keyPoints="0;.15;.80;1;1" keyTimes="0;'+slow+';'+fast+';'+travel+';1" keySplines=".3 .15 .65 .8;.3 .28 .7 .72;.3 .30 .65 .96;0 0 1 1" repeatCount="'+repeat+'"/>'+
  '<animate attributeName="opacity" values="0;.91;1;.80;0;0" keyTimes="0;'+(travel*.11)+';'+(travel*.24)+';'+(travel*.83)+';'+travel+';1" dur="'+dur+'s" begin="'+begin+'s" repeatCount="'+repeat+'"/>'+
  contents+'</g>';
}
const streamStart=(offset,cycle)=>(offset%cycle)-cycle;
function movingGas(d,type,dur,delay,travel){
 return '<g class="paper-wisp gas-particle" opacity="0">'+
  '<animateMotion path="'+d+'" dur="'+dur+'s" begin="'+delay+'s" rotate="0" calcMode="linear" keyPoints="0;1;1" keyTimes="0;'+travel+';1" repeatCount="indefinite"/>'+
  '<animate attributeName="opacity" values="0;1;1;0;0" keyTimes="0;'+(travel*.12)+';'+(travel*.88)+';'+travel+';1" dur="'+dur+'s" begin="'+delay+'s" repeatCount="indefinite"/>'+
  gasToken(type)+'</g>';
}
function motionWisp(d,type,dur,delay,travel,scale){
 const w=(type==='air'?41:type==='water'?44:42)*scale;
 return '<g class="paper-wisp" opacity="0">'+
  '<animateMotion path="'+d+'" dur="'+dur+'s" begin="'+delay+'s" rotate="auto" calcMode="linear" keyPoints="0;1;1" keyTimes="0;'+travel+';1" repeatCount="indefinite"/>'+
  '<animate attributeName="opacity" values="0;.94;.94;0;0" keyTimes="0;'+(travel*.15)+';'+(travel*.77)+';'+travel+';1" dur="'+dur+'s" begin="'+delay+'s" repeatCount="indefinite"/>'+
  '<g><animateTransform attributeName="transform" type="scale" values=".69;1;.83;.54;.54" keyTimes="0;'+(travel*.27)+';'+(travel*.78)+';'+travel+';1" dur="'+dur+'s" begin="'+delay+'s" repeatCount="indefinite"/>'+
  paperWisp(type,w)+'</g></g>';
}
function flow(d,type='air',quiet=false,dur=2.65,route='',opts={}){
 const {delay=0,travel=.80,count=2,once=false,beats=[0,.19,.47,1.08,1.34]}=opts;
 // The trajectory exists for placement only. No inked path or arrow is rendered.
 let draw='<g class="flow-trace" data-route="'+route+'" pointer-events="none" aria-hidden="true">'+
  '<path d="'+d+'" fill="none" stroke="none" data-direction="'+type+'"/>';
 if(isGas(type)){
  draw+=quiet?'<g data-wisp-at=".65">'+gasToken(type)+'</g>':movingGas(d,type,dur,delay,travel);
 }else if(type==='air'){
  if(quiet){
   [.13,.36,.63,.86].forEach((t,i)=>draw+='<g data-wisp-at="'+t+'">'+airCircle(i)+'</g>');
  }else{
   beats.forEach((beat,i)=>draw+=particle(d,dur,once?delay+beat:streamStart(delay+beat,dur),Math.min(.94,travel+[0,-.045,.025,-.02,.035][i%5]),airCircle(i),'air-particle','auto',once));
  }
 }else if(quiet){
  draw+='<g data-wisp-at=".29" opacity=".60">'+paperWisp(type,25)+'</g>'+
   '<g data-wisp-at=".78" opacity=".97">'+paperWisp(type,36)+'</g>';
 }else{
  for(let i=0;i<count;i++)draw+=motionWisp(d,type,dur,delay+i*dur/count,travel,i===0?1:.82);
 }
 return draw+'</g>';
}
export function placeStillWisps(svg){
 for(const g of svg.querySelectorAll('[data-wisp-at]')){
  const curve=g.parentNode.querySelector('[data-direction]'),len=curve.getTotalLength(),at=len*Number(g.dataset.wispAt);
  const p=curve.getPointAtLength(at),q=curve.getPointAtLength(Math.min(len,at+2));
  const angle=g.querySelector('.gas-token')?0:Math.atan2(q.y-p.y,q.x-p.x)*180/Math.PI;
  g.setAttribute('transform','translate('+p.x+' '+p.y+') rotate('+angle+')');
 }
}
const num=x=>Math.round(x*100)/100;
const diaphragmTop=(t,offset=0)=>{
 const y=num(355+83*t+offset),side=num(436+offset),shoulder=num(344+86*t+offset);
 return 'M265 '+side+' C312 '+num(423+offset)+' 359 '+shoulder+' 450 '+y+
  ' C541 '+shoulder+' 588 '+num(423+offset)+' 635 '+side;
};
const membrane=(t,top,bottom)=>diaphragmTop(t,top)+
 diaphragmTop(t,bottom).replace(/^M/,'L').replace(/^L265 ([.0-9]+) C312 ([.0-9]+) 359 ([.0-9]+) 450 ([.0-9]+) C541 ([.0-9]+) 588 ([.0-9]+) 635 ([.0-9]+)/,
  (_,a,b,c,d,e,f,g)=>'L635 '+g+' C588 '+f+' 541 '+e+' 450 '+d+' C359 '+c+' 312 '+b+' 265 '+a)+'Z';
function diaphragm(t){
 const inside='<defs><clipPath id="muscle-lift"><path data-motion="lift" d="'+membrane(t,12,31)+'"/></clipPath>'+
 '<clipPath id="muscle-face"><path data-motion="face" d="'+membrane(t,0,20)+'"/></clipPath>'+
 '<clipPath id="muscle-fold"><path data-motion="fold" d="'+membrane(t,0,7)+'"/></clipPath>'+
 '<clipPath id="ribs-l"><rect x="0" y="0" width="450" height="550"/></clipPath>'+
 '<clipPath id="ribs-r"><rect x="450" y="0" width="450" height="550"/></clipPath></defs>';
 const texture=edition('diaphragm',248,322,404,167);
 return inside+'<g id="diaphragm-stack" aria-hidden="true">'+
  '<path data-motion="shadow" d="'+membrane(t,16,35)+'" fill="#0a2119" opacity=".8"/>'+
  '<g clip-path="url(#muscle-lift)" class="diaphragm-cut-side">'+texture+'</g>'+
  '<g clip-path="url(#muscle-face)">'+texture+'</g>'+
  '<g clip-path="url(#muscle-fold)" class="diaphragm-fold">'+texture+'</g>'+
  '<path data-motion="rim" d="'+diaphragmTop(t)+'" fill="none" stroke="#ffeeaf" stroke-width="3.5" stroke-linecap="round"/>'+
  '<path data-motion="crease" d="'+diaphragmTop(t,10)+'" fill="none" stroke="#e2f0b6" opacity=".72" stroke-width="1.6" stroke-dasharray="3 7" stroke-linecap="round"/>'+
  '</g>';
}
export function drawBreathing(svg,t){
 const model=svg?.querySelector('#breathing-model');
 if(!model)return;
 const moving=k=>model.querySelector('[data-motion="'+k+'"]');
 const attr=(id,k,v)=>moving(id).setAttribute(k,v);
 attr('lung-stack','transform','translate(450 174) scale('+num(1+.12*t)+' '+num(1+.19*t)+') translate(-450 -174)');
 attr('left-ribs','transform','translate('+num(-22*t)+' '+num(-15*t)+') rotate('+num(5*t)+' 444 229)');
 attr('right-ribs','transform','translate('+num(22*t)+' '+num(-15*t)+') rotate('+num(-5*t)+' 456 229)');
 [['shadow',16,35],['lift',12,31],['face',0,20],['fold',0,7]].forEach(([k,a,b])=>attr(k,'d',membrane(t,a,b)));
 attr('lung-mask','d','M236 123H664V436H635 C588 423 541 '+num(344+86*t)+' 450 '+num(355+83*t)+' C359 '+num(344+86*t)+' 312 423 265 436H236Z');
 attr('rim','d',diaphragmTop(t));attr('crease','d',diaphragmTop(t,10));
 const inhale=model.dataset.breath==='in';
 const active=model.hasAttribute('data-breath');
 attr('dome-reference','d',diaphragmTop(inhale?0:1));
 attr('dome-reference','opacity',num(active?.55*(inhale?t:1-t):0));
 const y=num(362+83*t);
 attr('diaphragm-point','cy',y);
 attr('diaphragm-leader','d','M465 503 Q450 483 450 '+y);

}
function thorax(lang,phase,breath,quiet){
 const active=breath==='in'||breath==='out',on=breath==='in',u=lang==='ms';
 const ribs=edition('ribs',254,218,392,223);
 let s='<g id="breathing-model"'+(active?' data-breath="'+breath+'"':'')+'>';
 s+='<defs><clipPath id="chest-cavity"><path data-motion="lung-mask" d="M236 123H664V436H635 C588 423 541 344 450 355 C359 344 312 423 265 436H236Z"/></clipPath></defs>'+
  '<g clip-path="url(#chest-cavity)"><g data-motion="lung-stack">'+edition('lung-pair',319,173,262,220)+'</g></g>';
 s+='<g class="rib-paper"><g data-motion="left-ribs"><g clip-path="url(#ribs-l)">'+ribs+
   '</g></g><g data-motion="right-ribs"><g clip-path="url(#ribs-r)">'+ribs+'</g></g></g>';
 s+='<path data-motion="dome-reference" d="'+diaphragmTop(0)+'" fill="none" stroke="#ffdf99" stroke-width="2.1" stroke-dasharray="5 7" opacity="0" pointer-events="none"/>';
 s+=diaphragm(0);

 if(active){
  // Each piece takes one continuous trip; the two branches merge on exhale.
  const cycle=3.1, left=on?'M450 154Q450 181 450 212C450 237 425 241 406 265Q397 276 391 291':'M391 291Q397 276 406 265C425 241 450 237 450 212Q450 181 450 154';
  const right=on?'M450 154Q450 181 450 212C450 237 476 241 491 265Q504 277 510 292':'M510 292Q504 277 491 265C476 241 450 237 450 212Q450 181 450 154';
  s+=flow(left,'air',quiet,cycle,on?'inhale-left':'exhale-left',{once:true,travel:on?.68:.76,beats:[0,.25,.66]});
  s+=flow(right,'air',quiet,cycle,on?'inhale-right':'exhale-right',{once:true,travel:on?.71:.74,beats:[.13,.46,.87]});
  s+=print(450,141,u?(on?'UDARA MASUK DI SINI':'UDARA KELUAR DI SINI'):(on?'AIR ENTERS HERE':'AIR LEAVES HERE'),{ink:'#e8f3d5',size:17,ls:1.65});
  s+=print(450,477,u?(on?'MENGECUT · MENDATAR':'MENGENDUR · MELENGKUNG'):(on?'CONTRACTS · FLATTENS':'RELAXES · DOMES UP'),{ink:'#ffe5ac',size:20,ls:.4});
 }
 const liveTag=tag('diaphragm',lang,454,492,450,362,'cool',true)
  .replace('<path d="M450 362Q450 493 454 493"','<path data-motion="diaphragm-leader" d="M465 503Q450 483 450 362"')
  .replace('<ellipse cx="450" cy="362"','<ellipse data-motion="diaphragm-point" cx="450" cy="362"');
 return s+tag('ribs',lang,285,251,319,281,'cream',true)+tag('lungs',lang,604,194,543,279,'red',true)+liveTag+
  (phase==='action'?hot(449,373,lang):'')+'</g>';
}
function airway(lang,phase,quiet){
 const on=phase==='after'||phase==='done';
 let s=edition('airway',308,64,284,426);
 if(on){
  const stem='M338 158Q357 150 374 147Q400 140 431 148Q449 158 449 186L449 294';
  s+=flow(stem+'Q467 302 489 317Q514 331 520 362Q531 388 548 405','air',quiet,4.2,'nose-to-right-bronchus',{travel:.69,beats:[0,.31,.70,1.06]});
  s+=flow(stem+'Q432 306 413 315Q390 329 387 355Q376 380 359 396','air',quiet,4.2,'nose-to-left-bronchus',{travel:.71,beats:[.15,.52,.94]});
 }
 s+=tag('nose',lang,336,100,416,141);
 if(phase!=='before')s+=tag('trachea',lang,550,215,449,249,'cool');
 if(on){
  s+=tag('bronchus',lang,330,277,430,308,'cool')+tag('bronchiole',lang,563,362,539,392,'cool');
  // Tiny air sacs are an enlarged teaching inset, not a macrostructure in the illustration.
  s+=line('M550 411Q571 425 595 429','#fbe1ac',1.8,'stroke-dasharray="4 4"')+
    '<defs><clipPath id="air-sac-preview"><circle cx="614" cy="429" r="20"/></clipPath></defs>'+
    '<g clip-path="url(#air-sac-preview)">'+edition('alveolus',594,408,40,43)+'</g>'+E(614,429,21,21,'none','#fbe1ac',1.4)+
    tag('alveoli',lang,566,454,614,429,'red');
 }
 return s+(phase==='action'?hot(449,246,lang):'')
}
// The artwork is an ImageGen cut-paper cutaway. The two diffusion paths
// remain separate SVG overlays, with opposite directions across the shared wall.
function exchange(lang,phase,quiet){
 const on=phase==='after'||phase==='done';
 let s='<g class="exchange-cutaway">'+edition('alveolus',226,58,448,479);
 s+=tag('alveoli',lang,542,112,474,264,'cream',true);
 if(on){
  s+=flow('M355 446C365 426 375 416 381 397S390 366 380 344','c',quiet,2.65,'capillary-to-alveolar-air');
  s+=flow('M518 343C503 368 507 391 511 412Q516 433 535 453','o',quiet,2.65,'alveolar-air-to-capillary',{delay:.28});
  s+=tag('co2',lang,349,289,359,336,'red',true)+tag('o2',lang,548,289,538,337,'cool',true);
 }
 s+=tag('wall',lang,553,214,569,389,'cream',true);
 s+=tag('capillary',lang,450,517,462,478,'cool',true);
 return s+(phase==='action'?hot(453,335,lang):'')+'</g>';
}
function tissue(lang,phase,quiet){
 const on=phase==='after'||phase==='done';
 let s=edition('tissues',230,139,440,322);
 if(on){
  s+=flow('M358 405C363 382 367 365 362 345Q357 326 365 309','o',quiet,2.65,'red-cell-to-body-cell');
  s+=flow('M505 286C495 312 503 341 512 362Q520 377 528 385','c',quiet,2.65,'body-cell-to-plasma',{delay:.25});
  s+=tag('bicarbonate',lang,573,464,551,389,'red',true)+tag('tissues',lang,566,168,574,229,'cool',true);
 }
 s+=tag('hb',lang,332,436,309,411,'cool',true);
 return s+(phase==='action'?hot(430,342,lang):'')
}
const specimenFrames={insect:[250,184,400,225],fish:[250,194,400,200],frog:[250,183,400,225]};
const specimen=(name,[x,y,w,h]=specimenFrames[name])=>
 '<image class="animal-cutout" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" preserveAspectRatio="none" href="./assets/'+name+'-cutout.webp?v=paper-animals-1" style="filter:drop-shadow(0 3px 3px #081c1666)" pointer-events="none" aria-hidden="true"/>';
function compare(lang,phase,selected,quiet){
 let s='';
 if(!selected){
  for(const [x,y,name] of [[225,194,'insect'],[390,232,'fish'],[555,194,'frog']]){
   const interactive=phase==='action',title=animals[name][lang][0];
   if(interactive)s+='<g class="svg-action specimen" tabindex="0" role="button" data-animal-art="'+name+'" aria-label="'+esc(title)+'">';
   s+=specimen(name,[x,y+21,125,72])+print(x+62.5,y+118,title,{size:20,ink:'#f6e4b4',ls:.15});
   if(interactive)s+='<rect class="specimen-target" x="'+x+'" y="'+y+'" width="125" height="136" rx="11" fill="transparent" stroke="transparent"/></g>';
  }
  return s;
 }
 s+=specimen(selected);
 if(selected==='insect'){
  s+=flow('M355 359L367 329Q372 311 388 310Q411 308 420 282','air',quiet,2.6,'air-through-spiracle');
  s+=tag('spiracle',lang,310,419,367,329,'cool',true)+tag('tracheole',lang,576,192,420,282,'cool',true);
 }
 if(selected==='fish'){
  s+=flow('M638 303C611 304 590 303 566 301Q553 300 541 293','water',quiet,2.5,'water-mouth-to-gills')+ print(444,472,lang==='ms'?'AIR MENGALIR KE INSANG':'WATER FLOWS OVER THE GILLS',{ink:'#bde7f3',size:16,ls:.35});
  s+=tag('gill',lang,566,394,542,316,'cool',true)+tag('lamella',lang,534,165,530,280,'red',true);
 }
 if(selected==='frog'){
  s+=flow('M358 236Q388 242 415 265','o',quiet,2.65,'oxygen-through-moist-skin');
  s+=tag('skin',lang,352,182,420,274,'cool',true)+tag('frogLung',lang,574,391,492,299,'red',true);
 }
 return s;
}
export function markup({index,language,phase,animal,breath,quiet,narrow}){
 const draw=[()=>airway(language,phase,quiet),()=>thorax(language,phase,breath,quiet),()=>exchange(language,phase,quiet),()=>tissue(language,phase,quiet),()=>compare(language,phase,animal,quiet)];
 const mobileBoxes=['258 41 384 482','197 104 506 445','218 46 464 517','207 101 486 405','201 125 498 385'];
 const desktopBoxes=['166 43 568 492','110 90 680 458','94 44 712 519','113 91 674 417','105 115 690 395'];
 const vb=(narrow?mobileBoxes:desktopBoxes)[index];
 return '<svg xmlns="http://www.w3.org/2000/svg" id="diorama" viewBox="'+vb+'" role="group" aria-label="'+esc(ui[language].diagram)+'">'+defs()+draw[index]()+'</svg>';
}
