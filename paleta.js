/* Farebná paleta stránky: jedna voľba pre celý web, pamätá sa v tomto zariadení (localStorage 'vsgPaleta') */
(function(){
  var P=[ /* názov, hlavička, zvýraznenie, zvýraznenie vo svetlej verzii, pozadie tmavej, karta tmavej */
    ['Tyrkys na čiernej','#0d1f24','#2de2d0','#0b8f84','#060d10','#0e1a1e'],
    ['Tyrkys a biela','#0d1f24','#ffffff','#0d1f24','#060d10','#0e1a1e'],
    ['Azúrová','#0d2b52','#4cc3ff','#1573b8','#08142a','#101f3c'],
    ['Azúrová a biela','#0d2b52','#ffffff','#0d2b52','#08142a','#101f3c'],
    ['Fialová','#3a1646','#ff6ad5','#b0278f','#150a1b','#231030'],
    ['Fialová a biela','#3a1646','#ffffff','#3a1646','#150a1b','#231030'],
    ['Slnečná žltá','#1a2757','#ffd24a','#a87500','#0f1220','#171c30'],
    ['Modrá a biela','#1a2757','#ffffff','#1a2757','#0f1220','#171c30'],
    ['Rubínová','#3b0f18','#ff6577','#b5243a','#150709','#2a0f16'],
    ['Rubínová a biela','#3b0f18','#ffffff','#3b0f18','#150709','#2a0f16']];
  var BASE=['Základná','#1a2757','#5fe0cd','','#0f1220','#171c30'];   /* predvolená, kým si návštevník nič nezvolí */
  function apply(i){
    var p=i<0?BASE:(P[i]||BASE),s=document.documentElement.style;
    s.setProperty('--nv',p[1]);s.setProperty('--ac',p[2]);s.setProperty('--teal2',p[2]);s.setProperty('--navy',p[1]);
    if(p[3])s.setProperty('--teal',p[3]);else s.removeProperty('--teal');
    s.setProperty('--bgd',p[4]);document.documentElement.classList.toggle('acw',p[2]==='#ffffff');s.setProperty('--crd',p[5]);
  }
  document.documentElement.classList.add('dark');   /* web je len v tmavej verzii */
  var i=-1;try{var v=localStorage.getItem('vsgPaleta');if(v!==null&&v!=='')i=parseInt(v,10);}catch(e){}
  if(!(i>=0&&i<P.length))i=-1;
  apply(i);
  window.VSGPaleta={list:P,apply:apply,get:function(){return i},set:function(n){i=n;try{if(n<0)localStorage.removeItem('vsgPaleta');else localStorage.setItem('vsgPaleta',String(n))}catch(e){}apply(n)}};
})();
