import {labels,animals,ui} from './story.js?v=breath-1';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const strings={ms:{airspace:'UDARA ALVEOLUS',blood:'KAPILARI DARAH',lower:'TEKANAN TURUN',higher:'TEKANAN NAIK',volumeUp:'RUANG MEMBESAR',volumeDown:'RUANG MENGECIL',cells:'TISU BADAN',plasma:'PLASMA',thin:'DINDING NIPIS',outside:'UDARA LUAR'},en:{airspace:'ALVEOLAR AIR',blood:'BLOOD CAPILLARY',lower:'PRESSURE FALLS',higher:'PRESSURE RISES',volumeUp:'CHEST EXPANDS',volumeDown:'CHEST SHRINKS',cells:'BODY TISSUE',plasma:'PLASMA',thin:'THIN WALL',outside:'OUTSIDE AIR'}};
const defs=()=>{
 const gs=(id,a,b,c)=>'<linearGradient id="'+id+'" x2=".68" y2="1"><stop stop-color="'+a+'"/><stop offset=".56" stop-color="'+b+'"/><stop offset="1" stop-color="'+c+'"/></linearGradient>';
 return '<defs>'+gs('salmon','#ffc9a9','#d58a7e','#9c5d75')+gs('malachite','#b7e1bf','#73a892','#4b746d')+gs('ivory','#fff0d0','#e0c6a0','#a99477')+gs('tissue','#e3a9ad','#ad777d','#795e79')+gs('blue','#b9d1dc','#789cae','#456778')+gs('garnet','#f6b797','#cf7776','#8d5366')+gs('midnight','#49726b','#2b534f','#1b373e')+gs('air-paper','#fce3bb','#e9ba8d','#c17c65')+gs('sac-paper','#ffcb9f','#db967f','#a45e68')+gs('cap-paper','#c57570','#a85059','#783941')+
 '<linearGradient id="vessel" x1="0" x2="1" y2="0"><stop stop-color="#65869e"/><stop offset=".4" stop-color="#8694a8"/><stop offset=".76" stop-color="#c87977"/><stop offset="1" stop-color="#ad5d65"/></linearGradient>'+
 '<linearGradient id="tissueVessel" x1="0" x2="1" y2="0"><stop stop-color="#d47b72"/><stop offset=".4" stop-color="#b77783"/><stop offset=".78" stop-color="#688598"/><stop offset="1" stop-color="#637c99"/></linearGradient>'+
 '<pattern id="fiber" width="14" height="13" patternUnits="userSpaceOnUse"><path d="M3 1l3 2m4 6 2-2m-10 3 2 1" fill="none" stroke="#f9e4ca" stroke-width=".7" stroke-opacity=".32"/></pattern>'+
 '<pattern id="grid" width="17" height="17" patternUnits="userSpaceOnUse"><path d="M17 0H0V17" fill="none" stroke="#c1dfc4" stroke-width=".63" opacity=".2"/></pattern>'+
 '<radialGradient id="gridLight" cx="50%" cy="54%" r="56%"><stop stop-color="white"/><stop offset=".65" stop-color="#8a8a8a"/><stop offset="1" stop-color="black"/></radialGradient><mask id="gridMask" maskUnits="userSpaceOnUse" x="0" y="0" width="900" height="560"><rect width="900" height="560" fill="url(#gridLight)"/></mask>'+
 '<filter id="lift" x="-.3" y="-.3" width="1.6" height="1.8"><feDropShadow dx="1" dy="6" stdDeviation="4" flood-color="#152727" flood-opacity=".65"/></filter>'+
 '<marker id="arr-air" markerWidth="12" markerHeight="11" refX="9" refY="5" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0 11 5 0 10 3 5Z" fill="#d8edc1"/></marker>'+
 '<marker id="arr-o" markerWidth="14" markerHeight="13" refX="11" refY="6" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0 13 6 0 12 4 6Z" fill="#bafdcc"/></marker>'+
 '<marker id="arr-c" markerWidth="14" markerHeight="13" refX="11" refY="6" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0 13 6 0 12 4 6Z" fill="#ffd2a2"/></marker></defs>';
};
const path=(p,fill,edge='#e1ccaa',w=1.7)=>'<path d="'+p+'" fill="'+fill+'" stroke="'+edge+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round"/>';
const line=(p,ink,w=2,extra='')=>'<path d="'+p+'" fill="none" stroke="'+ink+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round" '+extra+'/>';
const E=(x,y,rx,ry,col,edge='none',sw=1)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+col+'" stroke="'+edge+'" stroke-width="'+sw+'"/>';
const print=(x,y,t,{ink='#f7e5bf',size=15,ls=1.5,anchor='middle'}={})=>'<text x="'+x+'" y="'+y+'" text-anchor="'+anchor+'" fill="'+ink+'" font-family="ui-monospace,monospace" font-size="'+size+'" font-weight="750" letter-spacing="'+ls+'">'+esc(t)+'</text>';
const sheet=(d,col,edge='#f0d8b3',offset=6)=>'<g>'+path(d,'#243b3c88','none').replace('<path ','<path transform="translate(3 '+(offset+4)+')" ')+path(d,'#705e61','#827973',1.1).replace('<path ','<path transform="translate(1 '+offset+')" ')+path(d,col,edge,2)+'</g>';
const plank=()=>{
 let s=E(457,492,277,31,'#162b3295');
 const ps='M179 443 309 408 583 405 722 448 693 485 212 485Z';
 s+=path(ps,'#65584d','#826e57',1.5).replace('<path ','<path transform="translate(1 12)" ');
 s+=path(ps,'#a08664','#bca07c',2).replace('<path ','<path transform="translate(1 6)" ');
 s+=path(ps,'url(#ivory)','#ffdfac',2)+path(ps,'url(#fiber)','none');
 s+=line('M179 443 306 451 453 437 581 451 722 448M453 437v43','#9b81668f',1.4,'stroke-dasharray="4 4"');
 for(let a=0;a<30;a++)s+=line('M'+(220+15.4*a)+' 487v7','#c7a98280',.8);
 return s;
};
const back=()=>'<rect width="900" height="560" fill="url(#grid)" opacity=".42" mask="url(#gridMask)"/>'+E(454,300,299,189,'#80baab11')+E(454,300,218,173,'#80baab34')+
 line('M180 324Q450 166 721 324M196 337Q450 196 705 337M239 197h18m-9-9v18M652 180h20m-10-10v20','#d9ecd35c',1.2)+plank();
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
const surfaceLeft='M424 241C406 205 376 206 353 222L324 256C301 285 281 329 282 367C282 399 304 416 333 416C369 419 400 413 425 392C412 374 409 351 414 320C417 299 432 277 424 241Z';
const surfaceRight='M480 237C501 207 529 207 554 222C592 243 614 277 629 309C649 353 649 393 621 410C595 424 550 417 513 405C485 396 473 383 473 361C479 342 488 329 488 311C485 290 467 262 480 237Z';
function lungs(){
 const l=surfaceLeft,r=surfaceRight;
 const facets=['M366 230Q323 251 300 319L295 344Q332 291 372 278Z','M332 395Q363 397 398 371Q412 346 414 312Q388 342 359 357Z','M491 239Q529 215 566 244Q600 268 611 299Q581 275 554 269Z','M485 361Q524 385 579 373Q612 369 637 346Q640 391 617 407Q552 428 485 380Z'];
 return '<g class="live-lungs">'+sheet(l,'url(#salmon)')+sheet(r,'url(#salmon)')+
 path(facets[0],'#f5ae98','none')+path(facets[1],'#c27780','none')+path(facets[2],'#efae9a','none')+path(facets[3],'#b46d79','none')+
 path(l,'url(#fiber)','none')+path(r,'url(#fiber)','none')+
 line('M292 346Q332 337 363 308Q392 283 419 282M490 295Q532 301 567 328Q604 354 638 342M492 352Q536 358 567 375Q594 387 624 378','#f4b8a298',3)+
 line('M305 369Q315 393 354 392M599 279Q619 301 627 329','#fff0c688',1.8)+'</g>';
}
function tubes(){
 const brush=[
  'M451 147L451 227Q455 246 465 252L488 261 517 285 540 322',
  'M451 226Q445 246 434 256L405 270 373 291 351 319',
  'M404 270Q389 268 375 254L363 244',
  'M404 273Q397 289 395 311L384 336','M373 291l-32 7-14 17','M372 292q-8 25-5 50l-11 23',
  'M514 283q15-6 26-19l6-16','M516 286q14 21 11 45l-8 19','M537 315q16-6 36 1l14 15',
  'M540 322q12 16 22 27l8 17','M521 331l-27 9-6 13','M353 319q-17 7-27 30'];
 let s='<g>';
 for(let j=0;j<brush.length;j++){
  const thick=j<2?19:j<4?10:7;
  s+=line(brush[j],'#70515d',thick+4.5)+line(brush[j],j<2?'#edc49a':'#e8a88d',thick)+line(brush[j],'#ffe2bba1',Math.max(1.2,thick/6));
 }
 for(let y=153;y<=223;y+=8)s+=line('M443 '+y+'Q452 '+(y+4)+' 459 '+y,'#996b66',2.05);
 for(const [x,y] of [[356,365],[570,366],[518,350],[585,332],[328,315],[361,244],[383,336]]){
  s+=E(x,y,6.6,5.2,'#f2b599','#ffe0b1',1.05)+E(x+5,y+3,5.7,4.8,'#e1a590','#ffe0b1',1);
 }
 return s+'</g>';
}
function profile(){
 const d='M475 58Q452 49 434 63Q418 74 418 93L403 110Q397 117 414 121L416 135Q420 145 436 145L437 170H476L471 139Q489 114 490 91Q491 74 475 58Z';
 return '<g>'+sheet(d,'url(#ivory)','#ffdead',5)+path('M417 99Q436 87 449 102L455 124L453 152H442L441 123Q433 118 415 119Z','url(#blue)','#c5d6cc',1.4)+line('M419 106Q433 100 444 108M427 116q12-3 17 6','#f0e7c6',1.5)+line('M466 76Q480 87 474 104','#af947a78',1.8)+'</g>';
}
function thorax(lang,phase,breath,quiet){
 let s='';
 s+=sheet('M411 154C397 157 396 170 395 178Q332 185 302 213Q266 252 245 363L249 451 650 451Q654 413 650 362Q644 286 610 229Q582 186 513 180Q504 166 494 155Z','url(#midnight)','#82ab93',7);
 const ribsLeft='M426 193Q383 184 350 210Q326 229 313 263M424 219Q364 201 327 242Q306 263 299 293M419 245Q357 226 317 270Q295 291 287 324M411 274Q351 254 312 299Q290 318 280 354M407 300Q351 281 306 324Q285 347 275 381M403 327Q344 309 302 351Q282 369 277 404';
 const ribsRight='M476 192Q503 185 550 208Q580 228 597 259M478 218Q536 205 570 235Q592 258 610 289M481 246Q530 228 581 263Q603 287 620 323M485 274Q540 255 591 290Q613 313 626 354M486 300Q545 283 602 316Q623 336 633 384M484 327Q551 315 603 346Q629 374 633 405';
 s+='<g class="rib-cage" opacity=".81">'+line(ribsLeft,'#183a3db7',16)+line(ribsRight,'#183a3db7',16)+line(ribsLeft,'#dac09b',10)+line(ribsRight,'#dac09b',10)+line(ribsLeft,'#f3d9b588',2.7)+line(ribsRight,'#f3d9b588',2.7)+'</g>';
 s+=lungs()+tubes()+profile();
 const dia='M267 432Q302 407 357 397Q414 379 449 386Q495 386 539 397Q601 405 638 428L635 449Q602 427 551 421Q489 409 450 408Q402 407 350 420Q303 431 271 454Z';
 s+='<g class="live-diaphragm">'+sheet(dia,'url(#malachite)','#d6dfab',4)+line('M280 431Q366 390 448 392Q546 393 621 429','#e2f0b67f',2)+'</g>';
 if(breath==='in'||breath==='out'){
  const d=breath==='in'?'M418 112Q451 93 451 137L451 218Q457 253 503 272L540 323':'M540 323L503 272Q457 253 451 218L451 137Q451 93 410 112';
  s+=flow(d,'air',quiet,2.8);
 }
 const z=strings[lang];
 if(breath==='in'||breath==='out'){
  s+=print(303,172,breath==='in'?z.volumeUp:z.volumeDown,{ink:'#dcf4d0',size:12,ls:1});
  s+=print(596,172,breath==='in'?z.lower:z.higher,{ink:'#f4ddb1',size:12,ls:1});
 }
 return s+tag('ribs',lang,253,260,317,280)+tag('lungs',lang,641,286,605,344,'red')+tag('diaphragm',lang,454,463,451,breath==='in'?450:412,'cool')+(phase==='action'?hot(448,421,lang):'')
}
function airway(lang,phase,quiet){
 let s=sheet('M392 162Q332 176 301 231Q272 280 254 378Q267 437 328 445H578Q650 444 653 394Q646 292 613 233Q574 172 515 162Z','url(#midnight)','#78a88d',9);
 s+=lungs()+tubes()+profile();
 if(phase==='after'||phase==='done')s+=flow('M403 113Q429 101 447 122Q451 139 451 170L451 226Q456 245 489 262Q520 287 538 325L569 367','air',quiet,3.4);
 s+=tag('nose',lang,467,83,436,111);
 if(phase!=='before')s+=tag('trachea',lang,331,172,449,208,'cool');
 if(phase==='after'||phase==='done'){
  s+=tag('bronchus',lang,621,192,487,263,'cool')+tag('bronchiole',lang,251,309,371,292,'cool')+tag('alveoli',lang,629,411,573,367,'red');
 }
 return s+(phase==='action'?hot(451,213,lang):'')
}
function sac(cx,cy,rx,ry,sheer=false){
 let d='M'+(cx-rx)+' '+cy+'C'+(cx-rx-7)+' '+(cy-ry*.79)+' '+(cx-rx*.64)+' '+(cy-ry-9)+' '+(cx-4)+' '+(cy-ry+2)+'C'+(cx+rx*.65)+' '+(cy-ry-6)+' '+(cx+rx+8)+' '+(cy-ry*.6)+' '+(cx+rx)+' '+cy+'C'+(cx+rx+4)+' '+(cy+ry*.76)+' '+(cx+rx*.42)+' '+(cy+ry+4)+' '+cx+' '+(cy+ry)+'C'+(cx-rx*.62)+' '+(cy+ry+2)+' '+(cx-rx-8)+' '+(cy+ry*.48)+' '+(cx-rx)+' '+cy+'Z';
 return sheet(d,sheer?'url(#midnight)':'url(#salmon)',sheer?'#ffe4b8':'#f6d3a9',sheer?8:4)+path(d,'url(#fiber)','none')+
 line('M'+(cx-rx*.7)+' '+(cy-ry*.31)+'Q'+(cx-rx*.53)+' '+(cy-ry*.87)+' '+(cx+rx*.21)+' '+(cy-ry*.79),sheer?'#bde1b385':'#fff0cb88',3.1)
}
function cell(x,y,theta,w=18){
 return '<g transform="translate('+x+' '+y+') rotate('+theta+')">'+E(1,4,w+3,w*.48,'#573c4e88')+E(0,0,w,w*.56,'url(#garnet)','#f5c5a2',1.2)+E(0,-1,w*.49,w*.25,'#934f65','#edb392',.8)+line('M-'+w*.68+' -2Q0 -8 '+w*.54+' -5','#ffd5acab',1.3)+'</g>'
}
function capillary(d,gradient){
 return line(d,'#254052',56)+line(d,gradient,48)+line(d,'#f4ccb978',3.6,'transform="translate(0 -20)"')+line(d,'#f0c8b488',2.4,'transform="translate(0 20)"');
}
// The colours and depth follow the ImageGen design study; all labels and
// diffusion paths remain vector definitions reviewed for teaching accuracy.
function exchange(lang,phase,quiet){
 const z=strings[lang],on=phase==='after'||phase==='done';
 const outer='M413 88Q452 66 493 88L484 159C494 197 577 183 613 236C656 301 644 354 589 382C540 405 490 382 453 386C407 390 350 407 306 375C251 337 263 270 299 227C329 191 410 195 423 159Z';
 const air='M429 94Q454 81 478 94L471 163C487 210 556 196 598 245C628 281 632 341 584 363C535 386 484 366 453 370C404 374 350 390 315 358C278 327 286 269 313 239C342 207 412 213 438 164Z';
 const cap='M210 388Q271 352 325 371Q377 391 453 378Q529 365 586 368Q636 371 696 346L698 416Q646 450 585 442Q503 429 453 449Q379 469 315 443Q265 424 211 454Z';
 let s='<g class="exchange-cutaway">';
 s+=sac(326,257,70,83)+sac(580,257,73,76)+sac(319,322,77,68)+sac(595,321,68,71);
 s+=sheet(outer,'url(#sac-paper)','#f6d3a9',9)+path(air,'url(#air-paper)','#fdebca',2.6)+path(air,'url(#fiber)','none');
 s+=line('M427 92Q445 95 440 138M474 100Q466 132 469 158M318 348C291 328 294 278 324 246','#fff0c991',3);
 s+=sheet(cap,'url(#cap-paper)','#ffc7a2',8)+path(cap,'url(#fiber)','none');
 s+=line('M217 395Q273 367 323 382Q378 403 453 389Q527 376 587 378Q642 382 689 358','#ffbfa9',2);
 s+=cell(251,408,9,21)+cell(314,406,19,25)+cell(371,429,3,23)+cell(442,422,-11,27)+cell(512,409,-8,24)+cell(580,406,7,26)+cell(649,402,-18,23);
 s+=line('M340 373Q378 387 424 378T510 373Q542 365 579 373','#ffecba',3)+line('M340 378Q378 392 424 383T510 378Q542 370 579 378','#f19f89',2);
 s+=print(454,255,z.airspace,{size:21,ink:'#542f32',ls:1.1});
 if(on){
  s+=flow('M365 427Q367 393 363 367L354 314','c',quiet,2.35,[354,314,-100]);
  s+=flow('M540 315Q531 352 532 381L536 418','o',quiet,2.55,[536,418,84]);
  s+=tag('co2',lang,345,257,354,314,'red',true)+tag('o2',lang,548,257,540,315,'cool',true);
 }
 s+=tag('wall',lang,582,148,564,368,'cream',true)+tag('capillary',lang,454,476,446,436,'cool',true);
 return s+(phase==='action'?hot(455,317,lang):'')+'</g>';
}
function tile(x,y,r,rot=0){
 let p=[];for(let i=0;i<6;i++){const a=rot+i*Math.PI/3;p.push([x+r*Math.cos(a),y+r*Math.sin(a)])}
 const d='M'+p.map(q=>q.map(v=>v.toFixed(1)).join(' ')).join('L')+'Z';
 return sheet(d,'url(#tissue)','#e4bca5',4)+path(d,'url(#fiber)','none')+E(x,y,r*.38,r*.31,'#7d5877','#f5c0a3',1.5)+E(x-3,y-2,r*.14,r*.1,'#e7a6a1')
}
function tissue(lang,phase,quiet){
 const z=strings[lang],on=phase==='after'||phase==='done';
 let s='';
 s+=sheet('M254 205 324 160H571L643 209 631 298 587 324 309 325 262 301Z','url(#midnight)','#91c9a3',6);
 s+=tile(325,233,43,.51)+tile(395,200,40,.49)+tile(460,229,43,.52)+tile(535,198,38,.52)+tile(598,232,40,.52)+tile(391,275,40,.51)+tile(527,274,41,.49);
 s+=print(449,141,z.cells,{size:15,ink:'#f3ddb1',ls:1.65});
 s+=capillary('M227 350Q300 353 364 380Q419 402 464 386Q543 356 674 364','url(#tissueVessel)');
 s+=cell(262,352,6,19)+cell(319,364,12,17)+cell(388,386,10,21)+cell(453,387,-15,19)+cell(530,369,-8,20)+cell(601,365,3,18)+cell(659,364,-3,16);
 s+=print(614,439,z.plasma,{ink:'#3f5f55',size:12});
 if(on){
  s+=flow('M390 378Q399 340 406 315L409 282','o',quiet,2.46)+flow('M521 279Q527 312 516 335L511 363','c',quiet,2.3);
  s+=tag('bicarbonate',lang,626,401,561,370,'red')+tag('tissues',lang,621,183,580,245,'cool');
 }
 s+=tag('hb',lang,267,403,313,364,'cool');
 return s+(phase==='action'?hot(401,354,lang):'')
}
function insect(x,y,k,expanded=false,quiet=false){
 const d='M-112 10Q-100-55-56-59Q-26-70 19-62Q58-69 96-46Q127-24 124 13Q121 50 92 55L54 40Q33 65 6 48Q-20 54-41 36Q-73 52-103 37Z';
 let s='<g transform="translate('+x+' '+y+') scale('+k+')">';
 s+=E(4,82,119,18,'#1f292c88')+line('M-87-23Q-107-80-135-71M-88-16Q-112-56-143-42','#e8d3a4',5);
 s+=line('M-42 18-65 73-101 78M13 22 9 71-20 83M64 12l32 52 37 7M5 16-17 57-57 55M61 16l20 41 32 9','#263d3e',15)+line('M-42 18-65 73-101 78M13 22 9 71-20 83M64 12l32 52 37 7M5 16-17 57-57 55M61 16l20 41 32 9','#9f9b6d',9);
 s+=sheet(d,'url(#malachite)','#e4d9ad',6)+path('M-106 0Q-90-39-63-44Q-39-49-24-33L-37 20Q-65 38-103 25Z','#a8b78c','#d6cf9a',1.8);
 s+=path('M-27-37Q17-72 54-46L99-27Q108-9 112 16L52 30 5 15Z','#92c49c','#c5dcaa',1.5);
 s+=E(-75,-18,11,14,'#263d3c','#eee0aa',1.5)+E(-79,-23,3,3,'#e7e7b0');
 for(let t=-15;t<=93;t+=26)s+=E(t,24+Math.sin(t*.08)*5,5.4,4,'#223d3e','#e5dfa3',1.4);
 if(expanded){
  s+=line('M-15 27Q-19 2 0-9Q39-5 65-14L102-19M12-8q-6-17-25-22M26-9 18 19M45-10l2-24 19-3M61-13l12 32m7-35 9 20m7-25 12-9','#1f5553',8);
  s+=line('M-15 27Q-19 2 0-9Q39-5 65-14L102-19M12-8q-6-17-25-22M26-9 18 19M45-10l2-24 19-3M61-13l12 32m7-25 9 20m7-25 12-9','#f6dea4',4);
  s+=flow('M-33 35-15 26Q-19 2 0-9Q39-5 65-14L102-19','air',quiet,2.7);
 }
 return s+'</g>'
}
function fish(x,y,k,expanded=false,quiet=false){
 const d='M-127 11Q-93-49-23-57Q44-67 98-31L137-61 134-16 148 26 115 19 98 16Q44 58-16 58Q-91 55-127 24Z';
 let s='<g transform="translate('+x+' '+y+') scale('+k+')">';
 s+=E(17,70,135,14,'#1f292c88')+sheet('M-23-44 9-88 43-85 66-34Z','url(#blue)','#cfdeb2',4);
 s+=sheet(d,'url(#blue)','#e0e5c0',6)+path('M-116 14Q-62-9-11 7Q48 37 98 16Q48 52-4 57Q-91 56-123 22Z','#65859c','none');
 s+=E(-93,1,8.5,10,'#2e494d','#f7e5b8',1.4)+E(-95,-1,2.1,2.4,'#f5e5bd');
 s+=line('M-125 16-114 14M-65-27Q-44 5-67 40M-18-20Q10-8 25 13M17-26q45 4 61 16','#bad7c9',2.9);
 if(expanded){
  s+=path('M-65-27Q-26-35-17 14Q-25 43-66 39Q-43 4-65-27Z','url(#garnet)','#f5b89c',1.6);
  for(let i=0;i<6;i++){
   const xx=-58+i*6.3;
   s+=line('M'+xx+' -21q17 23 -3 46','#8d4b64',3.8)+line('M'+(xx+2)+' -19q17 23 -3 42','#ffe2af',1.8);
  }
  s+=flow('M-140 15Q-108 31-85 18Q-55 9-31 4L-12 0','air',quiet,2.5)
 }
 return s+'</g>'
}
function frog(x,y,k,expanded=false,quiet=false){
 const d='M-117 21Q-117-20-89-38Q-84-65-59-58Q-44-68-17-51Q31-65 64-42Q111-34 127 11Q129 38 101 48L-75 53Q-119 57-117 21Z';
 let s='<g transform="translate('+x+' '+y+') scale('+k+')">';
 s+=E(15,76,122,17,'#1e303188')+
 sheet('M56 19Q113-17 134 1Q143 17 118 40L137 55 105 58 66 52Zm-97 8-31 42-25 3-10-11 23-8 20-45Z','url(#malachite)','#c1dca4',3)+
 sheet(d,'url(#malachite)','#d7dfae',6)+path('M-116 20Q-80 14-34 26Q19 47 50 25Q92-9 120 8Q134 37 103 48L-75 53Z','#6a9077','none');
 s+=E(-65,-38,12,13,'#efe2a9','#c5ce9b',1.5)+E(-67,-38,4,6,'#30483e');
 s+=line('M-107 18Q-69 15-49 17M45-36Q87-20 103 5','#bbd9a2',2.9);
 for(const [a,b] of [[16,-34],[52,-26],[72,-15],[90,-3],[32,-12],[59,0]])s+=E(a,b,4,2.5,'#548f77');
 if(expanded){
  s+=E(-11,-10,21,22,'#dfa38f','#fce2ab',2)+E(28,-5,20,22,'#dfa28e','#fce2ab',2);
  s+=line('M-93 24Q-47 38-33 10L-10-8M-33 10 26-3','#fce6b3',4);
  s+=flow('M86-57Q89-27 59-11','air',quiet,2.35);
 }
 return s+'</g>'
}
function compare(lang,phase,selected,quiet){
 let s='';
 if(!selected){
  s+=insect(295,243,.54)+fish(457,282,.53)+frog(617,246,.53);
  for(const [a,b,name] of [[295,320,'insect'],[461,362,'fish'],[621,320,'frog']]){
   s+=numbered(a,b+9,name==='insect'?1:name==='fish'?2:3)+print(a,b+41,animals[name][lang][0],{size:17,ink:'#f6e4b4',ls:.1});
  }
  return s+(phase==='action'?hot(456,276,lang):'')
 }
 const sel=selected;
 s+=sheet('M267 201 347 168H552L652 218 638 384 567 411H320L266 363Z','url(#midnight)','#a2cda5',8);
 const f=sel==='insect'?insect:sel==='fish'?fish:frog;
 s+=f(454,285,1.16,true,quiet);
 s+=print(453,163,animals[sel][lang][0].toUpperCase(),{ink:'#ffdfb3',size:16,ls:2});
 if(sel==='insect')s+=tag('spiracle',lang,287,389,436,313,'cool')+tag('tracheole',lang,624,204,518,270,'cool');
 if(sel==='fish')s+=tag('gill',lang,275,390,394,302,'cool')+tag('lamella',lang,621,204,427,271,'red');
 if(sel==='frog')s+=tag('skin',lang,622,205,535,250,'cool')+tag('frogLung',lang,285,392,449,278,'red');
 return s;
}
export function markup({index,language,phase,animal,breath,quiet,narrow}){
 const draw=[()=>airway(language,phase,quiet),()=>thorax(language,phase,breath,quiet),()=>exchange(language,phase,quiet),()=>tissue(language,phase,quiet),()=>compare(language,phase,animal,quiet)];
 const vb=index===2?(narrow?'180 55 540 472':'119 42 666 485'):(narrow?'167 37 565 526':'0 0 900 540');
 return '<svg xmlns="http://www.w3.org/2000/svg" id="diorama" viewBox="'+vb+'" role="group" aria-label="'+esc(ui[language].diagram)+'">'+defs()+(index===2?'':back())+draw[index]()+'</svg>';
}
