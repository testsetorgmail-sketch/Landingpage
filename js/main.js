(function(){
'use strict';
var RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var $=function(s,r){return (r||document).querySelector(s)};
var $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};

/* ---------- Komponen ponsel ---------- */
function avatar(col,txt){
  if(col==='ai')return '<span class="av"><img src="img/icon-192.png" alt=""></span>';
  return '<span class="av" style="background:'+col+'">'+txt+'</span>';
}
function sbar(){return '<div class="sbar"><span>9.41</span><span><i></i><i></i><i></i></span></div>'}
function tabs(on){
  return '<div class="tabs">'+['Chat','Status','Kontak','Shop','Profil'].map(function(t,i){return '<span'+(i===on?' class="t-on"':'')+'>'+t+'</span>'}).join('')+'</div>';
}
function chatsScreen(){
  var d=[['Grup Umum','Bagas: nanti malam jadi?','21.04',3,'#21c063','G'],
    ['Dina','Foto sekali lihat','20.59',1,'#0ea5a0','D'],
    ['Rafz AI','Siap! Ini ucapannya 🎉','20.41',0,'ai'],
    ['Mama','JANGAN LUPA DAHARR HEEH','19.12',0,'#7bc67e','M'],
    ['Kelas XI IPA','Tugas dikumpul besok','18.30',12,'#2e9e6b','K'],
    ['Bagas','Sip 👍','17.05',0,'#5cc48a','B'],
    ['Tim Futsal','Latihan Sabtu jam 4','16.20',2,'#0e9d4c','T']];
  var rows=d.map(function(r){
    return '<div class="row">'+avatar(r[4],r[5])+'<div class="rt"><b>'+r[0]+'</b><span>'+r[1]+'</span></div><div class="rm">'+r[2]+(r[3]?'<em>'+r[3]+'</em>':'')+'</div></div>';
  }).join('');
  return '<div class="scr" data-i="0">'+sbar()+'<div class="ah"><img src="img/icon-192.png" alt=""><b>RafChat</b><span class="sp"><i></i><i></i></span></div><div class="srch">Cari obrolan</div><div class="rows">'+rows+'</div>'+tabs(0)+'</div>';
}
function head(name,sub,av,live){
  return '<div class="ch"><span class="bk">‹</span>'+av+'<div><b>'+name+'</b><small>'+(live?'<i class="dot"></i>':'')+sub+'</small></div></div>';
}
function bub(m){
  var cls=m[0],t=m[1],ph=m[2]?'<span class="ph"></span>':'';
  return '<div class="b '+cls+'">'+ph+t+'<i>'+m[3]+(cls==='me'?' <span class="ck rd">✓✓</span>':'')+'</i></div>';
}
function convScreen(i,name,sub,av,msgs,tail){
  return '<div class="scr" data-i="'+i+'">'+sbar()+head(name,sub,av,true)+'<div class="msgs">'+msgs.map(bub).join('')+(tail||'')+'</div><div class="inp"><span>Tulis pesan</span><i>➤</i></div></div>';
}
function shopScreen(){
  var rw=[200,300,400,500,600,800,1500];
  var days=rw.map(function(r,i){
    var n=i+1,c=n<=3?'dn':n===4?'nw':n===7?'bg':'';
    return '<div class="cd '+c+'"><span>Hari '+n+'</span><b>'+(n<=3?'✓':'+'+r)+'</b></div>';
  }).join('');
  return '<div class="scr shop" data-i="3">'+sbar()+'<div class="ah"><img src="img/icon-192.png" alt=""><b>RafChat Shop</b></div><div class="pad">'+
    '<div class="wal"><div><small>Saldo coin</small><b>1.250 RC</b></div><u>Beli coin</u></div>'+
    '<div class="cic"><b>Check-in harian</b><div class="cig">'+days+'</div><span class="cbtn">Check-in sekarang · +500 RC</span></div>'+
    '<div class="pm"><b>PROMO-AB12-CD34</b><u>Lepas</u></div><div class="pmm">Diskon 35% terpasang. Harga di bawah sudah termasuk diskon.</div>'+
    '<div class="it"><span class="vi">👑</span><div><b>VIP Member Mingguan</b><s>10.000 RC</s> <em>6.500 RC</em></div><span class="go">Beli</span></div>'+
    '</div>'+tabs(3)+'</div>';
}
function phone(inner){return '<div class="phone"><div class="bz"><i class="isl"></i><div class="scrn">'+inner+'</div></div></div>'}

/* Layar-layar untuk panggung scroll */
var dina=avatar('#0ea5a0','D'), ai=avatar('ai');
var stageScreens=[
  chatsScreen(),
  convScreen(1,'Dina','online',dina,[
    ['ot','Eh, udah nyampe belum?',0,'20.58'],
    ['me','Udah, lagi di parkiran 😄',0,'20.59'],
    ['ot','Oke, aku tunggu di depan ya',0,'21.00'],
    ['me','Bentar, kirim foto dulu',1,'21.00']]),
  convScreen(2,'Rafz AI','selalu aktif',ai,[
    ['me','Bikinin ucapan ulang tahun buat Dina dong',0,'20.40'],
    ['ot','Siap! 🎉 Selamat ulang tahun, Dina! Semoga tahun ini penuh tawa, kopi enak, dan chat yang nggak pernah sepi.',0,'20.41'],
    ['me','Kependekan, tambahin lucu dikit',0,'20.41']],'<div class="typing"><s></s><s></s><s></s></div>'),
  shopScreen()
];
var sp=$('#stagePhone');
sp.innerHTML=phone(stageScreens.join(''));

/* ---------- Ponsel hero: obrolan hidup ---------- */
var hp=$('#heroPhone');
hp.insertAdjacentHTML('afterbegin',phone('<div class="scr">'+sbar()+head('Tim Futsal','5 online',avatar('#0e9d4c','T'),true)+'<div class="msgs" id="liveMsgs"></div><div class="inp"><span>Tulis pesan</span><i>➤</i></div></div>'));
var live=$('#liveMsgs');
var seq=[['ot','Malam ini jadi kumpul?','20.12'],['me','Jadi dong! Jam 8 ya 🙌','20.12'],['ot','Oke, aku bawa bola ⚽','20.13'],['me','Sip, nanti kirim lokasi','20.13'],['ot','Rafz AI, carikan lapangan dekat sini','20.14'],['me','Lagi dicari… 🔎','20.14']];
function wait(ms){return new Promise(function(r){setTimeout(r,ms)})}
function addMsg(m){
  var el=document.createElement('div');el.className='b '+m[0];
  el.innerHTML=m[1]+'<i>'+m[2]+(m[0]==='me'?' <span class="ck">✓</span>':'')+'</i>';
  live.appendChild(el);
  while(live.children.length>6)live.removeChild(live.firstChild);
  if(m[0]==='me'){
    var c=el.querySelector('.ck');
    setTimeout(function(){c.textContent='✓✓'},500);
    setTimeout(function(){c.classList.add('rd')},1100);
  }
}
if(RM){seq.slice(0,4).forEach(function(m){addMsg(m);var c=live.lastChild.querySelector('.ck');if(c){c.textContent='✓✓';c.classList.add('rd')}})}
else (async function loop(){
  for(;;){
    for(var i=0;i<seq.length;i++){
      var m=seq[i];
      if(m[0]==='ot'){
        var t=document.createElement('div');t.className='typing';t.innerHTML='<s></s><s></s><s></s>';live.appendChild(t);
        await wait(1100);live.removeChild(t);
      }else await wait(800);
      addMsg(m);await wait(900);
    }
    await wait(3200);
    live.style.transition='opacity .5s';live.style.opacity=0;await wait(550);
    live.innerHTML='';live.style.opacity=1;await wait(400);
  }
})();

/* ---------- Efek kilau kaca mengikuti pointer ---------- */
$$('.glass').forEach(function(g){
  g.addEventListener('pointermove',function(e){
    var r=g.getBoundingClientRect();
    g.style.setProperty('--mx',(e.clientX-r.left)+'px');
    g.style.setProperty('--my',(e.clientY-r.top)+'px');
  });
});

/* ---------- Render saat scroll ---------- */
var rs=$$('[data-r]');
if('IntersectionObserver' in window&&!RM){
  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}});
  },{threshold:.15,rootMargin:'0px 0px -6% 0px'});
  rs.forEach(function(el){io.observe(el)});
}else rs.forEach(function(el){el.classList.add('in')});

/* ---------- Bar atas + progres ---------- */
var darks=$$('.stage,.dl'),nav=$('#nav'),stage=$('.stage'),steps=$$('#steps li'),scr=$$('.scr',sp),cur=-1,tick=false;
function setStep(i){
  cur=i;
  steps.forEach(function(s,k){s.classList.toggle('on',k===i)});
  scr.forEach(function(s,k){s.classList.toggle('on',k===i);s.classList.toggle('past',k<i)});
}
setStep(0);
function frame(){
  tick=false;
  var y=window.scrollY,max=document.documentElement.scrollHeight-innerHeight;
  nav.classList.toggle('small',y>40);
  nav.classList.toggle('onDark',darks.some(function(d){var q=d.getBoundingClientRect();return q.top<=44&&q.bottom>=44}));
  nav.style.setProperty('--sp',max>0?(y/max).toFixed(4):0);
  var r=stage.getBoundingClientRect(),h=stage.offsetHeight-innerHeight;
  var p=Math.min(1,Math.max(0,-r.top/h));
  stage.style.setProperty('--p',p.toFixed(4));
  sp.style.setProperty('--p',p.toFixed(4));
  var i=Math.min(steps.length-1,Math.floor(p*steps.length));
  if(i!==cur)setStep(i);
}
function req(){if(!tick){tick=true;requestAnimationFrame(frame)}}
addEventListener('scroll',req,{passive:true});addEventListener('resize',req);frame();
steps.forEach(function(li,i){
  li.addEventListener('click',function(){
    var h=stage.offsetHeight-innerHeight,top=stage.getBoundingClientRect().top+scrollY;
    scrollTo({top:top+(i+.5)/steps.length*h,behavior:RM?'auto':'smooth'});
  });
});

/* ---------- Chip melayang di hero mengikuti pointer ---------- */
if(!RM&&matchMedia('(hover:hover)').matches){
  var chips=$$('.chip',hp);
  $('.hero').addEventListener('pointermove',function(e){
    var x=(e.clientX/innerWidth-.5),y=(e.clientY/innerHeight-.5);
    chips.forEach(function(c){var k=+c.getAttribute('data-px')||10;c.style.transform='translate('+(x*k*2).toFixed(1)+'px,'+(y*k*2).toFixed(1)+'px)'});
  });
}

/* ---------- Tombol "segera hadir" tidak melakukan apa-apa ---------- */
$$('[aria-disabled="true"]').forEach(function(b){
  b.addEventListener('click',function(e){e.preventDefault()});
  b.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' ')e.preventDefault()});
});
})();
