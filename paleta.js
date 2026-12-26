/* Farebná paleta stránky: jedna voľba pre celý web, pamätá sa v tomto zariadení (localStorage 'vsgPaleta') */
(function(){
  var P=[ /* názov, hlavička, zvýraznenie, zvýraznenie vo svetlej verzii, pozadie tmavej, karta tmavej */
    ['Tyrkys na čiernej','#0d1f24','#2de2d0','#0b8f84','#060d10','#0e1a1e'],
    ['Fialová','#3a1646','#ff6ad5','#b0278f','#150a1b','#231030'],
    ['Azúrová','#0d2b52','#4cc3ff','#1573b8','#08142a','#101f3c'],
    ['Slnečná žltá','#1a2757','#ffd24a','#a87500','#0f1220','#171c30'],
    ['Smaragdová','#0c2a1d','#2ee68a','#0f8a4f','#06120c','#0d1f16'],
    ['Rubínová','#3b0f18','#ff6577','#b5243a','#150709','#2a0f16']];
  var BASE=['Základná','#1a2757','#5fe0cd','','#0f1220','#171c30'];   /* predvolená, kým si návštevník nič nezvolí */
  var T=100;try{var tv=parseInt(localStorage.getItem('vsgTlm'),10);if(tv>=0&&tv<=100)T=tv}catch(e){}   /* tlmenie: 100 = plné farby, 10 = najviac tlmené (asi polovica sýtosti), 0 = čiernobiela */
  var CB=['Čiernobiela','#161616','#e4e4e4','#8a8a8a','#0a0a0a','#151515'];   /* posuvník úplne vľavo */
  function tlm(h,jas){   /* farba smerom k šedej s rovnakým jasom; zvýraznenie ešte trochu stmavne */
    if(T===100||!/^#[0-9a-f]{6}$/i.test(h))return h;
    var c=[1,3,5].map(function(k){return parseInt(h.substr(k,2),16)}),y=.2126*c[0]+.7152*c[1]+.0722*c[2],f=.56+.44*T/100,d=jas?.92+.08*T/100:1;
    return '#'+c.map(function(v){return Math.max(0,Math.min(255,Math.round((y+(v-y)*f)*d))).toString(16).padStart(2,'0')}).join('');
  }
  function apply(i){
    var q=i<0?BASE:(P[i]||BASE),p=T===0?CB:[q[0],tlm(q[1]),tlm(q[2],1),tlm(q[3],1),tlm(q[4]),tlm(q[5])],s=document.documentElement.style;
    s.setProperty('--nv',p[1]);s.setProperty('--ac',p[2]);s.setProperty('--teal2',p[2]);s.setProperty('--navy',p[1]);
    if(p[3])s.setProperty('--teal',p[3]);else s.removeProperty('--teal');
    s.setProperty('--bgd',p[4]);document.documentElement.classList.toggle('acw',p[2]==='#ffffff');s.setProperty('--crd',p[5]);
  }
  document.documentElement.classList.add('dark');   /* web je len v tmavej verzii */
  var i=0;try{var v=localStorage.getItem('vsgPaleta');if(v!==null&&v!=='')i=parseInt(v,10);if(!localStorage.getItem('vsgPal2')){if(i===1)i=2;else if(i===2)i=1;localStorage.setItem('vsgPal2','1');localStorage.setItem('vsgPaleta',String(i));}if(!localStorage.getItem('vsgPal3')){if(i===4)i=5;else if(i===5)i=4;localStorage.setItem('vsgPal3','1');localStorage.setItem('vsgPaleta',String(i));}}catch(e){}   /* nové poradie: Fialová pred Azúrovou */
  if(!(i>=0&&i<P.length))i=0;   /* predvolená: Tyrkys na čiernej */
  apply(i);
  window.VSGPaleta={list:P,apply:apply,get:function(){return i},set:function(n){i=n;if(T===0)this.tlm(100);try{localStorage.setItem('vsgPaleta',String(n))}catch(e){}apply(n)},tlm:function(v){if(v===undefined)return T;T=Math.max(0,Math.min(100,+v||0));try{localStorage.setItem('vsgTlm',String(T))}catch(e){}apply(i)}};
})();
