import {labels,animals,ui} from './story.js?v=breath-1';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const strings={ms:{airspace:'UDARA ALVEOLUS',blood:'KAPILARI DARAH',lower:'TEKANAN TURUN',higher:'TEKANAN NAIK',volumeUp:'RUANG MEMBESAR',volumeDown:'RUANG MENGECIL',cells:'TISU BADAN',plasma:'PLASMA',thin:'DINDING NIPIS',outside:'UDARA LUAR'},en:{airspace:'ALVEOLAR AIR',blood:'BLOOD CAPILLARY',lower:'PRESSURE FALLS',higher:'PRESSURE RISES',volumeUp:'CHEST EXPANDS',volumeDown:'CHEST SHRINKS',cells:'BODY TISSUE',plasma:'PLASMA',thin:'THIN WALL',outside:'OUTSIDE AIR'}};
const defs=()=>'<defs>'+
 '<marker id="arr-air" markerWidth="15" markerHeight="13" refX="12" refY="6" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0 14 6 0 12 4 6Z" fill="#d8edc1"/></marker>'+
 '<marker id="arr-o" markerWidth="14" markerHeight="13" refX="11" refY="6" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0 13 6 0 12 4 6Z" fill="#bafdcc"/></marker>'+
 '<marker id="arr-c" markerWidth="14" markerHeight="13" refX="11" refY="6" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0 13 6 0 12 4 6Z" fill="#ffd2a2"/></marker></defs>';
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
function flow(d,type='air',quiet=false,dur=2.2,arrow=null){
 const strong=!!arrow;
 const col=type==='o'?'#bafdcc':type==='c'?'#ffd2a2':'#d8edc1';
 let s=line(d,strong?'#623f38':'#173a44a9',strong?13:9)+line(d,col,strong?9:3.8,strong?'data-direction="'+type+'"':'marker-end="url(#arr-'+type+')"');
 if(!quiet)for(let i=0;i<3;i++)s+='<circle r="'+(strong?3.7:5.6)+'" fill="'+col+'" stroke="#264544" stroke-width="1.6"><animateMotion path="'+d+'" dur="'+dur+'s" begin="-'+(i*dur/3).toFixed(2)+'s" repeatCount="indefinite"/></circle>';
 if(strong){
  const [x,y,angle]=arrow;
  s+='<path data-arrowhead="'+type+'" d="M0 0-21-11-17 0-21 11Z" fill="'+col+'" stroke="#623f38" stroke-width="1.6" stroke-linejoin="round" transform="translate('+x+' '+y+') rotate('+angle+')"/>';
 }
 return s;
}
const num=x=>Math.round(x*100)/100;
const artFile=(name)=>'./assets/'+name+'-imagegen.webp?v=layers-1';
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
 attr('dome-reference','opacity',num(.67*t));
 const y=num(362+83*t);
 attr('diaphragm-point','cy',y);
 attr('diaphragm-leader','d','M465 503 Q450 483 450 '+y);
 attr('move-arrow','opacity',num(.94*t));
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
 s+='<path data-motion="move-arrow" d="M450 377L450 422" stroke="#ffeab1" stroke-width="3.5" stroke-linecap="round" marker-end="url(#arr-air)" opacity="0" pointer-events="none"/>';
 if(active){
  s+=flow(on?'M450 152L450 223Q453 231 472 243L492 268':'M492 268L472 243Q453 231 450 223L450 152','air',quiet,2.25);
  s+=print(450,141,u?(on?'UDARA MASUK':'UDARA KELUAR'):(on?'AIR IN':'AIR OUT'),{ink:'#e8f3d5',size:17,ls:1.65});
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
 if(on)s+=flow('M386 146Q420 140 437 154Q450 166 449 192L449 293Q468 302 490 321Q514 340 525 369Q535 398 550 411','air',quiet,3.4);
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
  s+=flow('M368 462Q390 432 394 407Q401 376 392 345','c',quiet,2.35,[392,345,-106]);
  s+=flow('M534 340Q516 375 520 407Q521 439 540 454','o',quiet,2.55,[540,454,49]);
  s+=tag('co2',lang,349,289,392,345,'red',true)+tag('o2',lang,548,289,534,340,'cool',true);
 }
 s+=tag('wall',lang,553,214,569,389,'cream',true);
 s+=tag('capillary',lang,450,517,462,478,'cool',true);
 return s+(phase==='action'?hot(453,335,lang):'')+'</g>';
}
function tissue(lang,phase,quiet){
 const on=phase==='after'||phase==='done';
 let s=edition('tissues',230,139,440,322);
 if(on){
  s+=flow('M376 378Q389 342 394 314L405 271','o',quiet,2.46,[405,271,-75]);
  s+=flow('M521 270Q517 311 523 344L536 380','c',quiet,2.3,[536,380,68]);
  s+=tag('bicarbonate',lang,573,464,561,379,'red',true)+tag('tissues',lang,566,168,574,229,'cool',true);
 }
 s+=tag('hb',lang,332,436,321,383,'cool',true);
 return s+(phase==='action'?hot(430,342,lang):'')
}
const specimenFrames={insect:[250,184,400,225],fish:[250,194,400,200],frog:[250,183,400,225]};
const specimen=(name,frame=specimenFrames[name])=>edition(name,...frame);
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
  s+=flow('M355 359L367 329Q372 311 388 310Q411 308 420 282','air',quiet,2.6);
  s+=tag('spiracle',lang,310,419,367,329,'cool',true)+tag('tracheole',lang,576,192,420,282,'cool',true);
 }
 if(selected==='fish'){
  s+=flow('M637 304Q605 302 576 300L534 297','air',quiet,2.5);
  s+=tag('gill',lang,566,394,542,316,'cool',true)+tag('lamella',lang,534,165,530,280,'red',true);
 }
 if(selected==='frog'){
  s+=flow('M365 237Q399 249 420 274','air',quiet,2.45);
  s+=tag('skin',lang,352,197,420,274,'cool',true)+tag('frogLung',lang,574,391,492,299,'red',true);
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
