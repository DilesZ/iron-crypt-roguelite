(()=>{
  const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],NS='http://www.w3.org/2000/svg',reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const symbols=[['dagger','Daga',21],['sword','Espada',16],['shield','Escudo',17],['potion','Poción',14],['coin','Ficha',16],['skull','Calavera',10],['wild','Comodín',6]].map(([id,name,weight])=>({id,name,weight}));
  const roles={
    templar:{name:'Templario',role:'Vanguardia',asset:'gothic-knight-templar.png',skill:'+1 daño con armas',cost:0},
    bishop:{name:'Obispo',role:'Sanador',asset:'gothic-bishop.png',skill:'+1 cura por poción',cost:12},
    monk:{name:'Monje',role:'Defensor',asset:'gothic-hooded-monk.png',skill:'+3 defensa con escudos',cost:13},
    keeper:{name:'Guardián',role:'Baluarte',asset:'gothic-cathedral-keeper.png',skill:'recibes 1 daño menos',cost:15},
    choir:{name:'Corista',role:'Apoyo',asset:'gothic-choir-boy.png',skill:'+1 ficha por cada ficha',cost:14}
  };
  const foes={
    bones:{name:'Esqueleto',asset:'assets/actors/skeleton/idle.png',hp:8},
    bat:{name:'Murciélago infernal',asset:'assets/gothic-pack/assets/enemies/gothic-demon-bat.png',hp:7},
    revenant:{name:'Revenante ósea',asset:'assets/gothic-pack/assets/enemies/gothic-bone-revenant.png',hp:12},
    angel:{name:'Ángel caído',asset:'assets/gothic-pack/assets/enemies/gothic-fallen-angel.png',hp:16},
    specter:{name:'Espectro de ceniza',asset:'assets/gothic-pack/assets/enemies/gothic-shadow-specter.png',hp:16},
    gargoyle:{name:'Gárgola despierta',asset:'assets/gothic-pack/assets/enemies/gothic-gargoyle-awakened.png',hp:22}
  };
  const maps=[
    {name:'CRIPTA DE LOS HUESOS',encounter:'Los guardianes del osario',trait:'Manada · +1 ataque por enemigo extra',atk:2,reward:11,members:['bones','bat'],mechanic:'pack',tint:'#7691bb',sky:['#25263b','#66505e','#bb7951'],building:'gothic-crypt-entrance.png',door:'gothic-stone-altar.png',decor:'gothic-gargoyle.png',prop:'gothic-iron-candelabra.png',floor:'gothic-stone-floor.png'},
    {name:'CLAUSTRO ANEGADO',encounter:'La guardia del agua negra',trait:'Salto · +2 si no alzas escudo',atk:3,reward:13,members:['bat','bat','bones'],mechanic:'leap',tint:'#407f9b',sky:['#132d42','#285669','#527b7c'],building:'gothic-flying-buttress.png',door:'gothic-bell-tower.png',decor:'gothic-rose-window.png',prop:'gothic-votive-candles.png',floor:'gothic-crypt-stone.png'},
    {name:'NAVE CARMESÍ',encounter:'El coro de los caídos',trait:'Maldición · cada calavera añade 2 daño',atk:4,reward:16,members:['angel','bat','bat'],mechanic:'curse',tint:'#a34353',sky:['#351b31','#733647','#c16b51'],building:'gothic-cathedral-facade.png',door:'gothic-stone-altar.png',decor:'gothic-rose-window.png',prop:'gothic-sacred-book.png',floor:'gothic-nave-carpet.png'},
    {name:'CATACUMBAS DE CENIZA',encounter:'La procesión velada',trait:'Vampirismo · roba vida si no haces daño',atk:5,reward:19,members:['specter','revenant','bat'],mechanic:'drain',tint:'#72627f',sky:['#292438','#574553','#988179'],building:'gothic-bell-tower.png',door:'gothic-crypt-entrance.png',decor:'gothic-pillar.png',prop:'gothic-rosary.png',floor:'gothic-stained-glass-tile.png'},
    {name:'BASTIÓN DE HIERRO',encounter:'Los perros de la muralla',trait:'Ira · +1 ataque tras cada turno',atk:5,reward:23,members:['gargoyle','revenant','revenant'],mechanic:'rage',tint:'#b36a3e',sky:['#33212a','#754331','#cb8050'],building:'gothic-flying-buttress.png',door:'gothic-bell-tower.png',decor:'gothic-gargoyle.png',prop:'gothic-holy-chalice.png',floor:'gothic-checkered-marble.png'},
    {name:'TRONO DEL REY HUECO',encounter:'El rey y su guardia final',trait:'Jefe · ira creciente y robo de vida',atk:7,reward:35,members:['gargoyle','angel','specter'],mechanic:'boss',tint:'#c14b43',sky:['#241622','#5f2e3b','#bd5945'],building:'gothic-cathedral-facade.png',door:'gothic-stone-altar.png',decor:'gothic-gargoyle.png',prop:'gothic-holy-chalice.png',floor:'gothic-stained-glass-tile.png'}
  ];
  const gearList=[
    {id:'silver-edge',name:'Filo de plata',slot:'Arma',cost:10,skill:'+2 daño por daga y espada',effect:'weapon'},
    {id:'bell-mail',name:'Cota de campana',slot:'Armadura',cost:12,skill:'reduce en 2 cada golpe recibido',effect:'armor'},
    {id:'ash-rosary',name:'Rosario de ceniza',slot:'Amuleto',cost:11,skill:'+2 cura por poción',effect:'heal'},
    {id:'votive-key',name:'Llave votiva',slot:'Amuleto',cost:13,skill:'+1 ficha por símbolo de oro',effect:'coin'}
  ];
  const relics=[
    {id:'dagger',name:'Acero dentado',desc:'+2 daño por daga',cost:8},{id:'sword',name:'Filo rúnico',desc:'+3 daño por espada',cost:9},
    {id:'shield',name:'Broquel pesado',desc:'+2 defensa por escudo',cost:8},{id:'potion',name:'Tónico rojo',desc:'+2 cura por poción',cost:8},
    {id:'heart',name:'Corazón de roble',desc:'+8 vida máxima y cura',cost:12},{id:'coin',name:'Bolsa mimética',desc:'+1 ficha por símbolo de oro',cost:8},
    {id:'ward',name:'Sello de hueso',desc:'reduce la maldición en 2',cost:9}
  ];
  let game,audioContext=null,soundOn=false,enemySignature='';
  const bestKey='ironCryptBestV1',streakKey='ironCryptDailyStreakV1',streakDateKey='ironCryptDailyStreakDateV1';
  const bestRead=()=>{try{return Number(localStorage.getItem(bestKey))||0;}catch{return 0;}};
  function streakRead(){try{return Math.max(0,Number(localStorage.getItem(streakKey))||0);}catch{return 0;}}
  function seeded(seed){let n=2166136261;for(const c of seed)n=Math.imul(n^c.charCodeAt(0),16777619);n>>>=0;if(!n)n=0x9e3779b9;return()=>{n^=n<<13;n^=n>>>17;n^=n<<5;return(n>>>0)/4294967296;};}
  function validDate(v){if(!/^\d{4}-\d{2}-\d{2}$/.test(v||''))return null;const t=Date.parse(v+'T00:00:00Z');return Number.isFinite(t)&&new Date(t).toISOString().slice(0,10)===v?v:null;}
  function today(){const p=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Madrid',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date()).map(x=>[x.type,x.value]));return p.year+'-'+p.month+'-'+p.day;}
  function dateLabel(v){return new Intl.DateTimeFormat('es-ES',{dateStyle:'long',timeZone:'Europe/Madrid'}).format(new Date(v+'T00:00:00Z'));}
  function recordStreak(){if(game.mode!=='daily'||game.date!==today())return streakRead();try{const old=localStorage.getItem(streakDateKey);if(old===game.date)return streakRead();const prev=new Date(game.date+'T00:00:00Z');prev.setUTCDate(prev.getUTCDate()-1);const value=old===prev.toISOString().slice(0,10)?streakRead()+1:1;localStorage.setItem(streakKey,String(value));localStorage.setItem(streakDateKey,game.date);return value;}catch{return streakRead();}}
  const rng=()=>game?.rng?game.rng():Math.random();
  function roll(source=rng){let n=source()*100;for(const s of symbols){n-=s.weight;if(n<0)return s;}return symbols[0];}
  const mapNow=()=>maps[Math.min(game.floor,maps.length-1)],alive=()=>game.enemies.filter(e=>e.hp>0);
  const hpNow=()=>game.enemies.reduce((s,e)=>s+e.hp,0),hpMax=()=>game.enemies.reduce((s,e)=>s+e.maxHp,0);
  const has=id=>game.party.some(x=>x.id===id);
  function node(tag,attrs={},text=''){const e=document.createElementNS(NS,tag);for(const[k,v]of Object.entries(attrs))e.setAttribute(k,String(v));if(text)e.textContent=text;return e;}
  function href(q,path){$(q).setAttribute('href',path);}
  function mapScene(){
    const m=mapNow();$('#mapName').textContent=m.name;$('#enemyName').textContent=m.encounter.toUpperCase();$('#enemyTrait').textContent=m.trait.toUpperCase();$('#biomeTint').setAttribute('fill',m.tint);
    m.sky.forEach((c,i)=>$('#screenSky').children[i]?.setAttribute('stop-color',c));
    href('#mapBuilding','assets/gothic-pack/assets/buildings/'+m.building);href('#mapDoor','assets/gothic-pack/assets/buildings/'+m.door);href('#mapDecoration','assets/gothic-pack/assets/environment/'+m.decor);
    const folder=/^(gothic-votive|gothic-sacred|gothic-rosary|gothic-holy)/.test(m.prop)?'items/':'environment/';
    href('#mapProp','assets/gothic-pack/assets/'+folder+m.prop);href('#floorTile','assets/gothic-pack/assets/tilesets/'+m.floor);
    const scene=$('#scene');scene.classList.remove('map-enter');void scene.getBoundingClientRect();scene.classList.add('map-enter');
  }
  function drawParty(){
    const root=$('#partySprites');root.replaceChildren();const count=game.party.length,step=Math.min(91,330/Math.max(1,count-1)),start=260-step*(count-1)/2;
    game.party.forEach((member,i)=>{const x=start+i*step,g=node('g',{class:'party-member hero-idle',id:'party-'+member.id,style:'animation-delay:'+(i*.13)+'s'});
      g.append(node('ellipse',{cx:x,cy:306,rx:38,ry:8,fill:'#090a0d',opacity:'.72'}));
      g.append(node('image',{href:'assets/gothic-pack/assets/characters/'+roles[member.id].asset,x:x-45,y:173,width:90,height:138,preserveAspectRatio:'xMidYMid meet',class:'pixel-asset'}));
      g.append(node('text',{x,y:322,'text-anchor':'middle',fill:'#f0d7a2','font-size':9,'font-weight':'bold','paint-order':'stroke',stroke:'#21150f','stroke-width':3},roles[member.id].name.toUpperCase()));root.append(g);
    });
  }
  function drawEnemies(){
    const list=alive(),sig=list.map(e=>e.id).join('|');if(sig===enemySignature)return;enemySignature=sig;
    const root=$('#enemySprites');root.replaceChildren();const step=Math.min(132,310/Math.max(1,list.length-1)),start=752-step*(list.length-1)/2;
    list.forEach((enemy,i)=>{const x=start+i*step,art=foes[enemy.id],g=node('g',{class:'enemy-member foe-idle',id:'enemy-'+i,style:'animation-delay:'+(i*.16)+'s'});
      g.append(node('ellipse',{cx:x,cy:306,rx:40,ry:8,fill:'#090a0d',opacity:'.74'}));
      g.append(node('image',{href:art.asset,x:x-52,y:166,width:104,height:145,preserveAspectRatio:'xMidYMid meet',class:'pixel-asset'}));
      g.append(node('text',{x,y:322,'text-anchor':'middle',fill:'#f4b998','font-size':8,'font-weight':'bold','paint-order':'stroke',stroke:'#241515','stroke-width':3},art.name.toUpperCase()));root.append(g);
    });
  }
  function setReel(i,s){
    game.reels[i]=s;const c=$('#center-'+i);if(!c)return;c.setAttribute('href','#icon-'+s.id);
    $('#top-'+i).setAttribute('href','#icon-'+roll(()=>Math.random()).id);$('#bottom-'+i).setAttribute('href','#icon-'+roll(()=>Math.random()).id);$('#name-'+i).textContent=s.name.toUpperCase();
  }
  function buildReels(){
    const root=$('#reels');root.replaceChildren();const n=game.reelCount,start=(1000-(n*160+(n-1)*18))/2;
    for(let i=0;i<n;i++){const x=start+i*178,g=node('g',{class:'reel',id:'reel-'+i,role:'button',tabindex:'0','aria-label':'Rodillo '+(i+1),'aria-pressed':'false'});
      g.innerHTML='<rect x="'+(x+2)+'" y="388" width="160" height="122" rx="8" fill="#110d0a" opacity=".8"/><rect x="'+x+'" y="385" width="160" height="122" rx="8" fill="#b48238" stroke="#f2d28a" stroke-width="2"/><rect x="'+(x+5)+'" y="390" width="150" height="112" rx="5" fill="url(#reelPaper)" stroke="#49351f" stroke-width="3"/><text class="slot-number" x="'+(x+13)+'" y="402">0'+(i+1)+'</text><text class="slot-name" id="name-'+i+'" x="'+(x+147)+'" y="402" text-anchor="end">DAGA</text><path d="M'+(x+10)+' 408h140M'+(x+10)+' 489h140" stroke="#65492c" stroke-opacity=".35"/><use class="slot-top" id="top-'+i+'" href="#icon-shield" x="'+(x+61)+'" y="403" width="38" height="38"/><rect x="'+(x+9)+'" y="437" width="142" height="27" rx="3" class="payline"/><use class="slot-center" id="center-'+i+'" href="#icon-dagger" x="'+(x+53)+'" y="426" width="54" height="54"/><use class="slot-bottom" id="bottom-'+i+'" href="#icon-coin" x="'+(x+61)+'" y="461" width="38" height="38"/><rect class="shine" x="'+(x+8)+'" y="391" width="30" height="109" fill=\"#fff\" opacity=\".12\"/><circle cx=\"'+(x+80)+'\" cy=\"496\" r=\"3\" fill=\"#87602c\"/>';
      if(n===1)g.setAttribute('transform','translate(500 447) scale(1.32) translate(-500 -447)');root.append(g);setReel(i,game.reels[i]);g.addEventListener('click',()=>toggleHold(i));g.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&!e.repeat){e.preventDefault();e.stopPropagation();toggleHold(i);}});
    }
  }
  function holdLimit(){return Math.min(2,Math.max(0,game.reelCount-1));}
  function nextOpen(){while(game.stopped<game.reelCount&&game.held.has(game.stopped))game.stopped++;return game.stopped;}
  function update(){
    const m=mapNow(),h=hpNow(),max=hpMax(),count=alive().length;
    $('#floor').textContent=String(game.floor+1).padStart(2,'0');$('#gold').textContent=game.gold;$('#best').textContent=bestRead()||'—';$('#dailyStreak').textContent=streakRead();
    $('#enemyHp').textContent=count+' en pie · '+h+' / '+max;$('#enemyBar').setAttribute('width',String(max?172*h/max:0));
    $('#playerHp').textContent=game.hp+' / '+game.maxHp;$('#playerBar').setAttribute('width',String(172*game.hp/game.maxHp));
    $('#buildStatus').textContent=game.party.length+' '+(game.party.length===1?'MIEMBRO':'MIEMBROS')+' · '+game.reelCount+' / 5 RODILLOS';
    $('#buildLine').textContent=game.reelCount+' '+(game.reelCount===1?'rodillo':'rodillos')+' · Daga '+game.up.dagger+' · Espada '+game.up.sword+' · Escudo '+game.up.shield+' · Cura '+game.up.potion+' · Fichas +'+game.up.coin;
    $('#partyLine').textContent=game.party.map(x=>roles[x.id].name+' ('+roles[x.id].skill+')').join(' · ');
    const gear=Object.values(game.equipment).filter(Boolean);$('#gearLine').textContent=gear.length?gear.map(x=>x.name).join(' · '):'Sin equipo';
    $('#turnLabel').textContent=game.spinning?'FIJA '+Math.min(game.reelCount,game.stopped+1)+' / '+game.reelCount:game.streak?'RACHA ×'+game.streak+' · TURNO '+game.turn:'TURNO '+game.turn+' · TU DESTINO';
    $('#slotStatus').textContent=game.spinning?'PULSA PARA FIJAR EL SIGUIENTE':'UN GIRO POR TURNO · MEJORA EN LA TIENDA';
    $('#holdStatus').textContent='RESERVAS '+game.held.size+' / '+holdLimit();$('#spin').textContent=game.spinning?'Parar '+Math.min(game.reelCount,game.stopped+1)+' / '+game.reelCount:'Girar';
    $('#spin').disabled=game.over;$('#message').textContent=game.log;
    $('#runHint').textContent=game.mode==='daily'?'Reto diario · '+dateLabel(game.date)+' · mismas tiradas para todos':'Desbloquea hasta 5 rodillos · teclas 1–5 para reservar · espacio para girar';
    $('#dailyBtn').setAttribute('aria-pressed',String(game.mode==='daily'));
    const current=game.spinning?nextOpen():-1;
    for(let i=0;i<game.reelCount;i++){const r=$('#reel-'+i);if(!r)continue;r.classList.toggle('held',game.held.has(i));r.classList.toggle('current',i===current);r.setAttribute('aria-pressed',String(game.held.has(i)));r.setAttribute('aria-label','Rodillo '+(i+1)+': '+game.reels[i].name+(game.held.has(i)?', reservado':'')+'. Pulsa para '+(game.held.has(i)?'liberarlo':'reservarlo'));}
    drawEnemies();
  }
  function refreshScene(){mapScene();enemySignature='';update();drawParty();}
  function toggleHold(i){
    if(game.over||game.spinning)return;
    if(game.held.has(i)){game.held.delete(i);game.log='Rodillo '+(i+1)+' liberado.';sound('tap');}
    else if(game.held.size<holdLimit()){game.held.add(i);game.log=game.reels[i].name+' reservado para el siguiente turno.';sound('hold');}
    else{game.log=holdLimit()?'La runa solo alcanza a '+holdLimit()+' rodillos.':'Desbloquea un segundo rodillo para reservar símbolos.';sound('deny');}
    update();
  }
  function targets(){
    if(game.mode==='daily')return Array.from({length:5},(_,i)=>roll(seeded('iron-crypt:'+game.date+':'+game.floor+':'+game.turn+':'+i)));
    return Array.from({length:5},()=>roll(Math.random));
  }
  function flash(q,cls,duration){const e=$(q);if(!e)return;e.classList.remove(cls);void e.getBoundingClientRect();e.classList.add(cls);setTimeout(()=>e.classList.remove(cls),duration);}
  function spin(){
    if(game.over)return;
    if(!game.spinning){
      game.spinTargets=targets().slice(0,game.reelCount);for(const i of game.held)game.spinTargets[i]=game.reels[i];
      game.spinning=true;game.stopped=0;for(let i=0;i<game.reelCount;i++)if(!game.held.has(i))$('#reel-'+i).classList.add('reel-roll');nextOpen();
      game.timer=setInterval(()=>{for(let i=game.stopped;i<game.reelCount;i++)if(!game.held.has(i))setReel(i,roll(Math.random));},reduced?420:135);
      game.log='Los rodillos giran. Decide cuándo fijar cada símbolo.';sound('spin');update();return;
    }
    const i=nextOpen();if(i>=game.reelCount){clearInterval(game.timer);game.spinning=false;resolve();return;}
    $('#reel-'+i).classList.remove('reel-roll');setReel(i,game.spinTargets[i]);flash('#reel-'+i,'settled',260);sound('stop',i);game.stopped=i+1;nextOpen();
    if(game.stopped>=game.reelCount){clearInterval(game.timer);game.spinning=false;sound('resolve');resolve();}
    else{game.log='Rodillo '+(i+1)+' fijado en '+game.reels[i].name+'.';update();}
  }
  function textFx(value,x,y,color='#ffe296'){const t=node('text',{x,y,'text-anchor':'middle',fill:color,class:'fx-number'},value);$('#fx-layer').append(t);setTimeout(()=>t.remove(),1000);}
  function burst(x,y,color='#f3c55f',amount=12){const root=$('#fx-layer');for(let i=0;i<amount;i++){const a=Math.PI*2*i/amount+Math.random()*.3,d=18+Math.random()*32,p=node('circle',{cx:x,cy:y,r:1+Math.random()*2.5,fill:color,class:'fx-particle'});p.style.setProperty('--dx',Math.cos(a)*d+'px');p.style.setProperty('--dy',(Math.sin(a)*d-14)+'px');root.append(p);setTimeout(()=>p.remove(),700);}}
  function sound(kind,index=0){
    if(!soundOn)return;try{const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)return;audioContext??=new Audio();if(audioContext.state==='suspended')audioContext.resume();const now=audioContext.currentTime,seq={spin:[[110,.18,'sawtooth']],stop:[[300+index*62,.1,'triangle']],tap:[[420,.045,'triangle']],hold:[[620,.12,'sine']],deny:[[125,.13,'square']],hit:[[92,.16,'sawtooth']],coin:[[740,.1,'sine'],[990,.14,'sine']],heal:[[520,.11,'sine'],[780,.15,'sine']],resolve:[[360,.1,'triangle'],[540,.12,'triangle'],[810,.2,'sine']],win:[[520,.15,'sine'],[660,.15,'sine'],[790,.2,'sine'],[1050,.28,'sine']],curse:[[180,.12,'square'],[110,.19,'sawtooth']]},notes=seq[kind]||[];notes.forEach(([hz,d,w],i)=>{const o=audioContext.createOscillator(),g=audioContext.createGain(),t=now+i*.09;o.type=w;o.frequency.setValueAtTime(hz,t);if(kind==='spin')o.frequency.exponentialRampToValueAtTime(190,t+d);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.055,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(audioContext.destination);o.start(t);o.stop(t+d+.02);});}catch{}
  }
  function updateSound(){const b=$('#soundBtn');b.setAttribute('aria-pressed',String(soundOn));b.textContent=soundOn?'♫ sonido ON':'♫ sonido OFF';b.title=soundOn?'Silenciar efectos de sonido':'Activar efectos de sonido';}
  function countRoll(){
    const counts=Object.fromEntries(symbols.map(s=>[s.id,0]));game.reels.forEach(s=>counts[s.id]++);const wilds=counts.wild;delete counts.wild;let target=null;
    if(wilds){const score=id=>({dagger:game.up.dagger+4,sword:game.up.sword+4,shield:game.up.shield+2,potion:game.up.potion+(game.hp<game.maxHp?5:0),coin:1+game.up.coin}[id]*(counts[id]||0));target=['dagger','sword','shield','potion','coin'].sort((a,b)=>score(b)-score(a))[0];counts[target]=(counts[target]||0)+wilds;}
    return{counts,effective:game.reels.map(s=>s.id==='wild'?target:s.id)};
  }
  function applyDamage(amount){let left=amount;for(const e of game.enemies){if(left<=0)break;if(e.hp<=0)continue;const hit=Math.min(e.hp,left);e.hp-=hit;left-=hit;}}
  function animateParty(cls,duration){$$('.party-member').forEach(e=>flash('#'+e.id,cls,duration));}
  function resolve(){
    const m=mapNow(),aliveBefore=alive().length,{counts,effective}=countRoll();
    const line=effective.length>=3&&effective.some((id,i)=>i<effective.length-2&&id&&id===effective[i+1]&&id===effective[i+2]);
    const jackpot=effective.length===5&&effective.every(id=>id===effective[0]),critical=Object.values(counts).some(n=>n>=3)||line||jackpot;
    game.streak=critical?Math.min(5,game.streak+1):0;const streakDmg=critical?Math.max(0,game.streak-1)*3:0;
    let dmg=(counts.dagger||0)*game.up.dagger+(counts.sword||0)*game.up.sword,block=(counts.shield||0)*game.up.shield,heal=(counts.potion||0)*game.up.potion,loot=(counts.coin||0)*(1+game.up.coin),curse=counts.skull||0;
    if(counts.dagger>=2)dmg+=5;if(counts.sword>=2)dmg+=8;if(counts.shield>=2)block+=4;if(counts.potion>=2)heal+=4;if(counts.coin>=2)loot+=2;
    if(counts.dagger>=3)dmg+=12;if(counts.sword>=3)dmg+=18;if(counts.shield>=3)block+=10;if(counts.potion>=3)heal+=10;if(counts.coin>=3)loot+=5;
    if(line)dmg+=8;if(streakDmg)dmg+=streakDmg;if(jackpot){dmg+=20;loot+=20;}
    if(has('templar')&&dmg)dmg++;if(has('bishop'))heal+=counts.potion||0;if(has('monk')&&counts.shield)block+=3;if(has('choir'))loot+=counts.coin||0;
    if(game.equipment.weapon&&dmg)dmg+=2*((counts.dagger||0)+(counts.sword||0));if(game.equipment.heal)heal+=2*(counts.potion||0);if(game.equipment.coin)loot+=counts.coin||0;
    dmg=Math.max(0,Math.floor(dmg));block=Math.max(0,Math.floor(block));heal=Math.max(0,Math.floor(heal));loot=Math.max(0,Math.floor(loot));
    if(line||jackpot){const first=jackpot?0:effective.findIndex((id,i)=>i<effective.length-2&&id&&id===effective[i+1]&&id===effective[i+2]),last=jackpot?4:first+2;for(let i=first;i<=last;i++)flash('#reel-'+i,'settled',700);burst(506,450,jackpot?'#fff0a1':'#9ee3a1',jackpot?32:20);}
    applyDamage(dmg);game.damage+=dmg;const gotHeal=Math.min(heal,Math.max(0,game.maxHp-game.hp));game.hp+=gotHeal;game.gold+=loot;game.coins+=loot;game.held.clear();
    if(dmg){animateParty('hero-attack',300);$$('.enemy-member').forEach(e=>flash('#'+e.id,'foe-hit',500));flash('#scene','screen-hit',480);textFx((jackpot?'¡JACKPOT! ':line?'¡LÍNEA! ':critical?'¡CRÍTICO! ':'')+'−'+dmg,760,174);burst(754,226,jackpot?'#fff0a1':'#ffd472',jackpot?25:15);sound(jackpot?'win':'hit');}
    if(gotHeal){textFx('+'+gotHeal,260,173,'#b8e889');burst(260,236,'#b7df83',10);sound('heal');}
    if(loot){textFx('+'+loot+' ✦',500,160,'#ffe18b');burst(500,225,'#f3c55f',10);sound('coin');}
    drawEnemies();update();
    if(hpNow()===0){game.gold+=m.reward;game.coins+=m.reward;game.log=m.encounter+' derrotado. +'+m.reward+' fichas. La tienda está abierta.';sound('win');update();if(game.floor===maps.length-1){game.over=true;update();end(true);}else shop();return;}
    const living=alive().length;let incoming=m.atk+(m.mechanic==='pack'?Math.max(0,living-1):0);
    if(m.mechanic==='leap'&&!block)incoming+=2;if(m.mechanic==='rage'||m.mechanic==='boss'){game.rage=Math.min(7,game.rage+1);incoming+=game.rage;}
    incoming+=Math.max(0,curse*2-game.up.ward);const siphon=(m.mechanic==='drain'||m.mechanic==='boss')&&!dmg?2:0;
    if(has('keeper'))incoming=Math.max(0,incoming-1);if(game.equipment.armor)incoming=Math.max(0,incoming-2);incoming=Math.max(0,incoming-block);
    game.hp=Math.max(0,game.hp-incoming-siphon);game.turn++;
    if(incoming+siphon){animateParty('foe-hit',500);flash('#scene','screen-hit',480);textFx('−'+(incoming+siphon),260,173,'#ff8873');burst(260,235,'#e26453',12);sound(curse?'curse':'hit');}
    const fell=living<aliveBefore?' · '+(aliveBefore-living)+' enemigo abatido':'';
    game.log=(jackpot?'¡JACKPOT! +20 fichas · ':line?'¡LÍNEA! +8 daño · ':critical?'¡CRÍTICO! · ':'')+(streakDmg?'racha +'+streakDmg+' · ':'')+(dmg?dmg+' daño · ':'')+(block?block+' defensa · ':'')+(gotHeal?'+'+gotHeal+' vida · ':'')+(loot?'+'+loot+' fichas · ':'')+(curse?'maldición +'+Math.max(0,curse*2-game.up.ward)+' · ':'')+(siphon?'el espectro roba 2 · ':'')+'recibes '+(incoming+siphon)+' daño.'+fell;
    update();if(!game.hp){game.over=true;end(false);}
  }
  function setDailyUrl(date){const u=new URL(location.href);if(date)u.searchParams.set('daily',date);else u.searchParams.delete('daily');history.replaceState(null,'',u);}
  function startDaily(date=today()){const valid=validDate(date);if(!valid)return;if(game&&!game.over&&$('#modal').hidden&&(game.floor||game.turn>1||game.spinning)&&!confirm('Empezar el reto diario reiniciará esta partida. ¿Continuar?'))return;setDailyUrl(valid);fresh(false,valid);}
  function startClassic(){setDailyUrl(null);fresh();}
  async function share(){
    if(game.mode!=='daily')return;const u=new URL(location.href);u.searchParams.set('daily',game.date);
    const score=game.gold+game.floor*10+game.damage,result=game.floor===maps.length-1&&game.hp?'¡Cripta conquistada!':'Región '+(game.floor+1);
    const msg='🗡️ LA CRIPTA DE HIERRO\nReto diario · '+dateLabel(game.date)+'\n'+result+' · '+score+' puntos · '+game.damage+' de daño.\nRacha diaria: '+streakRead()+' días.\n¿Puedes superar mi resultado?';
    const button=$('#shareRun'),field=$('#shareFallback'),payload=msg+'\n'+u.href;field.hidden=true;field.value='';
    try{if(navigator.share){await navigator.share({title:'Reto diario · La cripta de hierro',text:msg,url:u.href});button.textContent='Resultado compartido';}
      else{let copied=false;try{if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(payload);copied=true;}}catch{}
        if(!copied){field.value=payload;field.hidden=false;field.focus();field.select();copied=document.execCommand('copy');if(!copied){button.textContent='Texto listo para copiar';return;}field.hidden=true;button.focus();}
        button.textContent='¡Copiado! Comparte el reto';}
      setTimeout(()=>{if(button.isConnected)button.textContent='Compartir reto';},2200);
    }catch(error){if(error.name!=='AbortError'){field.value=payload;field.hidden=false;field.focus();field.select();button.textContent='Texto listo para copiar';}}
  }
  function recruitId(){const available=['bishop','monk','keeper','choir'].filter(id=>!has(id));return available.length?available[(game.floor+game.party.length-1)%available.length]:null;}
  function shop(){
    const offers=[];$('#shareRun').hidden=true;$('#shareFallback').hidden=true;$('#modalTitle').textContent='La tienda del umbral';
    $('#modalText').textContent='Una victoria te da una elección. Tienes '+game.gold+' fichas; puedes salir sin comprar.';
    if(game.reelCount<5)offers.push({kind:'reel',id:'reel',name:'Desbloquear rodillo '+(game.reelCount+1),desc:'Añade un símbolo a cada giro. La fuerza de tu tirada crece.',cost:8+(game.reelCount-1)*3});
    const id=game.party.length<4?recruitId():null;if(id){const r=roles[id];offers.push({kind:'recruit',id,name:'Reclutar: '+r.name,desc:r.role+' · '+r.skill,cost:r.cost});}
    const item=gearList.find(x=>!game.owned.includes(x.id));if(item)offers.push({kind:'gear',id:item.id,name:item.name+' · '+item.slot,desc:item.skill,cost:item.cost});
    const pool=relics.filter(x=>x.id!=='heart'||game.maxHp<64),upgrade=pool[Math.floor(rng()*pool.length)];offers.push({kind:'relic',id:upgrade.id,name:upgrade.name,desc:upgrade.desc,cost:upgrade.cost});
    const choices=$('#choices');choices.replaceChildren();
    for(const o of offers){
      const b=document.createElement('button');b.type='button';b.className='choice';b.disabled=game.gold<o.cost;
      const title=document.createElement('strong');title.textContent=o.name;const price=document.createElement('span');price.className='choice-price';price.textContent=o.cost+' fichas';const desc=document.createElement('small');desc.textContent=o.desc;b.append(title,price,desc);
      b.addEventListener('click',()=>{
        if(game.gold<o.cost)return;game.gold-=o.cost;
        if(o.kind==='reel'){game.reelCount++;game.reels.push(roll());buildReels();game.log='El rodillo '+game.reelCount+' se une a la máquina.';}
        else if(o.kind==='recruit'){game.party.push({id:o.id});drawParty();game.log=roles[o.id].name+' se une a tu cuadrilla.';}
        else if(o.kind==='gear'){const g=gearList.find(x=>x.id===o.id);game.equipment[g.effect]=g;game.owned.push(g.id);game.log=g.name+' equipado: '+g.skill+'.';}
        else if(o.id==='heart'){game.maxHp+=8;game.hp=Math.min(game.maxHp,game.hp+8);}
        else if(o.id==='coin')game.up.coin++;else if(o.id==='ward')game.up.ward+=2;else game.up[o.id]+=o.id==='sword'?3:2;
        sound('coin');nextFloor();
      });choices.append(b);
    }
    $('#continue').textContent='Continuar sin comprar';$('#continue').onclick=nextFloor;$('#modal').hidden=false;
    const first=choices.querySelector('button:not(:disabled)');if(first)first.focus();else $('#continue').focus();
  }
  function nextFloor(){
    $('#modal').hidden=true;game.floor++;game.hp=Math.min(game.maxHp,game.hp+7);game.enemies=mapNow().members.map(id=>({id,hp:foes[id].hp,maxHp:foes[id].hp}));
    game.turn=1;game.streak=0;game.rage=0;game.held.clear();game.spinning=false;game.log=mapNow().name+' · recuperas 7 de vida.';mapScene();enemySignature='';update();drawParty();buildReels();$('#spin').focus();
  }
  function recordBest(){const score=game.gold+game.floor*10+game.damage,best=bestRead();if(score>best){try{localStorage.setItem(bestKey,String(score));}catch{}$('#best').textContent=score;return score;}return best;}
  function end(win){
    const best=recordBest(),streak=recordStreak(),score=game.gold+game.floor*10+game.damage;
    const daily=game.date?'Reto diario · '+dateLabel(game.date)+' · racha '+streak+' '+(streak===1?'día':'días')+'. ':'';
    $('#dailyStreak').textContent=streak;$('#modalTitle').textContent=win?'¡La cripta es tuya!':'Fin de la partida';
    $('#modalText').textContent=daily+(win?'Has vencido en seis regiones. ':'Alcanzaste la región '+(game.floor+1)+'. ')+game.party.length+' aventureros · '+game.reelCount+' rodillos · '+game.gold+' fichas · '+game.damage+' daño · puntuación '+score+' · récord '+best+'.';
    $('#choices').replaceChildren();$('#shareRun').hidden=game.mode!=='daily';$('#shareFallback').hidden=true;$('#shareRun').textContent='Compartir reto';$('#continue').textContent=game.mode==='daily'?'Repetir reto':'Jugar otra vez';
    $('#continue').onclick=()=>game.mode==='daily'?startDaily(game.date):startClassic();$('#modal').hidden=false;$('#continue').focus();
  }
  function fresh(focus=false,date=null){
    clearInterval(game?.timer);$('#modal').hidden=true;$('#shareFallback').hidden=true;
    game={floor:0,gold:0,hp:40,maxHp:40,enemies:[],reelCount:1,reels:[],held:new Set(),spinning:false,stopped:0,turn:1,rage:0,streak:0,damage:0,coins:0,up:{dagger:4,sword:6,shield:3,potion:6,coin:0,ward:0},party:[{id:'templar'}],equipment:{weapon:null,armor:null,heal:null,coin:null},owned:[],over:false,mode:date?'daily':'classic',date,rng:date?seeded('iron-crypt-shop:'+date):null,log:date?'El reto empieza con un rodillo y una cuadrilla de una persona.':'Empiezas con un rodillo. Derrota al grupo y busca aliados en la tienda.'};
    game.enemies=mapNow().members.map(id=>({id,hp:foes[id].hp,maxHp:foes[id].hp}));game.reels=[roll()];enemySignature='';
    buildReels();mapScene();update();drawParty();updateSound();if(focus)$('#spin').focus();
  }
  function fullscreen(){if(document.fullscreenElement){document.exitFullscreen?.();return;}document.documentElement.requestFullscreen?.().catch(()=>{game.log='El navegador no permitió la pantalla completa.';update();});}
  try{soundOn=localStorage.getItem('ironCryptSoundV1')==='true';}catch{}
  $('#soundBtn').addEventListener('click',()=>{soundOn=!soundOn;try{localStorage.setItem('ironCryptSoundV1',String(soundOn));}catch{}updateSound();sound(soundOn?'resolve':'tap');});
  $('#fullscreenBtn').addEventListener('click',fullscreen);document.addEventListener('fullscreenchange',()=>$('#fullscreenBtn').textContent=document.fullscreenElement?'⛶ salir':'⛶ pantalla');
  $('#spin').addEventListener('click',spin);$('#reset').addEventListener('click',startClassic);$('#dailyBtn').addEventListener('click',()=>startDaily());$('#shareRun').addEventListener('click',share);
  $('#modal').addEventListener('keydown',e=>{if(e.key!=='Tab')return;const list=[...$('#modal').querySelectorAll('button:not(:disabled),textarea:not([disabled]):not([hidden])')];if(!list.length)return;const first=list[0],last=list[list.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}});
  window.addEventListener('keydown',e=>{if(e.key>='1'&&e.key<='5'&&$('#modal').hidden){toggleHold(Number(e.key)-1);return;}if((e.code==='Space'||e.code==='Enter')&&!e.repeat&&!e.target.closest?.('button,[role="button"],textarea')&&$('#modal').hidden){e.preventDefault();spin();}});
  const initial=validDate(new URLSearchParams(location.search).get('daily'));fresh(false,initial);
  if('serviceWorker'in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('./sw.js').catch(()=>{});
})();
