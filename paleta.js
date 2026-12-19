/* Farebná paleta stránky: jedna voľba pre celý web, pamätá sa v tomto zariadení (localStorage 'vsgPaleta') */
(function(){
  var P=[ /* názov, hlavička, zvýraznenie, zvýraznenie vo svetlej verzii, pozadie tmavej, karta tmavej */
    ['Základná','#1a2757','#5fe0cd','','#0f1220','#171c30'],
    ['Tyrkys na čiernej','#0d1f24','#2de2d0','#0b8f84','#060d10','#0e1a1e'],
    ['Azúrová','#0d2b52','#4cc3ff','#1573b8','#08142a','#101f3c'],
    ['Oranžová a hnedá','#2b1d12','#ff9a3c','#b85f0c','#140e09','#21170f'],
    ['Magenta','#3a1646','#ff6ad5','#b0278f','#150a1b','#231030'],
    ['Mätová na šedej','#1f2a30','#8ff0c8','#1f8f68','#0e1417','#172025'],
    ['Lesná zelená','#0f3d2e','#7be0a8','#1f8a5a','#0a1a14','#11291f'],
    ['Slnečná žltá','#1a2757','#ffd24a','#a87500','#0f1220','#171c30'],
    ['Fialová noc','#2a1f5c','#b9a2ff','#6a4fd0','#120e26','#1d1740'],
    ['Antracit a zlatá','#262a33','#f0b64a','#b27d12','#111317','#1b1e24']];
  function apply(i){
    var p=P[i]||P[0],s=document.documentElement.style;
    s.setProperty('--nv',p[1]);s.setProperty('--ac',p[2]);s.setProperty('--teal2',p[2]);s.setProperty('--navy',p[1]);
    if(p[3])s.setProperty('--teal',p[3]);else s.removeProperty('--teal');
    s.setProperty('--bgd',p[4]);s.setProperty('--crd',p[5]);
  }
  var i=0;try{i=parseInt(localStorage.getItem('vsgPaleta'),10)||0}catch(e){}
  if(!(i>=0&&i<P.length))i=0;
  apply(i);
  window.VSGPaleta={list:P,apply:apply,get:function(){return i},set:function(n){i=n;try{localStorage.setItem('vsgPaleta',String(n))}catch(e){}apply(n)}};
})();
