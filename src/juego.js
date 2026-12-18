(function(){
'use strict';
var W=960,H=540,GY=480,P=798,SRC_X=164,SRC_W=1596;
var Q=new URLSearchParams(location.search), CORRIDO=Q.has('corrido'), DEBUG=Q.has('debug'), INF=!Q.has('vidas');
var N=window['NIVEL'+Q.get('nivel')]||window.NIVEL1;
SRC_X=N.srcX||SRC_X;SRC_W=N.srcW||SRC_W;
var cv=document.getElementById('c'),cx=cv.getContext('2d',{alpha:false});
function sizeView(){
  var vv=window.visualViewport,w=vv?vv.width:innerWidth,h=vv?vv.height:innerHeight,a=w/h;
  W=Math.round(Math.max(960,Math.min(1300,540*a)));cv.width=W;cv.height=H;window.GA=W/H;if(window.fit)fit();
}
sizeView();addEventListener('resize',function(){setTimeout(sizeView,60);});addEventListener('orientationchange',function(){setTimeout(sizeView,250);});
var AT={liniers:{n:16,cw:196,ch:352,foot:340},guemes:{n:16,cw:188,ch:352,foot:340.5},caballo:{n:8,cw:396,ch:352,foot:340},marinero:{n:9,cw:313,ch:352,foot:327.5},enemigos:{n:18,cw:183,ch:352,foot:328},jefe:{n:8,cw:352,ch:352,foot:326.5},npcs:{n:12,cw:235,ch:352,foot:335}};
var ATK={liniers_ataque:{s1:[0,1,2,3],s2:[4,5,5,3],shot:[7,9,9,8],rl:[10,11,12,13,14,15,16,16]},guemes_ataque:{s1:[0,1,2,3],s2:[4,5,6,7],shot:[8,10,10,9],rl:[12,13,14,15,16,17,18,18]},belgrano_ataque:{s1:[0,1,2,3],s2:[4,5,6,7],shot:[8,9,10,11],rl:[12,13,14,15,16,17,18,19]},artigas_ataque:{s1:[0,1,2,3],s2:[4,5,5,6],shot:[7,8,9,10],rl:[10,11,12,13,14,15,16,17]}};
var IM={},BG=[];
function load(src){return new Promise(function(ok,ko){var i=new Image();i.onload=function(){ok(i)};i.onerror=function(){ko(src)};i.src=src;});}
// ---------- audio mínimo (sin archivos) ----------
var AC=null;function sfx(f,d,t,v){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain();o.type=t||'square';o.frequency.value=f;g.gain.value=v||0.04;o.connect(g);g.connect(AC.destination);o.start();g.gain.exponentialRampToValueAtTime(0.0001,AC.currentTime+d);o.stop(AC.currentTime+d);}catch(e){}}
// ---------- estado ----------
var S,keys={},pad={ax:0,ay:0},paused=true,state='load',frame=0,who='liniers';
var LEN=N.fondos.length*P;
function reset(){AR=ARMA[who]||ARMA.guemes;
  S={cam:0,score:0,lives:3,hp:5,
     p:{x:120,y:GY,vx:0,vy:0,face:1,air:false,crouch:false,aimUp:false,cd:0,flash:0,inv:0,walk:0,sl:0,slcd:0,rl:0,cmb:0,cmbT:0,cs:0,slMax:9,sk:'s1',kind:0},
     bul:[],eb:[],en:[],fx:[],sp:0,cart:0,npcDone:{},boss:null,bossDead:false,done:false,gameOver:false};
  N.carteles.forEach(function(c){c.visto=false});
  if(DEBUG&&Q.get('x')){S.p.x=+Q.get('x');S.cam=Math.max(0,S.p.x-300);}
}
// ---------- UI (overlays) ----------
var ov=document.getElementById('ov');
function card(o,cb){
  paused=true;
  ov.innerHTML='<div class="card"><div class="tag">'+(o.tag||'')+'</div><h2>'+o.t+'</h2><p>'+o.b+'</p>'+(o.fuente?'<div class="src">📖 '+o.fuente+'</div>':'')+'<button id="ok">Seguir ▶</button></div>';
  ov.className='on';
  var b=document.getElementById('ok');b.onclick=function(){ov.className='';paused=false;cb&&cb();};b.focus();
}
function dialog(npc,cb){
  paused=true;var i=0;
  function show(){
    var last=i>=npc.d.length-1;
    ov.innerHTML='<div class="card dlg"><div class="tag">'+npc.nombre+'</div><p>'+npc.d[i]+'</p>'+(last&&npc.fuente?'<div class="src">📖 '+npc.fuente+'</div>':'')+'<button id="ok">'+(last?'Seguir ▶':'Siguiente »')+'</button></div>';
    ov.className='on';var b=document.getElementById('ok');b.focus();
    b.onclick=function(){if(last){ov.className='';paused=false;cb&&cb();}else{i++;show();}};
  }
  show();
}
function quiz(qs,cb){
  var i=0,ok=0;paused=true;
  function show(){
    var q=qs[i],h='<div class="card"><div class="tag">Pregunta '+(i+1)+' de '+qs.length+'</div><h2>'+q.q+'</h2>';
    q.o.forEach(function(t,k){h+='<button class="op" data-k="'+k+'">'+t+'</button>';});
    ov.innerHTML=h+'<div id="fb"></div></div>';ov.className='on';
    [].forEach.call(ov.querySelectorAll('.op'),function(b){b.onclick=function(){
      var k=+b.dataset.k,good=k===q.c;if(good)ok++;
      [].forEach.call(ov.querySelectorAll('.op'),function(x){x.disabled=true;if(+x.dataset.k===q.c)x.classList.add('good');});
      if(!good)b.classList.add('bad');
      var fb=document.getElementById('fb');fb.innerHTML='<p>'+(good?'¡Bien! ':'Casi. ')+q.e+'</p><button id="nx">'+(i>=qs.length-1?'Terminar ▶':'Siguiente ▶')+'</button>';
      var nx=document.getElementById('nx');nx.focus();nx.onclick=function(){i++;if(i>=qs.length){ov.className='';cb(ok);}else show();};
    };});
  }
  show();
}
// ---------- entidades ----------
var ET=N.et||[{n:'soldado',f:0,hp:2,v:1.1,sh:1},{n:'gaitero',f:6,hp:3,v:1.7,sh:0},{n:'artillero',f:12,hp:3,v:.8,sh:2}];
var HPM=3; // los soldados aguantan una tanda de golpes
function mkEnemy(x,t){var d=ET[t];return {x:x,y:GY,t:t,hp:d.hp*HPM,kv:0,atk:0,sw:30+Math.random()*30,dead:0,hurt:0,cd:60+Math.random()*90,w:0};}
function shoot(){
  var p=S.p;if(p.rl>0||p.sl>0)return;
  p.rl=170;p.flash=18;sfx(90,.35,'sawtooth',.09);sfx(300,.12,'square',.05);
  var up=p.aimUp,mv=Math.abs(p.vx)>0.1,vx,vy,y=p.y-(p.crouch?70:122);
  if(up&&!mv){vx=0;vy=-16;y=p.y-185;}else if(up){vx=p.face*11;vy=-11;y=p.y-170;}else{vx=p.face*17;vy=0;}
  S.bul.push({x:p.x+(vx?p.face*62:0),y:y,vx:vx,vy:vy,life:80,dmg:4,pierce:true,h:{}});
  S.fx.push({t:'humo',x:p.x+p.face*70,y:y,life:34,max:34});if(!IM[who+'_ataque'])S.fx.push({t:'fogonazo',x:p.x+p.face*66,y:y,f:p.face,life:7,max:7});p.x-=p.face*10;
}
// Armas por personaje: alcance y rapidez (historicamente: espada larga de oficial vs. sable corvo de caballeria)
var ARMA={liniers:{r:1.18,v:1.12},guemes:{r:1,v:.88},belgrano:{r:1.06,v:1},artigas:{r:1,v:.95}};
var AR=ARMA.guemes;
// Tipos de golpe: 0 tajo, 1 reves, 2 remate (estocada larga), 3 estocada baja (agachado), 4 tajo desde el aire
var GOLPE=[
  {n:'tajo',  dmg:1, reach:140,sl:12,hit:.42,kb:9,  lunge:2.0,sk:'s1',vy:90},
  {n:'reves', dmg:1, reach:152,sl:12,hit:.42,kb:12, lunge:2.0,sk:'s2',vy:90},
  {n:'remate',dmg:3, reach:215,sl:20,hit:.36,kb:34, lunge:3.4,sk:'s2',vy:90},
  {n:'baja',  dmg:2, reach:195,sl:16,hit:.45,kb:18, lunge:2.2,sk:'s1',vy:70},
  {n:'aire',  dmg:2, reach:125,sl:14,hit:.38,kb:14, lunge:0,  sk:'s2',vy:190}
];
function slash(){
  var p=S.p;if(p.sl>0||p.slcd>0)return;
  var k;
  if(p.air){k=4;p.cs=0;}
  else if(p.crouch){k=3;p.cs=0;}
  else{p.cs=(p.cmbT>0)?(p.cs+1)%3:0;k=p.cs;}
  var g=GOLPE[k];p.kind=k;p.sk=g.sk;p.cmb=(g.sk==='s2')?1:0;
  p.slMax=Math.round(g.sl*AR.v);p.sl=p.slMax;p.slHit=false;
  p.cmbT=p.slMax+26; // ventana para encadenar el proximo golpe
  if(k===2)p.slcd=10; // pausa tras el remate: el 1-2-3 tiene ritmo
  sfx(k===2?380:(p.cmb?650:520),k===2?.12:.05,'sawtooth',k===2?.06:.035);
}
function doSlash(){
  var p=S.p,f=p.face,g=GOLPE[p.kind],dmg=g.dmg,R=g.reach*AR.r;
  S.en.forEach(function(e){
    if(e.dead)return;var rel=(e.x-p.x)*f;
    if(rel>-25&&rel<R&&Math.abs(p.y-e.y)<g.vy){e.hp-=dmg;e.cmbH=(e.cmbT>0?e.cmbH:0)+1;e.cmbT=45;
      var armor=dmg<3&&(e.atk>0||e.cmbH>=4); // aguanta: si ya lo vienen combeando o esta por pegar, el golpe liviano no lo frena
      if(dmg>=3)e.cmbH=0;
      if(armor){e.kv=f*2;e.sw=0;}else{e.hurt=10+dmg*3;e.kv=f*g.kb*.15;}sfx(dmg>2?100:160,dmg>2?.1:.05,'square',.045);S.score+=5*dmg;if(e.hp<=0){e.dead=1;S.score+=100*(e.t+1)+50;}}
  });
  S.eb.forEach(function(b){var rel=(b.x-p.x)*f;if(rel>0&&rel<R&&b.y>p.y-210&&b.y<p.y){b.life=0;S.score+=10;sfx(700,.05,'triangle',.04);}});
  var B=S.boss;if(B&&!B.dead){var r=(B.x-p.x)*f;if(r>-25&&r<R+60){B.hp-=dmg;B.hurt=5+(dmg>2?4:0);sfx(110,.05,'square',.05);if(B.hp<=0){B.dead=1;S.bossDead=true;S.score+=2000;endLevel();}}}
}
function hurt(){
  var p=S.p;if(p.inv>0)return;S.hp--;p.inv=100;p.ht=p.htM=S.hp<=0?48:18;p.fall=S.hp<=0?1:0;p.sl=0;p.rl=0;sfx(90,.25,'sawtooth',.07);
  if(S.hp<=0&&INF){S.hp=5;p.inv=160;}
  else if(S.hp<=0){S.lives--;if(S.lives<=0){S.gameOver=true;paused=true;card({tag:'Fin de la partida',t:'Te quedaste sin vidas',b:'Puntaje: '+S.score+'. Probá de nuevo: la Reconquista no se hace sola.'},function(){reset();});}else{S.hp=5;p.inv=160;}}
}
// ---------- actualización ----------
function update(){
  if(S.ep){updateEp();return;}
  frame++;var p=S.p;
  var L=keys.ArrowLeft||keys.a||pad.l,R=keys.ArrowRight||keys.d||pad.r;
  var stun=p.ht>0;if(stun){p.ht--;L=R=false;}
  p.aimUp=!!(keys.ArrowUp||keys.w||pad.ay<-.55);p.crouch=!!(keys.ArrowDown||keys.s||pad.ay>.55)&&!p.air;
  var sp=p.crouch?0:3.1;p.vx=0;
  if(L){p.vx=-sp;p.face=-1;}else if(R){p.vx=sp;p.face=1;}
  else if(Math.abs(pad.ax)>.18&&!p.crouch&&!stun){p.vx=sp*Math.max(-1,Math.min(1,pad.ax*1.15));p.face=pad.ax>0?1:-1;}
  p.x+=p.vx;if(p.vx)p.walk+=.22;
  if((keys[' ']||keys.z||pad.a)&&!p.air&&!p.crouch&&!stun){p.vy=-12.5;p.air=true;sfx(420,.1,'triangle',.04);}
  if(p.air){p.vy+=.62;p.y+=p.vy;if(p.y>=GY){p.y=GY;p.vy=0;p.air=false;}}
  if(!stun&&(keys.x||keys.j||pad.b))slash(); // apretado = sigue pegando: tajo, reves, remate, pausa
  if(!stun&&(keys.c||keys.k||pad.c))shoot();
  if(stun&&!p.fall&&p.ht>8)p.x-=p.face*1.2;
  if(p.sl>0){p.sl--;var hitAt=Math.round(p.slMax*GOLPE[p.kind].hit);if(p.sl<=hitAt&&!p.slHit){p.slHit=true;doSlash();}p.x+=p.face*(p.sl>hitAt?GOLPE[p.kind].lunge:0);}
  if(p.slcd>0)p.slcd--;if(p.cmbT>0)p.cmbT--;if(p.rl>0){p.rl--;if(p.rl===0)sfx(880,.12,'triangle',.05);}
  if(p.cd>0)p.cd--;if(p.flash>0)p.flash--;if(p.inv>0)p.inv--;
  // cámara
  var maxCam=(S.boss&&!S.bossDead)?N.jefe.x-W+340:LEN-W;
  if(!S.boss&&p.x>N.jefe.x-W+500&&!S.bossStarted){S.bossStarted=true;S.boss={x:N.jefe.x+300,y:GY,hp:N.jefe.hp,dead:0,hurt:0,cd:90,mode:0,t:0,entered:false};
    card({tag:'Jefe',t:N.jefe.nombre,b:N.jefe.aviso||'Esquivá el sablazo (saltá o agachate) y no pares de disparar.'});}
  var tc=Math.max(S.cam,Math.min(p.x-330,maxCam));S.cam=Math.min(tc,LEN-W);
  if(p.x<S.cam+24)p.x=S.cam+24;if(p.x>S.cam+W-24)p.x=S.cam+W-24;
  // carteles
  if(!CORRIDO){N.carteles.forEach(function(c){if(!c.visto&&p.x>c.x){c.visto=true;card(c);}});
    N.npcs.forEach(function(n,i){if(!S.npcDone[i]&&p.x>n.x-110){S.npcDone[i]=1;dialog(n);}});}
  else{N.carteles.forEach(function(c){c.visto=true});N.npcs.forEach(function(n,i){S.npcDone[i]=1});}
  // spawn
  while(S.sp<N.enemigos.length&&N.enemigos[S.sp][0]<S.cam+W+60){var e=N.enemigos[S.sp];S.en.push(mkEnemy(Math.max(e[0],S.cam+W+40),e[1]));S.sp++;}
  // balas jugador
  S.bul.forEach(function(b){b.x+=b.vx;b.y+=b.vy;b.life--;});
  S.bul=S.bul.filter(function(b){return b.life>0&&b.x>S.cam-20&&b.x<S.cam+W+20&&b.y>-20;});
  // enemigos
  S.en.forEach(function(e){
    var d=ET[e.t];
    if(e.dead){e.dead++;e.x+=e.kv;e.kv*=.9;return;}
    if(e.hurt>0)e.hurt--;
    if(Math.abs(e.kv)>.05){e.x+=e.kv;e.kv*=.85;if(e.x>S.cam+W+30)e.x=S.cam+W+30;}else e.kv=0;
    var dx=p.x-e.x;e.face=dx>0?1:-1;
    if(e.hurt>0)e.atk=0;
    if(e.cmbT>0)e.cmbT--;
    if(e.atk>0){ // sablazo enemigo: aviso (levanta el arma), golpe, recuperacion
      e.atk--;
      if(e.atk===12){var rr=(p.x-e.x)*e.face;sfx(210,.08,'sawtooth',.05);
        if(rr>-20&&rr<142&&p.y>e.y-80)hurt();}
    }else if(e.hurt==0){
      if(d.sh===2){ if(Math.abs(dx)>420)e.x+=e.face*d.v;else if(Math.abs(dx)<280)e.x-=e.face*d.v*.5; }
      else e.x+=e.face*d.v*(Math.abs(dx)>78?1:0);
      e.w+=.14*(d.v>1.2?1.6:1);
      if(e.sw>0)e.sw--;
      if(d.sh!==2&&e.sw<=0&&Math.abs(dx)<118&&e.x<S.cam+W-10&&e.x>S.cam+10){e.atk=30;e.sw=70+Math.random()*50;}
    }
    e.cd--;
    if(e.cd<=0&&e.hurt<=0&&Math.abs(dx)<520&&e.x<S.cam+W-10&&e.x>S.cam+10){
      if(d.sh===1){S.eb.push({x:e.x+e.face*30,y:e.y-120,vx:e.face*4.2,vy:0,r:4,life:200});e.cd=110+Math.random()*80;sfx(150,.07,'square',.03);}
      else if(d.sh===2){S.eb.push({x:e.x+e.face*30,y:e.y-160,vx:e.face*3.4,vy:-6.2,g:.2,r:7,life:200});e.cd=170+Math.random()*60;sfx(70,.18,'sawtooth',.05);}
      else e.cd=60;
    }
  });
  S.en=S.en.filter(function(e){return e.dead<80&&e.x>S.cam-150;});
  // balas enemigas
  S.eb.forEach(function(b){b.x+=b.vx;b.y+=b.vy;if(b.g)b.vy+=b.g;b.life--;
    var top=p.y-(p.crouch?100:165);
    if(Math.abs(b.x-p.x)<18&&b.y>top&&b.y<p.y){b.life=0;hurt();}
    if(b.y>GY+8&&b.g)b.life=0;});
  S.eb=S.eb.filter(function(b){return b.life>0&&b.x>S.cam-40&&b.x<S.cam+W+40;});
  // golpes del jugador
  S.bul.forEach(function(b){
    S.en.forEach(function(e){
      if(e.dead||b.dead)return;
      var id=S.en.indexOf(e);if(b.pierce&&b.h[id])return;
      if(Math.abs(b.x-e.x)<34&&b.y>e.y-190&&b.y<e.y){if(b.pierce)b.h[id]=1;else{b.dead=1;b.life=0;}e.hp-=(b.dmg||1);e.hurt=22;e.kv=(b.vx>0?1:-1)*(b.dmg||1)*1.2;sfx(120,.06,'square',.04);
        if(e.hp<=0){e.dead=1;S.score+=100*(e.t+1);}}});
    var B=S.boss;
    if(B&&!B.dead&&!b.dead&&!(b.h&&b.h.boss)&&Math.abs(b.x-B.x)<85&&b.y>B.y-265&&b.y<B.y){if(b.pierce)b.h.boss=1;else{b.dead=1;b.life=0;}B.hp-=(b.dmg||1);B.hurt=8;sfx(100,.06,'square',.05);if(B.hp<=0){B.dead=1;S.bossDead=true;S.score+=2000;endLevel();}}
  });
  // jefe
  var B=S.boss;
  if(B&&!B.dead){
    if(B.hurt>0)B.hurt--;
    var dx2=p.x-B.x,f=dx2>0?1:-1;B.face=f;B.t++;
    if(B.mode===0){ if(Math.abs(dx2)>200)B.x+=f*1.5; B.w=(B.w||0)+.12; if(Math.abs(dx2)<250&&B.cd<=0){B.mode=1;B.t=0;} B.cd--; }
    else if(B.mode===1){ if(B.t>26&&B.t<34&&Math.abs(dx2)<235){ var lowHit=p.crouch; if(!lowHit&&p.y>B.y-100)hurt(); } if(B.t>50){B.mode=0;B.cd=70;} }
    if(B.x<S.cam+300)B.x=S.cam+300;
  }
  // efectos
  S.fx.forEach(function(f){f.life--;});S.fx=S.fx.filter(function(f){return f.life>0;});
}
function endLevel(){
  setTimeout(function(){
    card(N.final,function(){
      var ir=function(ok,n){if(N.episodio)startEp(ok,n);else fin(ok,n);};
      if(CORRIDO){ir(0,0);}else quiz(N.preguntas,function(ok){ir(ok,N.preguntas.length);});
    });
  },700);
}
function fin(ok,n){
  paused=true;S.done=true;
  var sig=!!window['NIVEL'+(N.n+1)];
  ov.innerHTML='<div class="card"><div class="tag">Nivel '+N.n+' completo</div><h2>'+N.nombre+'</h2><p>Puntaje: <b>'+S.score+'</b>'+(n?' · Respuestas correctas: <b>'+ok+' de '+n+'</b>':'')+'</p>'+(sig?'':'<p>El próximo nivel está en construcción.</p>')+(sig?'<button id="nx">Siguiente nivel ▶</button> ':'')+'<button id="ok">Jugar de nuevo</button></div>';
  ov.className='on';document.getElementById('ok').onclick=function(){ov.className='';reset();start(true);};
  var nx=document.getElementById('nx');if(nx)nx.onclick=function(){var u=new URLSearchParams(location.search);u.set('nivel',String(N.n+1));u.set('who',who);location.search=u.toString();};
}
// ---------- dibujo ----------
function frameDraw(img,a,i,x,y,s,flip){
  if(a.k)s=s/a.k;
  var sx=i*a.cw,w=a.cw*s,h=a.ch*s;
  cx.save();cx.translate(x,y-a.foot*s);
  if(flip){cx.scale(-1,1);}
  cx.drawImage(img,sx,0,a.cw,a.ch,-w/2,0,w,h);
  cx.restore();
}
var BGS=[],STRIP=[],F11C=null,X0v=Math.round(SRC_X/2),X1v=Math.round((SRC_X+SRC_W)/2);
function mk(w,h){var c=document.createElement('canvas');c.width=w;c.height=h;return c;}
function prepBG(){
  // cada fondo se reduce una sola vez a 960x540 (escala 1:2): dibujarlo cada cuadro es casi gratis
  var X0=Math.round(SRC_X/2),X1=Math.round((SRC_X+SRC_W)/2);
  N.fondos.forEach(function(f,i){var c=mk(960,540);c.getContext('2d').drawImage(BG[i],0,0,960,540);BGS[i]=c;});
  // costura entre fondos: el palenque queda en el mismo lugar, se funden 160px alrededor
  for(var k=0;k<N.fondos.length-1;k++){
    var st=mk(200,540),g=st.getContext('2d');
    g.drawImage(BGS[k],X1-100,0,180,540,0,0,180,540);
    var t=mk(180,540),tg=t.getContext('2d');
    tg.drawImage(BGS[k+1],X0-80,0,180,540,0,0,180,540);
    var gr=tg.createLinearGradient(0,0,180,0);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(.89,'rgba(0,0,0,1)');gr.addColorStop(1,'rgba(0,0,0,1)');
    tg.globalCompositeOperation='destination-in';tg.fillStyle=gr;tg.fillRect(0,0,180,540);
    g.drawImage(t,20,0);STRIP[k]=st;
  }
  if(IM.f11){F11C=mk(960,540);F11C.getContext('2d').drawImage(IM.f11,164,0,1596,1080,0,0,960,540);}
}
function drawBG(){
  var ix=Math.floor(S.cam/P),n=N.fondos.length,k;
  for(k=ix;k<=ix+2&&k<n;k++){if(BGS[k])cx.drawImage(BGS[k],X0v,0,X1v-X0v,540,Math.round(k*P-S.cam),0,798,540);}
  for(k=Math.max(0,ix-1);k<=ix+2&&k<n-1;k++){if(STRIP[k])cx.drawImage(STRIP[k],Math.round((k+1)*P-100-S.cam),0);}
}
function shadow(x,y,w){cx.fillStyle='rgba(0,0,0,.22)';cx.beginPath();cx.ellipse(x,y+2,w,6,0,0,7);cx.fill();}
var PM=1;
function drawPlayer(){
  PM=(who==='liniers'||who==='guemes')?1.15:1; // 158 px -> 182 px (tamaño de las hojas de ataque nuevas)
  var p=S.p,a=AT[who],img=IM[who],f;
  if(p.inv>0&&Math.floor(p.inv/4)%2)return;
  var mv=Math.abs(p.vx)>.1;
  if(p.air)f=p.vy<0?7:8;
  else if(p.crouch)f=p.flash>0?13:12;
  else if(p.aimUp)f=p.flash>0||true?(mv?15:14):14;
  else if(p.flash>0&&!mv)f=11;
  else if(mv)f=Math.floor(p.walk)%6;
  else f=6;
  var AK=who+'_ataque',AA=IM[AK]?AT[AK]:null,usaAA=false;
  if(AA&&!p.air){
    var M=ATK[AK];
    if(p.sl>0){f=M[p.sk][Math.min(3,Math.floor((1-p.sl/p.slMax)*4))];usaAA=true;}
    else if(p.flash>0&&!mv&&!p.aimUp&&!p.crouch){f=M.shot[Math.min(3,Math.floor((1-p.flash/18)*4))];usaAA=true;}
    else if(p.rl>0&&!mv&&!p.aimUp&&!p.crouch&&p.flash<=0){f=M.rl[Math.min(7,Math.floor((1-p.rl/170)*8))];usaAA=true;}
  }
  if(!usaAA){
    if(p.sl>0&&!p.air){f=10;}
    else if(p.rl>110&&!mv&&!p.air&&!p.crouch&&!p.aimUp){f=12;}
  }
  var NK=null,nfr=0;
  var pr;
  if(p.ht>0&&IM[who+'_aire']){pr=1-p.ht/p.htM;NK=who+'_aire';nfr=p.fall?[5,6,8,9,10,11,11,11][Math.min(7,Math.floor(pr*8))]:[5,6,6,7][Math.min(3,Math.floor(pr*4))];}
  else if(p.sl>0){ // cada golpe usa su hoja nueva si existe; si no, la animacion vieja
    pr=1-p.sl/p.slMax;var kk=p.kind,tb=[[0,6,'_combo'],[6,6,'_combo'],[0,8,'_estocada'],[8,5,'_estocada'],[0,5,'_aire']][kk];
    if(tb&&IM[who+tb[2]]){NK=who+tb[2];nfr=tb[0]+Math.min(tb[1]-1,Math.floor(pr*tb[1]));}
  }
  shadow(p.x-S.cam,p.y,32);
  if(NK){usaAA=true;frameDraw(IM[NK],AT[NK],nfr,p.x-S.cam,p.y,.66,p.face<0);}
  else if(usaAA)frameDraw(IM[AK],AA,f,p.x-S.cam,p.y,.66*PM,p.face<0);
  else frameDraw(img,a,f,p.x-S.cam+(p.sl>0?p.face*8:0),p.y,.66*PM,p.face<0);
  var sx=p.x-S.cam;
  if(p.sl>0&&!NK&&!usaAA){ // estela del sable, segun el tipo de golpe
    var t=1-p.sl/p.slMax,al=Math.sin(Math.min(1,t)*Math.PI),k=p.kind,Rr=GOLPE[k].reach*AR.r;
    cx.save();cx.translate(sx+p.face*30,p.y-(k===3?55:105));if(p.face<0)cx.scale(-1,1);
    cx.strokeStyle='rgba(235,240,250,'+(.15+.8*al)+')';cx.lineWidth=k===2?9:7;cx.lineCap='round';
    if(k===3){ // estocada baja sin sprite: linea corta
      var L1=Rr*(.35+.65*Math.min(1,t*1.6));
      cx.beginPath();cx.moveTo(20,0);cx.lineTo(20+L1,0);cx.stroke();
      cx.strokeStyle='rgba(255,255,255,'+al+')';cx.lineWidth=2;cx.beginPath();cx.moveTo(30,0);cx.lineTo(30+L1,0);cx.stroke();
    }else if(k===4){ // tajo cayendo desde arriba
      cx.beginPath();cx.arc(0,-20,80,-1.9+t*1.4,-.5+t*1.4);cx.stroke();
    }else{
      if(p.cmb){cx.scale(1,-1);cx.translate(0,-30);}
      var rr=k===1?96:90;
      cx.beginPath();cx.arc(0,0,rr*AR.r,-1.15+t*.4,.75+t*.5);cx.stroke();
      cx.strokeStyle='rgba(255,255,255,'+al+')';cx.lineWidth=2;cx.beginPath();cx.arc(0,0,(rr-8)*AR.r,-1.05+t*.4,.65+t*.5);cx.stroke();
    }
    cx.restore();
  }
  // indicador de recarga del mosquete
  var ax=sx,ay=p.y-205;
  if(p.rl>0){cx.strokeStyle='rgba(255,255,255,.85)';cx.lineWidth=4;cx.beginPath();cx.arc(ax,ay,11,-1.57,-1.57+6.283*(1-p.rl/170));cx.stroke();cx.strokeStyle='rgba(0,0,0,.35)';cx.lineWidth=1;cx.beginPath();cx.arc(ax,ay,13.5,0,7);cx.stroke();}
  else{cx.fillStyle='#f1c40f';cx.beginPath();cx.arc(ax,ay,6+Math.sin(frame/8)*1.2,0,7);cx.fill();}
}
function drawEnemy(e){
  var d=ET[e.t],a=AT.enemigos,x=e.x-S.cam,f;
  if(e.dead){cx.globalAlpha=Math.max(0,1-(e.dead-40)/40);f=d.f+5;}
  else if(e.hurt>0){f=d.f+4;x+=(e.hurt%2?3:-3);}
  else f=d.f+Math.floor(e.w)%4;
  if(e.atk>12&&!e.dead){f=d.f; x-=e.face*8*(1-(e.atk-12)/18);} // se echa hacia atras al levantar el sable
  shadow(x,e.y,30);
  frameDraw(IM.enemigos,a,f,x,e.y,a.k?.66:.66*1.18,e.face<0);
  if(e.atk>0&&!e.dead){ // sable enemigo
    cx.save();cx.translate(x+e.face*26,e.y-118);if(e.face<0)cx.scale(-1,1);cx.lineCap='round';
    if(e.atk>12){var q=(30-e.atk)/18; // aviso: hoja en alto con brillo
      cx.strokeStyle='rgba(235,240,250,'+(.4+.5*q)+')';cx.lineWidth=5;cx.beginPath();cx.moveTo(2,-4);cx.lineTo(-10-10*q,-78);cx.stroke();
      if(q>.6){cx.fillStyle='rgba(255,230,120,'+(q-.4)+')';cx.beginPath();cx.arc(-12,-84,6+4*q,0,7);cx.fill();}
    }else if(e.atk>3){var t=(12-e.atk)/9,al=Math.sin(Math.min(1,t)*Math.PI);
      cx.strokeStyle='rgba(255,235,235,'+(.25+.7*al)+')';cx.lineWidth=8;cx.beginPath();cx.arc(-8,-8,96,-1.5+t*1.9,-.9+t*2.0);cx.stroke();
      cx.strokeStyle='rgba(200,40,40,'+al*.7+')';cx.lineWidth=3;cx.beginPath();cx.arc(-8,-8,104,-1.5+t*1.9,-.9+t*2.0);cx.stroke();}
    cx.restore();
  }
  cx.globalAlpha=1;
}
function drawBoss(){
  var B=S.boss;if(!B)return;var a=AT.jefe,x=B.x-S.cam,f;
  if(B.dead){f=7;cx.globalAlpha=Math.max(0,1-B.dead/120);B.dead++;}
  else if(B.hurt>0)f=6;else if(B.mode===1)f=B.t<26?4:5;else f=Math.floor(B.w||0)%4;
  shadow(x,B.y,90);
  frameDraw(IM.jefe,a,f,x,B.y,.9,B.face>0?false:true);
  cx.globalAlpha=1;
  if(!B.dead){cx.fillStyle='rgba(0,0,0,.55)';cx.fillRect(W/2-150,18,300,14);cx.fillStyle='#c0392b';cx.fillRect(W/2-148,20,296*B.hp/N.jefe.hp,10);cx.fillStyle='#fff';cx.font='bold 12px sans-serif';cx.textAlign='center';cx.fillText(N.jefe.nombre,W/2,46);}
}
function drawNPCs(){
  N.npcs.forEach(function(n,i){
    var x=n.x-S.cam;if(x<-100||x>W+100)return;
    shadow(x,GY,22);
    frameDraw(IM.npcs,AT.npcs,n.k*4+Math.floor(frame/18)%4,x,GY,.66,true);
    if(!S.npcDone[i]){cx.font='bold 22px sans-serif';cx.textAlign='center';cx.fillStyle='#f1c40f';cx.strokeStyle='#000';cx.lineWidth=3;cx.strokeText('!',x,GY-200+Math.sin(frame/8)*4);cx.fillText('!',x,GY-200+Math.sin(frame/8)*4);}
  });
}
function drawHUD(){
  cx.textAlign='left';cx.font='bold 16px sans-serif';cx.fillStyle='rgba(0,0,0,.45)';cx.fillRect(8,8,250,50);
  cx.fillStyle='#fff';cx.fillText(({liniers:'Liniers',guemes:'Güemes',belgrano:'Belgrano',artigas:'Artigas'}[who]||who)+'   Puntaje '+S.score,16,28);
  for(var i=0;i<5;i++){cx.fillStyle=i<S.hp?'#e74c3c':'#555';cx.fillRect(16+i*20,36,16,12);}
  cx.fillStyle='#fff';cx.fillText(INF?'♥ ∞':'♥ x'+S.lives,122,47);
  cx.fillStyle='rgba(0,0,0,.45)';cx.fillRect(W-208,8,200,22);cx.fillStyle='#e8c84a';cx.fillRect(W-204,14,192*Math.min(1,S.p.x/LEN),10);
  cx.fillStyle='#fff';cx.font='12px sans-serif';cx.textAlign='right';cx.fillText('Nivel '+N.n+' · '+N.nombre+' '+N.anio,W-12,44);
}
function render(){
  if(S.ep){renderEp();return;}
  cx.clearRect(0,0,W,H);drawBG();drawNPCs();
  S.en.forEach(drawEnemy);drawBoss();drawPlayer();
  S.bul.forEach(function(b){cx.fillStyle='rgba(255,226,122,.35)';cx.fillRect(b.x-S.cam-b.vx*2.2,b.y-2,b.vx*2.2,4);cx.fillStyle='#ffe27a';cx.beginPath();cx.arc(b.x-S.cam,b.y,b.pierce?6:3.5,0,7);cx.fill();});
  S.eb.forEach(function(b){cx.fillStyle=b.g?'#222':'#ff6b4a';cx.beginPath();cx.arc(b.x-S.cam,b.y,b.r,0,7);cx.fill();});
  S.fx.forEach(function(f){if(f.t==='fogonazo'){var k=f.life/f.max;cx.fillStyle='rgba(255,170,40,'+k+')';cx.beginPath();cx.moveTo(f.x-S.cam,f.y-18*k);cx.lineTo(f.x-S.cam+f.f*(70*k+20),f.y);cx.lineTo(f.x-S.cam,f.y+18*k);cx.fill();cx.fillStyle='rgba(255,250,200,'+k+')';cx.beginPath();cx.arc(f.x-S.cam,f.y,12*k,0,7);cx.fill();}
    if(f.t==='humo'){var k=1-f.life/f.max;cx.fillStyle='rgba(235,235,235,'+(.6*(1-k))+')';cx.beginPath();cx.arc(f.x-S.cam+k*20,f.y-k*18,12+k*26,0,7);cx.fill();}});
  drawHUD();
}

// ---------- Episodio: Güemes y el barco varado ----------
function startEp(ok,n){
  S.okQ=ok;S.nQ=n;
  var go=function(){
    S.ep={kills:0,need:6,spawned:0,t:0,en:[],px:110,vy:0,y:GY,air:false,face:1,atk:0,cd:0,hp:5,inv:0,w:0,boarding:false};
    S.cam=0;paused=false;
  };
  card(N.episodio,go);
}
function updateEp(){
  var E=S.ep;frame++;E.t++;
  if(E.boarding)return;
  var L=keys.ArrowLeft||keys.a||pad.l,R=keys.ArrowRight||keys.d||pad.r;
  var vx=0;if(L){vx=-4;E.face=-1;}if(R){vx=4;E.face=1;}
  if(!L&&!R&&Math.abs(pad.ax)>.18){vx=4*Math.max(-1,Math.min(1,pad.ax*1.15));E.face=pad.ax>0?1:-1;}E.px=Math.max(70,Math.min(W-90,E.px+vx));E.mv=vx!==0;if(vx)E.w+=.25;
  if((keys[' ']||keys.z||pad.a)&&!E.air){E.vy=-12;E.air=true;sfx(300,.12,'triangle',.05);}
  if(E.air){E.vy+=.62;E.y+=E.vy;if(E.y>=GY){E.y=GY;E.vy=0;E.air=false;}}
  if((keys.x||keys.j||keys.k||pad.b)&&E.cd<=0){E.atk=16;E.cd=24;sfx(500,.1,'sawtooth',.04);}
  if(E.cd>0)E.cd--;if(E.atk>0)E.atk--;if(E.inv>0)E.inv--;
  if(E.spawned<E.need+2&&E.t>60&&E.t%110===0){E.en.push({x:W+30,hp:1,dead:0,hurt:0,w:0,atk:0,cd:0});E.spawned++;}
  E.en.forEach(function(e){
    if(e.dead){e.dead++;return;}
    var dx=E.px-e.x,d=Math.abs(dx);
    if(e.hurt>0){e.hurt--;return;}
    if(e.atk>0){e.atk--;if(e.atk===12&&d<150&&E.y>GY-70&&E.inv<=0){E.hp--;E.inv=90;sfx(90,.2,'sawtooth',.07);
      if(E.hp<=0){E.hp=5;E.en=[];E.spawned=Math.max(0,E.kills);E.px=110;}}return;}
    if(d>130){e.x+=(dx>0?1:-1)*1.4;e.w+=.14;}else if(e.cd<=0){e.atk=26;e.cd=70;}
    if(e.cd>0)e.cd--;
    // sablazo de Güemes
    if(E.atk>8&&!e.dead){var rel=(e.x-E.px)*E.face;if(rel>0&&rel<260){e.dead=1;E.kills++;S.score+=150;sfx(130,.1,'square',.05);}}
  });
  E.en=E.en.filter(function(e){return e.dead<60;});
  if(E.kills>=E.need&&E.px>560+Math.round((W-960)/2)&&!E.boarding){
    E.boarding=true;S.score+=1000;
    setTimeout(function(){card(N.abordaje,function(){fin(S.okQ,S.nQ);});},500);
  }
}
function renderEp(){
  var E=S.ep;cx.clearRect(0,0,W,H);
  var OFF=Math.round((W-960)/2);
  if(F11C){cx.drawImage(F11C,OFF,0);
    if(OFF>0){cx.drawImage(F11C,0,0,2,540,0,0,OFF+1,H);cx.drawImage(F11C,958,0,2,540,OFF+959,0,OFF+2,H);}}
  E.en.forEach(function(e){
    var f=e.dead?7:e.hurt>0?6:e.atk>0?(e.atk>14?4:5):Math.floor(e.w)%4;
    if(e.dead)cx.globalAlpha=Math.max(0,1-e.dead/60);
    shadow(e.x,GY,30);frameDraw(IM.marinero,AT.marinero,f,e.x,GY,.66,E.px<e.x?true:false);
    cx.globalAlpha=1;
  });
  var f=E.air?(E.vy<0?4:5):E.atk>0?6:E.mv?Math.floor(E.w)%4:7;
  if(!(E.inv>0&&Math.floor(E.inv/4)%2)){shadow(E.px,E.y,90);frameDraw(IM.caballo,AT.caballo,f,E.px,E.y,.85,E.face<0);}
  cx.textAlign='left';cx.font='bold 16px sans-serif';cx.fillStyle='rgba(0,0,0,.45)';cx.fillRect(8,8,300,50);
  cx.fillStyle='#fff';cx.fillText('Güemes · Puntaje '+S.score,16,28);
  for(var i=0;i<5;i++){cx.fillStyle=i<E.hp?'#e74c3c':'#555';cx.fillRect(16+i*20,36,16,12);}
  cx.fillStyle='#fff';cx.font='13px sans-serif';
  cx.fillText(E.kills>=E.need?'¡Al barco! Galopá hacia la nave':'Marineros vencidos: '+E.kills+' / '+E.need,130,47);
  if(E.t<240){cx.fillStyle='rgba(0,0,0,.5)';cx.fillRect(W/2-250,H-50,500,30);cx.fillStyle='#fff';cx.textAlign='center';cx.fillText('X: sablazo · Z/Espacio: saltar · ◀ ▶: galopar',W/2,H-30);}
}
// ---------- loop ----------
var acc=0,last=0;
function loop(t){
  requestAnimationFrame(loop);
  if(state!=='play')return;
  acc+=Math.min(50,t-last);last=t;
  while(acc>=1000/60){acc-=1000/60;if(!paused)update();}
  render();
}
var MUS=null,muted=false,TG=null,TM=null;
// ---------- musica por nivel ----------
// Si el nivel trae N.musica ('archivo.mp3' en assets/audio/) suena ese archivo; si no, un tema de marcha (tambor y pifano) generado por codigo, distinto en cada nivel.
function getAC(){AC=AC||new (window.AudioContext||window.webkitAudioContext)();return AC;}
var TEMAS={
  1:{bpm:112,root:50,modo:'men',seed:11}, 2:{bpm:100,root:45,modo:'men',seed:23}, 3:{bpm:104,root:55,modo:'may',seed:5},
  4:{bpm:116,root:48,modo:'may',seed:41}, 5:{bpm:94,root:52,modo:'pent',seed:7},  6:{bpm:122,root:53,modo:'may',seed:3},
  7:{bpm:84,root:50,modo:'men',seed:17}
};
var ESC={men:[0,2,3,5,7,8,10],may:[0,2,4,5,7,9,11],pent:[0,3,5,7,10]};
var PROG={men:[0,-4,-2,-5],pent:[0,-4,-2,-5],may:[0,-3,-7,-5]};
function iniciarTema(cfg){
  var ac=getAC();if(ac.state==='suspended')ac.resume();
  TG=ac.createGain();TG.gain.value=muted?0:.9;TG.connect(ac.destination);
  var nb=ac.createBuffer(1,ac.sampleRate*.2,ac.sampleRate),nd=nb.getChannelData(0);for(var i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;
  var sc=ESC[cfg.modo],prog=PROG[cfg.modo],rs=cfg.seed;
  function rnd(){rs=(rs*1664525+1013904223)>>>0;return rs/4294967296;}
  function hz(m){return 440*Math.pow(2,(m-69)/12);}
  function pitch(idx){var o=Math.floor(idx/sc.length),d=((idx%sc.length)+sc.length)%sc.length;return cfg.root+12+sc[d]+12*o;}
  // melodia: 4 compases A, repetida con final distinto (8 compases)
  var rit=[[0,4,6,8,12],[0,3,4,8,10,12],[0,2,4,8,12,14],[0,4,8,10,12],[0,6,8,12,14]],mel=[],cur=sc.length+2;
  for(var b=0;b<4;b++){
    var r=rit[Math.floor(rnd()*rit.length)],bar=[],ro=prog[b];
    r.forEach(function(st,ix){
      cur+=Math.floor(rnd()*5)-2;cur=Math.max(sc.length-1,Math.min(sc.length*2+3,cur));
      if(st===0||st===8){ // en tiempos fuertes: nota del acorde
        var best=cur,bd=99;for(var c=cur-3;c<=cur+3;c++){var pc=((pitch(c)-cfg.root-ro)%12+12)%12;if(pc===0||pc===3||pc===4||pc===7){var dd=Math.abs(c-cur);if(dd<bd){bd=dd;best=c;}}}cur=best;}
      var nx=r[ix+1],len=(nx===undefined?16:nx)-st;bar.push({st:st,n:pitch(cur)+ro,len:len});
    });
    mel.push(bar);
  }
  var fin=[{st:0,n:pitch(sc.length+2)+prog[3],len:8},{st:8,n:pitch(sc.length)+prog[3],len:8}];
  function nota(f,t,d,tipo,v,filtro){var o=ac.createOscillator(),g=ac.createGain();o.type=tipo;o.frequency.value=f;
    var out=g;if(filtro){var fl=ac.createBiquadFilter();fl.type='lowpass';fl.frequency.value=filtro;o.connect(fl);fl.connect(g);}else o.connect(g);
    g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(v,t+.015);g.gain.exponentialRampToValueAtTime(0.0001,t+d);g.connect(TG);o.start(t);o.stop(t+d+.05);}
  function redoblante(t,v){var s=ac.createBufferSource();s.buffer=nb;var f=ac.createBiquadFilter();f.type='bandpass';f.frequency.value=1900;f.Q.value=.7;
    var g=ac.createGain();g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(0.0001,t+.09);s.connect(f);f.connect(g);g.connect(TG);s.start(t);s.stop(t+.1);}
  function bombo(t){var o=ac.createOscillator(),g=ac.createGain();o.frequency.setValueAtTime(120,t);o.frequency.exponentialRampToValueAtTime(45,t+.12);
    g.gain.setValueAtTime(.35,t);g.gain.exponentialRampToValueAtTime(0.0001,t+.18);o.connect(g);g.connect(TG);o.start(t);o.stop(t+.2);}
  var dt=60/cfg.bpm/4,t0=ac.currentTime+.15,step=0,bar=0;
  var SN={0:.1,2:.04,4:.16,6:.08,8:.1,10:.04,12:.16,14:.08};
  function tick(){
    while(t0<ac.currentTime+.25){
      var s=step%16,cb=bar%8,ro=prog[cb%4];
      if(SN[s])redoblante(t0,SN[s]);
      if(cb%4===3&&s>=12&&s%1===0)redoblante(t0,.07+.02*(s-12)); // redoble al final de cada 4 compases
      if(s===0||s===8)bombo(t0);
      if(s===0){nota(hz(cfg.root-12+ro),t0,dt*7,'triangle',.22);[0,cfg.modo==='may'?4:3,7].forEach(function(x){nota(hz(cfg.root+ro+x),t0,dt*15,'triangle',.035);});}
      if(s===8)nota(hz(cfg.root-12+ro+7),t0,dt*7,'triangle',.16);
      var m=(cb===7?fin:mel[cb%4]);
      m.forEach(function(x){if(x.st===s)nota(hz(x.n),t0,Math.max(.12,dt*x.len*.9),'square',.05,2600);});
      t0+=dt;step++;if(step%16===0)bar++;
    }
    window.__tema={step:step,bar:bar,t:ac.currentTime};
  }
  tick();TM=setInterval(tick,60);
}
function musica(){
  try{
    var tm=TEMAS[N.n];
    if(N.musica||!tm){
      if(!MUS){MUS=new Audio('assets/audio/'+(N.musica||'marcha_san_lorenzo.mp3'));MUS.loop=true;MUS.volume=.45;}
      MUS.muted=muted; var pr=MUS.play(); if(pr&&pr.catch)pr.catch(function(){});
    }else if(!TM)iniciarTema(tm);
    else{if(AC&&AC.state==='suspended')AC.resume();}
  }catch(e){}
}
// los navegadores arrancan el audio recien tras un toque: retomarlo
['pointerdown','keydown','touchstart'].forEach(function(ev){window.addEventListener(ev,function(){if(AC&&AC.state==='suspended')AC.resume();},{passive:true});});
var lvb=document.getElementById('lv');
if(lvb)lvb.onclick=function(){
  if(ov.className==='on')return;var was=paused;paused=true;var h='<div class="card"><div class="tag">Elegí un nivel</div><h2>Niveles</h2>',i,L;
  for(i=1;i<=9;i++){L=window['NIVEL'+i];if(L)h+='<button class="lvb" data-n="'+i+'">'+i+'. '+L.nombre+(L.n===N.n?' (actual)':'')+'</button><br>';}
  h+='<br><button id="lvx">Volver</button></div>';ov.innerHTML=h;ov.className='on';
  [].forEach.call(ov.querySelectorAll('.lvb'),function(b){b.onclick=function(){var u=new URLSearchParams(location.search);u.set('nivel',b.dataset.n);u.delete('who');location.search=u.toString();};});
  document.getElementById('lvx').onclick=function(){ov.className='';ov.innerHTML='';paused=was;};
};
var mb=document.getElementById('mute');
if(mb)mb.onclick=function(){muted=!muted;mb.textContent=muted?'🔇':'🔊';if(MUS)MUS.muted=muted;if(TG)TG.gain.value=muted?0:.9;};
function start(skip){
  musica();
  state='play';paused=true;
  var go=function(){paused=false;};
  if(skip||CORRIDO)go();else card(N.intro,go);
}
// ---------- entrada ----------
window.addEventListener('keydown',function(e){keys[e.key.length===1?e.key.toLowerCase():e.key]=true;if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight',' '].indexOf(e.key)>=0&&state==='play'&&!paused)e.preventDefault();});
window.addEventListener('keyup',function(e){keys[e.key.length===1?e.key.toLowerCase():e.key]=false;});
[].forEach.call(document.querySelectorAll('[data-pad]'),function(b){
  var k=b.dataset.pad;
  var on=function(e){e.preventDefault();pad[k]=true;b.classList.add('d');},off=function(e){e.preventDefault();pad[k]=false;b.classList.remove('d');};
  b.addEventListener('touchstart',on,{passive:false});b.addEventListener('touchend',off);b.addEventListener('touchcancel',off);
  b.addEventListener('mousedown',on);b.addEventListener('mouseup',off);b.addEventListener('mouseleave',off);
});
if('ontouchstart' in window||Q.has('touch'))document.body.classList.add('touch');
// joystick flotante: aparece donde apoyas el pulgar en la mitad izquierda
(function(){
  var j=document.getElementById('joy'),k=document.getElementById('knob'),id=null,cx0=0,cy0=0;if(!j)return;
  j.className='idle';
  function mv(e){var R=j.offsetWidth/2,dx=e.clientX-cx0,dy=e.clientY-cy0,d=Math.hypot(dx,dy),m=R*.8;
    if(d>m){dx=dx/d*m;dy=dy/d*m;}pad.ax=dx/m;pad.ay=dy/m;k.style.transform='translate('+dx+'px,'+dy+'px)';}
  function end(){id=null;pad.ax=0;pad.ay=0;k.style.transform='';j.className='idle';j.style.left='';j.style.top='';j.style.bottom='';}
  window.addEventListener('pointerdown',function(e){
    if(id!==null||e.pointerType==='mouse'||document.body.classList.contains('menu'))return;
    if(e.clientX>window.innerWidth*.5)return;
    if(e.target.closest&&e.target.closest('button,#ov,#sel'))return;
    var R=j.offsetWidth/2;
    cx0=Math.max(R,Math.min(window.innerWidth*.5-4,e.clientX));cy0=Math.max(R,Math.min(window.innerHeight-R,e.clientY));
    j.className='live';j.style.left=(cx0-R)+'px';j.style.top=(cy0-R)+'px';j.style.bottom='auto';
    id=e.pointerId;e.preventDefault();mv(e);
  },{passive:false});
  window.addEventListener('pointermove',function(e){if(e.pointerId===id){e.preventDefault();mv(e);}},{passive:false});
  window.addEventListener('pointerup',function(e){if(e.pointerId===id)end();});
  window.addEventListener('pointercancel',function(e){if(e.pointerId===id)end();});
  setInterval(function(){if(id!==null&&document.body.classList.contains('menu'))end();},200);
})();
var fsb=document.getElementById('fs');
if(fsb){
  var de=document.documentElement;
  if(!(de.requestFullscreen||de.webkitRequestFullscreen))fsb.style.display='none';
  fsb.onclick=function(){
    var on=document.fullscreenElement||document.webkitFullscreenElement;
    try{
      if(!on){(de.requestFullscreen||de.webkitRequestFullscreen).call(de);
        if(screen.orientation&&screen.orientation.lock)screen.orientation.lock('landscape').catch(function(){});}
      else (document.exitFullscreen||document.webkitExitFullscreen).call(document);
    }catch(e){}
  };
  document.addEventListener('fullscreenchange',function(){fsb.textContent=document.fullscreenElement?'🗗':'⛶';setTimeout(window.fit&&fit,200);});
}
setInterval(function(){document.body.classList.toggle('menu',paused||state!=='play');},120);
// ---------- arranque ----------
var base='assets/nivel1/',lb='assets/nivel'+N.n+'/',eF=N.enemigosAtlas||'enemigos',eD=N.enemigosAtlas?lb:base;
var jefeF=N.jefeAtlas||'jefe',npcsF=N.npcsAtlas||'npcs';
Promise.all([].concat(
  N.fondos.map(function(f,i){return load(lb+'fondos/'+f+'.jpg').then(function(im){BG[i]=im;});}),
  fetch(base+'atlas/atlas.json').then(function(r){return r.json()}).then(function(m){['guemes','caballo'].forEach(function(k){if(m[k])AT[k]=m[k];});['liniers_ataque','guemes_ataque','guemes_combo','guemes_estocada','guemes_aire','guemes_gaucho_combo','guemes_gaucho_estocada','guemes_gaucho_aire'].forEach(function(k){if(m[k]){AT[k]=m[k];load(base+'atlas/'+k+'.webp').then(function(im){IM[k]=im;}).catch(function(){});}});}).catch(function(){}),
  fetch(lb+'atlas/atlas.json').then(function(r){return r.json()}).then(function(m){if(m[jefeF])AT.jefe=m[jefeF];if(m[npcsF])AT.npcs=m[npcsF];if(m[eF])AT.enemigos=m[eF];if(N.extraPlayer)return Promise.all([N.extraPlayer===true?'belgrano':N.extraPlayer,(N.extraPlayer===true?'belgrano':N.extraPlayer)+'_ataque'].map(function(k){AT[k]=m[k];return load(lb+'atlas/'+k+'.webp').then(function(im){IM[k]=im;});}));}).catch(function(){}),
  N.episodio?[load(base+'fondos/F11_Barco_ingles_varado.jpg').then(function(im){IM.f11=im;})]:[],
  ['liniers','guemes','caballo','marinero'].map(function(n){return load(base+'atlas/'+n+'.webp').then(function(im){IM[n]=im;});}),
  [load(eD+'atlas/'+eF+'.webp').then(function(im){IM.enemigos=im;})],
  [load(lb+'atlas/'+jefeF+'.webp').then(function(im){IM.jefe=im;}),(N.npcs.length?load(lb+'atlas/'+npcsF+'.webp').then(function(im){IM.npcs=im;}):Promise.resolve())]
)).then(function(){
  prepBG();document.getElementById('loading').style.display='none';
  var sel=document.getElementById('sel');sel.style.display='flex';
  [].forEach.call(sel.querySelectorAll('button'),function(b){b.onclick=function(){who=b.dataset.who;sel.style.display='none';reset();start();};});
  if(N.forceWho){who=N.forceWho;sel.style.display='none';reset();start();}
  else if(Q.get('who')){who=Q.get('who');sel.style.display='none';reset();start();}
  else reset();
  window.__G={ST:function(){return STRIP},S:function(){return S},keys:keys,startEp:startEp};
  requestAnimationFrame(loop);
}).catch(function(e){document.getElementById('loading').textContent='No se pudo cargar: '+e;});
})();
