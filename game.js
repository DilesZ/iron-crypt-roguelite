(() => {
  'use strict';
  const $ = q => document.querySelector(q);
  const NS = 'http://www.w3.org/2000/svg';
  const asset = path => 'assets/gothic-pack/assets/' + path;
  const roleArt = file => asset('characters/' + file);
  const roles = {
    templar:{name:'Templario',job:'Vanguardia',asset:'gothic-knight-templar.png',hp:30,atk:7,color:'#d0a45f',trait:'Golpea con fuerza y atrae a los enemigos.'},
    bishop:{name:'Obispo',job:'Sanador',asset:'gothic-bishop.png',hp:20,atk:3,color:'#9ec188',trait:'Cada acción cura al aliado más herido.'},
    monk:{name:'Monje',job:'Monje de hierro',asset:'gothic-hooded-monk.png',hp:24,atk:4,color:'#8ca5c3',trait:'Refuerza la guardia de toda la cuadrilla.'},
    keeper:{name:'Guardián',job:'Muro viviente',asset:'gothic-cathedral-keeper.png',hp:34,atk:4,color:'#b9ad91',trait:'Absorbe el impacto y blinda al grupo.'},
    choir:{name:'Corista',job:'Voz sagrada',asset:'gothic-choir-boy.png',hp:18,atk:3,color:'#d9c884',trait:'Su canto alcanza a todos los enemigos.'},
    ranger:{name:'Ballestera',job:'Tiradora',asset:'gothic-choir-boy.png',hp:19,atk:6,color:'#8eb0a4',trait:'Atraviesa a dos enemigos con cada virote.'},
    witch:{name:'Bruja de sal',job:'Tejedora',asset:'gothic-bishop.png',hp:21,atk:5,color:'#bc8aaf',trait:'Marca al frente; la marca arde al final del turno.'},
    duelist:{name:'Duelista',job:'Ejecutora',asset:'gothic-hooded-monk.png',hp:23,atk:8,color:'#cd8170',trait:'Aumenta su daño contra los enemigos heridos.'}
  };
  const recruits = ['bishop','monk','keeper','choir','ranger','witch','duelist'];
  const foes = {
    bones:{name:'Guardia óseo',asset:'gothic-bone-revenant.png',hp:17,atk:3},
    bat:{name:'Murciélago infernal',asset:'gothic-demon-bat.png',hp:11,atk:3},
    angel:{name:'Ángel caído',asset:'gothic-fallen-angel.png',hp:24,atk:5},
    specter:{name:'Espectro de ceniza',asset:'gothic-shadow-specter.png',hp:22,atk:4},
    gargoyle:{name:'Gárgola despierta',asset:'gothic-gargoyle-awakened.png',hp:31,atk:6},
    king:{name:'Rey de la cripta',asset:'gothic-fallen-angel.png',hp:47,atk:7}
  };
  const maps = [
    {name:'CRIPTA DE LOS HUESOS',encounter:'Los guardianes del osario',trait:'Manada: ganan fuerza en grupo.',sky:['#22243a','#51404d','#a96d54'],building:'gothic-crypt-entrance.png',decor:'gothic-gargoyle.png',members:['bones','bat','bones'],boss:'gargoyle',mechanic:'pack',floor:'gothic-stone-floor.png'},
    {name:'CLAUSTRO ANEGADO',encounter:'La guardia del agua negra',trait:'Salto: castigan a la retaguardia.',sky:['#10283a','#285565','#4b7779'],building:'gothic-flying-buttress.png',decor:'gothic-rose-window.png',members:['bat','bones','bat'],boss:'specter',mechanic:'leap',floor:'gothic-crypt-stone.png'},
    {name:'NAVE CARMESÍ',encounter:'El coro de los caídos',trait:'Maldición: cada turno debilita la guardia.',sky:['#301a30','#723543','#b95f4c'],building:'gothic-cathedral-facade.png',decor:'gothic-rose-window.png',members:['angel','bat','angel'],boss:'angel',mechanic:'curse',floor:'gothic-nave-carpet.png'},
    {name:'CATACUMBAS DE CENIZA',encounter:'La procesión velada',trait:'Vampirismo: el jefe se cura al herir.',sky:['#282337','#554451','#8b786f'],building:'gothic-bell-tower.png',decor:'gothic-pillar.png',members:['specter','bones','bat'],boss:'specter',mechanic:'drain',floor:'gothic-stained-glass-tile.png'},
    {name:'BASTIÓN DE HIERRO',encounter:'Los perros de la muralla',trait:'Ira: su daño aumenta con el tiempo.',sky:['#32212a','#754332','#c0774d'],building:'gothic-flying-buttress.png',decor:'gothic-gargoyle.png',members:['gargoyle','bones','bones'],boss:'gargoyle',mechanic:'rage',floor:'gothic-checkered-marble.png'},
    {name:'TRONO DEL REY HUECO',encounter:'El rey y su guardia final',trait:'Jefe: golpe de área y drenaje de vida.',sky:['#241622','#5e2e3b','#b95243'],building:'gothic-cathedral-facade.png',decor:'gothic-holy-chalice.png',members:['angel','specter','gargoyle'],boss:'king',mechanic:'boss',floor:'gothic-stained-glass-tile.png'}
  ];
  const cores = [
    {id:'iron-heart',name:'Corazón de hierro',icon:'♥',desc:'Toda la cuadrilla gana 1 de vida máxima por rango.',kind:'vitality'},
    {id:'ember-core',name:'Núcleo de ascuas',icon:'✹',desc:'Toda la cuadrilla golpea con +1 de daño.',kind:'attack'},
    {id:'salt-eye',name:'Ojo de sal',icon:'◉',desc:'Aumenta la aparición de símbolos salvajes.',kind:'wild'},
    {id:'bell-core',name:'Núcleo de campana',icon:'♧',desc:'La cuadrilla obtiene 2 de guardia al empezar.',kind:'guard'},
    {id:'lucky-coin',name:'Moneda de la suerte',icon:'✦',desc:'Las brasas aparecen más a menudo.',kind:'ember'},
    {id:'ash-core',name:'Núcleo de ceniza',icon:'☼',desc:'Al vencer una oleada, cura 2 a todos.',kind:'heal'}
  ];
  const relics = [
    {id:'silver-edge',name:'Filo de plata',icon:'⚔',desc:'El primer golpe de cada aliado hace +2 daño.',kind:'edge'},
    {id:'bell-mail',name:'Cota de campana',icon:'♜',desc:'Reduce en 1 el daño de cada impacto.',kind:'armor'},
    {id:'ash-rosary',name:'Rosario de ceniza',icon:'☼',desc:'El sanador restaura 2 de vida adicional.',kind:'heal'},
    {id:'votive-key',name:'Llave votiva',icon:'⚿',desc:'Cada símbolo de brasa entrega 2 fichas extra.',kind:'gold'},
    {id:'glass-lens',name:'Lente de vidrio',icon:'◇',desc:'Puedes fijar un símbolo adicional.',kind:'hold'},
    {id:'red-vial',name:'Vial del mártir',icon:'⚗',desc:'Al girar, cura a toda la cuadrilla 1.',kind:'regen'}
  ];
  const TOTAL_WAVES = 12;
  let audioContext = null, soundOn = false;
  let game = null;
  const bestKey = 'ironCryptBestV1';
  const streakKey = 'ironCryptDailyStreakV1';
  const streakDateKey = 'ironCryptDailyStreakDateV1';
  const bestRead = () => { try { return Number(localStorage.getItem(bestKey)) || 0; } catch { return 0; } };
  function seeded(seed) {
    let n=2166136261; for(const c of seed)n=Math.imul(n^c.charCodeAt(0),16777619);
    n>>>=0;if(!n)n=0x9e3779b9;
    return () => { n^=n<<13;n^=n>>>17;n^=n<<5;return(n>>>0)/4294967296; };
  }
  const rng = () => game?.rng ? game.rng() : Math.random();
  const rand = (max) => Math.floor(rng()*max);
  const unitMax = u => Math.round(roles[u.id].hp + (u.level-1)*roles[u.id].hp*.38 + game.bonusHp);
  const livingParty = () => game.party.filter(u=>u.hp>0);
  const livingEnemies = () => game.enemies.filter(e=>e.hp>0);
  const waveRegion = wave => Math.floor((wave-1)/2);
  const localWave = wave => ((wave-1)%2)+1;
  const bossWave = wave => localWave(wave)===2;
  const currentMap = () => maps[Math.min(waveRegion(game.wave),maps.length-1)];
  function node(tag, attrs={}, text='') { const el=document.createElement(tag);for(const[k,v]of Object.entries(attrs))el.setAttribute(k,String(v));if(text)el.textContent=text;return el; }
  function svgNode(tag, attrs={}, text='') { const el=document.createElementNS(NS,tag);for(const[k,v]of Object.entries(attrs))el.setAttribute(k,String(v));if(text)el.textContent=text;return el; }
  function today() { const parts=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Madrid',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date()).map(x=>[x.type,x.value]));return parts.year+'-'+parts.month+'-'+parts.day; }
  function validDate(v) { if(!/^\d{4}-\d{2}-\d{2}$/.test(v||''))return null;const t=Date.parse(v+'T00:00:00Z');return Number.isFinite(t)&&new Date(t).toISOString().slice(0,10)===v?v:null; }
  function dateLabel(v) { return new Intl.DateTimeFormat('es-ES',{dateStyle:'long',timeZone:'Europe/Madrid'}).format(new Date(v+'T00:00:00Z')); }
  function streakRead(){try{return Math.max(0,Number(localStorage.getItem(streakKey))||0);}catch{return 0;}}
  function recordStreak(){if(game.mode!=='daily'||game.date!==today())return streakRead();try{const old=localStorage.getItem(streakDateKey);if(old===game.date)return streakRead();const prev=new Date(game.date+'T00:00:00Z');prev.setUTCDate(prev.getUTCDate()-1);const value=old===prev.toISOString().slice(0,10)?streakRead()+1:1;localStorage.setItem(streakKey,String(value));localStorage.setItem(streakDateKey,game.date);return value;}catch{return streakRead();}}
  function score(){return game.gold + game.wave*40 + game.damage*2 + game.party.reduce((n,u)=>n+u.level*20,0) + (game.won?250:0);}
  function recordBest(){const s=score(),best=bestRead();if(s>best){try{localStorage.setItem(bestKey,String(s));}catch{}return s;}return best;}
  function setDailyUrl(date){const u=new URL(location.href);if(date)u.searchParams.set('daily',date);else u.searchParams.delete('daily');history.replaceState(null,'',u);}
  function makeEnemies() {
    const map=currentMap(),stage=waveRegion(game.wave),isBoss=bossWave(game.wave),scale=1+stage*.18+(isBoss?.25:0);
    let ids=isBoss?[map.boss,...map.members.slice(0,2)]:map.members.slice(0,2+Math.min(stage,1));
    if(isBoss&&game.wave===TOTAL_WAVES)ids=['king','angel','gargoyle','specter'];
    return ids.map((id,i)=>{const f=foes[id],boss=isBoss&&i===0;const name=boss?(game.wave===TOTAL_WAVES?'Rey de la cripta':({gargoyle:'Gárgola coronada',specter:'Madre del velo',angel:'Serafín caído',king:'Rey de la cripta'}[id]||f.name)):f.name;return{id,name,hp:Math.round(f.hp*scale*(boss?1.35:1)),maxHp:Math.round(f.hp*scale*(boss?1.35:1)),atk:Math.round(f.atk+stage*.45+(boss?2:0)),boss,burn:0};});
  }
  function setMapScene() {
    const m=currentMap(),arena=$('#arena');
    $('#mapName').textContent=m.name;$('#enemyName').textContent=m.encounter.toUpperCase();$('#enemyTrait').textContent=m.trait;
    arena.style.setProperty('--skyA',m.sky[0]);arena.style.setProperty('--skyB',m.sky[1]);arena.style.setProperty('--skyC',m.sky[2]);
    $('#mapBuilding').src=asset('buildings/'+m.building);
    const decorFolder=m.decor.includes('chalice')?'items/':'environment/';$('#mapDecoration').src=asset(decorFolder+m.decor);
    const dots=$('#regionDots');dots.replaceChildren();maps.forEach((_,i)=>{const d=node('span',{class:'region-dot'+(i<waveRegion(game.wave)?' done':'')+(i===waveRegion(game.wave)?' current':'')});d.setAttribute('aria-label','Región '+(i+1)+(i<waveRegion(game.wave)?', superada':i===waveRegion(game.wave)?', actual':''));dots.append(d);});
    arena.classList.remove('map-enter');void arena.offsetWidth;arena.classList.add('map-enter');
  }
  function styleUnit(u,enemy=false) {
    const c=node('div',{class:'unit '+(enemy?'enemy-unit':'ally-unit')+(u.hp<=0?' down':'')+(u.boss?' boss-unit':''),id:(enemy?'foe-':'ally-')+u.id+'-'+(enemy?u.key:'')});
    c.style.setProperty('--role-color',enemy?'#d27866':roles[u.id]?.color||'#c4a568');
    const img=node('img',{class:'unit-sprite',src:enemy?asset('enemies/'+foes[u.id].asset):roleArt(roles[u.id].asset),alt:'',draggable:'false'});c.append(img);
    if(!enemy){const rank=node('span',{class:'unit-level'},'★'.repeat(u.level));c.append(rank);}
    else if(u.boss)c.append(node('span',{class:'unit-level'},'JEFE'));
    const shadow=node('span',{class:'unit-shadow'});c.append(shadow);
    c.append(node('span',{class:'unit-name'},enemy?u.name:roles[u.id].name));
    const bar=node('span',{class:'unit-hp'}),fill=node('i');fill.style.width=Math.max(0,100*u.hp/(enemy?u.maxHp:unitMax(u)))+'%';bar.append(fill);c.append(bar);
    if(u.hp<=0)c.setAttribute('aria-label',(enemy?u.name:roles[u.id].name)+' derrotado');
    return c;
  }
  function drawParty() {
    const lane=$('#partySprites');lane.replaceChildren();
    const display=game.party.slice(0,6);
    display.forEach((u,i)=>{const c=styleUnit(u,false);c.style.animationDelay=(i*.07)+'s';lane.append(c);});
    if(game.party.length>display.length){const more=node('div',{class:'reserve-count'},'+'+(game.party.length-display.length));lane.append(more);}
    const list=$('#partyRoster');list.replaceChildren();$('#emptyRoster').hidden=game.party.length>0;
    game.party.forEach(u=>{
      const def=roles[u.id],card=node('article',{class:'roster-card'+(u.hp<=0?' fallen':''),'data-role':u.id});card.style.setProperty('--role-color',def.color);
      card.append(node('img',{src:roleArt(def.asset),alt:'',draggable:'false'}));
      const meta=node('div',{class:'roster-meta'});meta.append(node('strong',{},def.name+(u.hp<=0?' · caído':'')),node('small',{},def.job));
      const hp=node('span',{class:'roster-hp'}),fill=node('i');fill.style.width=Math.max(0,100*u.hp/unitMax(u))+'%';hp.append(fill);meta.append(hp);card.append(meta,node('span',{class:'roster-rank'},'★'.repeat(u.level)));list.append(card);
    });
  }
  function drawEnemies() {
    const lane=$('#enemySprites');lane.replaceChildren();
    game.enemies.forEach((e,i)=>{e.key=String(i);const c=styleUnit(e,true);c.style.animationDelay=(i*.09)+'s';lane.append(c);});
  }
  function symbolName(id){if(id==='ember')return'Brasa';if(id==='wild')return'Comodín';return roles[id]?.name||'Símbolo';}
  function symbolMarkup(id){
    if(id==='ember')return '<span class="special-symbol ember-symbol" aria-hidden="true">✦</span>';
    if(id==='wild')return '<span class="special-symbol wild-symbol" aria-hidden="true">◈</span>';
    const d=roles[id];return '<img src="'+roleArt(d.asset)+'" alt="" draggable="false">';
  }
  function paintSlot(index){
    const button=$('#slot-'+index);if(!button)return;const id=game.symbols[index]||'templar';
    button.classList.toggle('held',game.held.has(index));button.setAttribute('aria-pressed',String(game.held.has(index)));
    button.setAttribute('aria-label','Símbolo '+symbolName(id)+(game.held.has(index)?', fijado':'')+'. Pulsa para '+(game.held.has(index)?'soltarlo':'fijarlo'));
    const slotImage=button.querySelector('.slot-art');slotImage.innerHTML=symbolMarkup(id);
    button.querySelector('.slot-info strong').textContent=symbolName(id);
    button.querySelector('.slot-info small').textContent=id==='ember'?'Recurso · +3 brasas':id==='wild'?'Salvaje · copia al mejor aliado':roles[id].job;
    button.querySelector('.slot-stars').textContent=roles[id]?('★'.repeat(game.party.find(u=>u.id===id)?.level||1)):'✦';
  }
  function buildBoard(){
    const root=$('#reels');root.replaceChildren();
    for(let col=0;col<3;col++){
      const column=node('div',{class:'reel-column'+(col>=game.reelCount?' inactive':'')});
      if(col>=game.reelCount){const note=node('div',{class:'locked-note'});note.append(node('span',{class:'locked-icon'},'⌑'),node('strong',{},'Rodillo '+(col+1)),node('small',{},'Elige este pacto en una recompensa para despertar la columna.'));column.append(note);root.append(column);continue;}
      column.append(node('span',{class:'reel-label'},'RODILLO '+(col+1)));
      root.append(column);
      for(let row=0;row<3;row++){
        const index=col*3+row,button=node('button',{class:'slot-cell',type:'button',id:'slot-'+index,'aria-pressed':'false'});
        button.append(node('span',{class:'slot-art'}));const meta=node('span',{class:'slot-info'});meta.append(node('strong',{},'Templario'),node('small',{},'Vanguardia'));button.append(meta,node('span',{class:'slot-stars'},'★'));
        button.addEventListener('click',()=>toggleHold(index));column.append(button);paintSlot(index);
      }
    }
    const activeSymbols=$$('#reels .slot-cell');activeSymbols.forEach((cell,i)=>cell.style.animationDelay=(i*.04)+'s');
  }
  const $$ = q => [...document.querySelectorAll(q)];
  function holdLimit(){return Math.min(game.reelCount+(game.relics.includes('glass-lens')?1:0),6);}
  function toggleHold(index){
    if(!game||game.phase!=='ready'||index>=game.reelCount*3)return;
    if(game.held.has(index)){game.held.delete(index);game.message='Símbolo liberado: la rueda volverá a elegirlo.';sound('tap');}
    else if(game.held.size<holdLimit()){game.held.add(index);game.message=symbolName(game.symbols[index])+' fijado para el próximo giro.';sound('hold');}
    else{game.message='Tu pacto solo permite fijar '+holdLimit()+' símbolos.';sound('deny');}
    paintSlot(index);update();
  }
  function rollSymbol(){
    let n=rng();const emberChance=Math.min(.23,.1+game.cores.filter(x=>x==='lucky-coin').length*.035);
    const wildChance=Math.min(.18,.045+game.cores.filter(x=>x==='salt-eye').length*.035);
    if(n<emberChance)return'ember';if(n<emberChance+wildChance)return'wild';
    const pool=[...game.unlocked];return pool[Math.floor((n-emberChance-wildChance)/(1-emberChance-wildChance)*pool.length)]||pool[0]||'templar';
  }
  function summon(id){
    const existing=game.party.find(u=>u.id===id);
    if(existing){
      if(existing.level<3){const old=unitMax(existing);existing.level++;const next=unitMax(existing);existing.hp=Math.min(next,existing.hp+Math.ceil((next-old)*.72));game.message=roles[id].name+' asciende a '+('★'.repeat(existing.level))+' · ¡fusión!';sound('merge');return;}
      game.gold+=4;game.embers+=1;game.message='La esencia de '+roles[id].name+' se convierte en 4 brasas.';sound('coin');return;
    }
    if(game.party.length>=8){game.gold+=3;game.embers++;game.message='La cuadrilla está llena · +3 brasas.';sound('coin');return;}
    game.party.push({id,level:1,hp:roles[id].hp+game.bonusHp});game.message=roles[id].name+' entra en la cuadrilla.';sound('summon');
  }
  function getSymbolResults(){
    const results=[];
    for(let col=0;col<game.reelCount;col++)for(let row=0;row<3;row++){
      const i=col*3+row;results[i]=game.held.has(i)?game.symbols[i]:rollSymbol();
    }
    return results;
  }
  function showImpact(target,text,kind=''){
    if(!target)return;const box=target.getBoundingClientRect(),arena=$('#arena').getBoundingClientRect(),el=node('div',{class:'impact '+kind},text);
    el.style.left=(box.left-arena.left+box.width*.52)+'px';el.style.top=(box.top-arena.top+box.height*.16)+'px';$('#impactLayer').append(el);setTimeout(()=>el.remove(),950);
  }
  function combatFlash(){const a=$('#arena');a.classList.remove('combat-flash');void a.offsetWidth;a.classList.add('combat-flash');setTimeout(()=>a.classList.remove('combat-flash'),240);}
  function spin(){
    if(game.phase!=='ready')return;
    game.phase='rolling';game.turn++;game.battleTick=0;game.message='Los rodillos giran. La cuadrilla escucha el acero.';
    game.results=getSymbolResults();
    if(game.relics.includes('red-vial'))healParty(1,false);
    if(game.cores.includes('ash-core'))healParty(1,false);
    const cells=$$('#reels .slot-cell');cells.forEach(c=>c.classList.add('rolling'));
    sound('spin');update();
    let frame=0;const spinTimer=setInterval(()=>{
      frame++;
      cells.forEach((cell,i)=>{if(game.held.has(i))return;const pool=[...game.unlocked,'ember','wild'];const id=pool[(frame+i)%pool.length]||'templar';const art=cell.querySelector('.slot-art');art.innerHTML=symbolMarkup(id);});
    },84);
    const duration=820+game.reelCount*210;
    game.spinTimer=setTimeout(()=>{
      clearInterval(spinTimer);game.spinTimer=null;
      cells.forEach(cell=>cell.classList.remove('rolling'));
      game.symbols=game.results.slice();
      for(let i=0;i<game.reelCount*3;i++){
        const id=game.symbols[i];
        if(id==='ember'){const amount=3+(game.relics.includes('votive-key')?2:0);game.gold+=amount;game.embers++;game.message='La rueda entrega '+amount+' brasas.';sound('coin');}
        else if(id==='wild'){
          const strongest=[...game.party].sort((a,b)=>b.level-a.level)[0];summon(strongest?.id||'templar');
        }else summon(id);
        paintSlot(i);
      }
      if(game.party.length>=3&&!game.cores.includes('ember-core')&&game.unlocked.size>=3)game.message='Trinidad despierta · 3 clases distintas en la cuadrilla.';
      if(game.unlocked.size>=5)game.message='La hermandad está completa · la sinergia protege a la cuadrilla.';
      drawParty();update();game.phase='battle';game.message=game.wave===TOTAL_WAVES?'El Rey Hueco se alza.':'¡Aguantad la oleada!';update();
      game.battleTimer=setTimeout(combatStep,420);
    },duration);
  }
  function teamMaxHp(){return game.party.reduce((sum,u)=>sum+unitMax(u),0);}
  function teamHp(){return game.party.reduce((sum,u)=>sum+Math.max(0,u.hp),0);}
  function healParty(amount,show=true){
    let total=0;for(const u of game.party){if(u.hp<=0)continue;const gained=Math.min(Math.max(0,unitMax(u)-u.hp),amount);u.hp+=gained;total+=gained;}
    if(show&&total){game.message='La cuadrilla recupera '+total+' de vida.';sound('heal');drawParty();update();}return total;
  }
  function targetEnemy(){return livingEnemies()[0]||null;}
  function enemyElement(enemy){return $('#foe-'+enemy.id+'-'+enemy.key);}
  function allyElement(unit){return $('#ally-'+unit.id+'-');}
  function hitEnemy(unit,target,amount){
    if(!target||target.hp<=0)return;const synergy=game.unlocked.size>=5?2:game.unlocked.size>=3?1:0;let dmg=amount+game.cores.filter(x=>x==='ember-core').length+synergy;
    if(game.relics.includes('silver-edge')&&game.battleTick===1)dmg+=2;
    if(unit.id==='duelist'&&target.hp<target.maxHp*.55)dmg+=4;
    target.hp=Math.max(0,target.hp-dmg);game.damage+=dmg;
    const el=enemyElement(target),source=allyElement(unit);el?.classList.remove('hit');void el?.offsetWidth;el?.classList.add('hit');source?.classList.add('attacking');setTimeout(()=>source?.classList.remove('attacking'),250);
    showImpact(el,'−'+dmg,'damage');combatFlash();sound('hit');
    if(target.hp===0){game.gold+=target.boss?6:1;game.kills++;showImpact(el,target.boss?'¡JEFE!':'✦','gold');el?.classList.add('down');}
  }
  function lowestHealthAlly(){return livingParty().sort((a,b)=>a.hp/unitMax(a)-b.hp/unitMax(b))[0]||null;}
  function classActions(){
    let guard=game.cores.filter(x=>x==='bell-core').length*2 + (game.relics.includes('bell-mail')?1:0);
    const mark=[];
    for(const u of livingParty()){
      const base=roles[u.id].atk+Math.floor((u.level-1)*2.5);
      if(u.id==='bishop'){
        const target=lowestHealthAlly();if(target&&target.hp<unitMax(target)){const heal=4+u.level+(game.relics.includes('ash-rosary')?2:0),gain=Math.min(unitMax(target)-target.hp,heal);target.hp+=gain;showImpact(allyElement(target),'+'+gain,'heal');allyElement(u)?.classList.add('healing');setTimeout(()=>allyElement(u)?.classList.remove('healing'),300);continue;}
      }
      if(u.id==='monk')guard+=2+u.level;
      if(u.id==='keeper')guard+=2+u.level;
      const target=targetEnemy();if(!target)continue;
      if(u.id==='choir'){
        const foesNow=livingEnemies();for(const e of foesNow)hitEnemy(u,e,Math.max(1,base-1));
      }else if(u.id==='ranger'){
        const foesNow=livingEnemies();for(const e of foesNow.slice(0,2))hitEnemy(u,e,base);
      }else{
        hitEnemy(u,target,base);
        if(u.id==='witch'&&target.hp>0){target.burn=Math.max(target.burn,3+u.level);mark.push(target);}
      }
    }
    return{guard,mark};
  }
  function enemyStrike(enemy,guard,index){
    if(enemy.hp<=0||!livingParty().length)return guard;
    let damage=enemy.atk + (currentMap().mechanic==='rage'?Math.floor(game.battleTick/3):0);
    if(currentMap().mechanic==='pack')damage+=Math.min(2,Math.floor((livingEnemies().length-1)/2));
    if(currentMap().mechanic==='curse')damage+=Math.floor(game.battleTick/5);
    if(enemy.boss&&game.battleTick%3===0)damage+=3;
    let target;
    if(currentMap().mechanic==='leap'&&game.battleTick%3===0)target=lowestHealthAlly();
    else target=livingParty().find(u=>u.id==='templar')||livingParty().find(u=>u.id==='keeper')||livingParty()[rand(livingParty().length)];
    const armor=game.relics.includes('bell-mail')?1:0;
    const blocked=Math.min(guard,Math.max(0,damage-armor));guard-=blocked;
    damage=Math.max(0,damage-armor-blocked);
    if(currentMap().mechanic==='drain'&&enemy.boss)damage+=1;
    target.hp=Math.max(0,target.hp-damage);
    const el=allyElement(target),source=enemyElement(enemy);source?.classList.add('attacking');setTimeout(()=>source?.classList.remove('attacking'),260);el?.classList.remove('hit');void el?.offsetWidth;el?.classList.add('hit');
    if(damage){showImpact(el,'−'+damage,'damage');combatFlash();sound('enemy');}
    if(target.hp===0){el?.classList.add('down');$$('.roster-card').find(card=>card.dataset.role===target.id)?.classList.add('fallen');}
    return guard;
  }
  function combatStep(){
    if(game.phase!=='battle')return;
    if(!livingParty().length){endRun(false);return;}
    if(!livingEnemies().length){waveClear();return;}
    game.battleTick++;
    const effects=classActions();
    for(const enemy of effects.mark){if(enemy.hp>0){const burn=Math.min(enemy.hp,enemy.burn);enemy.hp-=burn;enemy.burn=0;game.damage+=burn;showImpact(enemyElement(enemy),'−'+burn+' brasa','damage');if(enemy.hp===0){game.gold++;game.kills++;enemyElement(enemy)?.classList.add('down');}}}
    if(livingEnemies().length){
      const pack=livingEnemies(),striker=pack[(game.battleTick-1)%pack.length];
      effects.guard=enemyStrike(striker,effects.guard,0);
      if(striker.boss&&game.battleTick%3===0&&livingParty().length)effects.guard=enemyStrike(striker,effects.guard,1);
    }
    update();
    if(!livingParty().length){endRun(false);return;}
    if(!livingEnemies().length){waveClear();return;}
    game.message=currentMap().mechanic==='drain'&&bossWave(game.wave)?'El espectro sorbe la luz.':'La cuadrilla mantiene la formación.';update();
    game.battleTimer=setTimeout(combatStep,760);
  }
  function waveClear(){
    clearTimeout(game.battleTimer);game.phase='reward';
    const boss=bossWave(game.wave),bonus=5+waveRegion(game.wave)*2+(boss?6:0);game.gold+=bonus;game.message='Oleada superada · +'+bonus+' brasas.';
    if(game.cores.includes('ash-core'))healParty(2,false);
    drawParty();update();sound('victory');
    if(game.wave>=TOTAL_WAVES){game.won=true;endRun(true);return;}
    rewardScreen();
  }
  function uniqueRewards(list){const seen=new Set();return list.filter(x=>{const id=x.id;if(seen.has(id))return false;seen.add(id);return true;});}
  function makeRecruitReward(){
    const available=recruits.filter(id=>!game.unlocked.has(id));if(!available.length)return null;
    const id=available[rand(available.length)];const r=roles[id];return{id:'recruit-'+id,kind:'recruit',role:id,name:'Reclutar: '+r.name,desc:r.job+' · '+r.trait,badge:'ALIADO',icon:'asset',art:roleArt(r.asset)};
  }
  function makeRewardCandidates(){
    const pool=[];
    if(game.reelCount<3)pool.push({id:'reel-'+(game.reelCount+1),kind:'reel',name:'Despertar rodillo '+(game.reelCount+1),desc:'Añade una columna completa: tres invocaciones más por giro.',badge:'MÁQUINA',icon:'⟳'});
    const recruit=makeRecruitReward();if(recruit)pool.push(recruit);
    relics.filter(x=>!game.relics.includes(x.id)).forEach(x=>pool.push({id:x.id,kind:'relic',name:x.name,desc:x.desc,badge:'RELIQUIA',icon:x.icon}));
    cores.forEach(x=>pool.push({id:x.id,kind:'core',name:x.name,desc:x.desc,badge:'NÚCLEO',icon:x.icon}));
    const strongest=game.party.slice().sort((a,b)=>a.level-b.level)[0];
    if(strongest?.level<3)pool.push({id:'rank-'+strongest.id+'-'+game.wave,kind:'rank',role:strongest.id,name:'Ascender: '+roles[strongest.id].name,desc:'Fusiona una copia. Sube de rango y recupera vida.',badge:'FUSIÓN',icon:'★'});
    pool.push({id:'mend-'+game.wave,kind:'heal',name:'Ungüento de la sacristía',desc:'Recupera 35% de vida a cada aliado vivo.',badge:'CUIDADO',icon:'✚'});
    pool.push({id:'gold-'+game.wave,kind:'gold',name:'Bolsa de brasas',desc:'Obtén 14 brasas para la siguiente elección.',badge:'TESORO',icon:'✦'});
    return uniqueRewards(pool);
  }
  function rewardScreen(){
    const options=makeRewardCandidates(),special=[];
    const firstClear=game.wave===1&&game.reelCount===1;
    if(firstClear){const reel=options.find(x=>x.kind==='reel');if(reel)special.push(reel);const recruit=options.find(x=>x.kind==='recruit');if(recruit)special.push(recruit);}
    if(game.wave===5&&game.reelCount===2){const reel=options.find(x=>x.kind==='reel');if(reel)special.push(reel);}
    if(firstClear){const core=options.find(x=>x.kind==='core');if(core)special.push(core);}
    const chosen=[...special];
    const nextRecruit=options.find(x=>x.kind==='recruit');
    const nextReel=options.find(x=>x.kind==='reel');
    for(const priority of [nextRecruit&&game.unlocked.size<5?nextRecruit:null,nextReel]){
      if(priority&&chosen.length<3&&!chosen.some(x=>x.id===priority.id))chosen.push(priority);
    }
    while(chosen.length<3){const rest=options.filter(x=>!chosen.some(y=>y.id===x.id));if(!rest.length)break;chosen.push(rest[rand(rest.length)]);}
    const map=currentMap(),stage=waveRegion(game.wave)+1,boss=bossWave(game.wave);
    showModal('reward',boss?'El guardián ha caído':'La oleada ha cedido',map.name+' · Región '+stage+' de 6 · '+livingParty().length+' aliados en pie. Elige un pacto antes de avanzar.','LA CRIPTA OFRECE UN PACTO');
    const area=$('#choices');area.replaceChildren();chosen.forEach(item=>{
      const button=node('button',{class:'choice',type:'button'});const art=node('span',{class:'choice-art'});if(item.art)art.append(node('img',{src:item.art,alt:''}));else art.textContent=item.icon;const copy=node('span',{class:'choice-copy'});copy.append(node('strong',{},item.name),node('small',{},item.desc));button.append(art,copy,node('span',{class:'choice-badge'},item.badge));button.addEventListener('click',()=>chooseReward(item));area.append(button);
    });
    $('#continue').textContent='Avanzar sin recompensa';$('#continue').hidden=false;$('#continue').onclick=advanceWave;$('#shareRun').hidden=true;$('#continue').focus();
  }
  function chooseReward(item){
    if(game.phase!=='reward')return;
    if(item.kind==='reel'){game.reelCount=Math.min(3,game.reelCount+1);for(let col=0;col<game.reelCount;col++)for(let row=0;row<3;row++){const i=col*3+row;if(game.symbols[i]===undefined)game.symbols[i]=game.party[rand(game.party.length)]?.id||'templar';}buildBoard();game.message='Rodillo '+game.reelCount+' despierto. La rueda ahora invoca más aliados.';sound('unlock');}
    else if(item.kind==='recruit'){game.unlocked.add(item.role);summon(item.role);}
    else if(item.kind==='relic'){game.relics.push(item.id);game.message=item.name+' equipa a la cuadrilla.';sound('item');}
    else if(item.kind==='core'){game.cores.push(item.id);if(item.id==='iron-heart'){game.bonusHp++;game.party.forEach(u=>{if(u.hp>0)u.hp++;});}game.message=item.name+' vinculado a la rueda.';sound('item');}
    else if(item.kind==='heal'){const amount=Math.ceil(teamMaxHp()*.35);healParty(amount,false);game.message='La sacristía restaura '+amount+' de vida a cada aliado.';sound('heal');}
    else if(item.kind==='gold'){game.gold+=14;game.message='La bolsa entrega 14 brasas.';sound('coin');}
    else if(item.kind==='rank'){summon(item.role);}
    $('#modal').hidden=true;
    if(game.wave===1&&!game.tutorialRecruit){
      const guaranteed=recruits.find(id=>!game.unlocked.has(id));
      if(guaranteed){game.unlocked.add(guaranteed);summon(guaranteed);game.message=roles[guaranteed].name+' se une a la cuadrilla como recompensa de iniciación.';}
      game.tutorialRecruit=true;
    }
    updateInventory();advanceWave();
  }
  function advanceWave(){
    $('#modal').hidden=true;game.wave++;game.phase='ready';game.turn=0;game.battleTick=0;game.held.clear();
    for(const u of game.party)if(u.hp>0)u.hp=Math.min(unitMax(u),u.hp+2);
    game.symbols=game.symbols.map(id=>id||'templar');game.enemies=makeEnemies();game.message=currentMap().name+' · Una nueva oleada se acerca.';
    setMapScene();buildBoard();drawParty();drawEnemies();update();$('#spin').focus();
  }
  function showModal(kind,title,body,kicker){
    const card=$('.modal-card');card.dataset.kind=kind;$('#modalKicker').textContent=kicker;$('#modalTitle').textContent=title;$('#modalText').textContent=body;$('#modal').hidden=false;
  }
  function endRun(won){
    clearTimeout(game.battleTimer);clearTimeout(game.spinTimer);game.phase='over';game.won=won;game.over=true;
    const best=recordBest(),streak=recordStreak(),s=score(),result=won?'¡La cripta es tuya!':'La cuadrilla ha caído';
    let message=won?'Has roto el pacto del Rey Hueco y vencido las seis regiones. ':'Alcanzaste la oleada '+game.wave+' de '+TOTAL_WAVES+'. ';
    message+=game.party.length+' clases · '+game.reelCount+' rodillos · '+game.kills+' enemigos abatidos · '+game.gold+' brasas · '+s+' puntos · récord '+best+'.';
    if(game.mode==='daily')message='Reto diario · '+dateLabel(game.date)+' · racha '+streak+' '+(streak===1?'día':'días')+'. '+message;
    showModal(won?'victory':'gameover',result,message,won?'EL REY HUECO HA SIDO DERROTADO':'EL ÚLTIMO ECO SE APAGA');
    $('#choices').replaceChildren();$('#continue').hidden=false;$('#continue').textContent=game.mode==='daily'?'Repetir reto':'Nueva partida';$('#continue').onclick=()=>game.mode==='daily'?startDaily(game.date):startClassic();$('#shareRun').hidden=game.mode!=='daily';$('#dailyStreak').textContent=game.mode==='daily'?'✦ '+streak:' ';$('#continue').focus();update();
  }
  function update(){
    if(!game)return;const map=currentMap(),r=waveRegion(game.wave),local=localWave(game.wave),team=teamHp(),max=teamMaxHp(),foeHp=game.enemies.reduce((s,e)=>s+Math.max(0,e.hp),0),foeMax=game.enemies.reduce((s,e)=>s+e.maxHp,0);
    $('#floor').textContent=(r+1)+'/6';$('#wave').textContent=String(game.wave).padStart(2,'0');$('#gold').textContent=game.gold;$('#best').textContent=bestRead()||'—';
    $('#waveLabel').textContent='OLEADA '+game.wave+' / '+TOTAL_WAVES+' · '+(bossWave(game.wave)?'JEFE':'EXPLORACIÓN');
    $('#partyHealth').textContent=team+' / '+max;$('#enemyHp').textContent=foeHp+' / '+foeMax;
    $('#buildStatus').textContent=game.party.length+' / 8';$('#reelCount').textContent=game.reelCount+' / 3';
    $('#slotStatus').textContent=game.phase==='rolling'?'Las clases aparecen en la rueda…':game.phase==='battle'?'La cuadrilla combate por su cuenta.':game.phase==='ready'?'3 símbolos por rodillo · los duplicados ascienden':'Fija símbolos para preparar el siguiente giro';
    $('#holdStatus').textContent='FIJAS '+game.held.size+' / '+holdLimit();
    $('#runHint').textContent=game.mode==='daily'?'Reto diario · '+dateLabel(game.date)+' · misma semilla para todos':'Los duplicados fusionan clases. Los núcleos refuerzan la cuadrilla.';
    $('#modeNote').textContent=game.mode==='daily'?'Reto diario · '+dateLabel(game.date):'Una run · seis regiones · tres rodillos';
    $('#dailyBtn').setAttribute('aria-pressed',String(game.mode==='daily'));
    const spinButton=$('#spin'),label=spinButton.querySelector('span:nth-child(2)');
    label.textContent=game.phase==='rolling'?'GIRANDO…':game.phase==='battle'?'COMBATE EN CURSO':game.phase==='ready'?'GIRAR LA RUEDA':'OLEADA SUPERADA';spinButton.disabled=game.phase!=='ready';
    $('#partyBarLabel').textContent='VIDA '+(max?Math.round(team/max*100):0)+'%';
    const unique=game.unlocked.size,bonus=unique>=5?2:unique>=3?1:0;
    $('#synergyMeter').style.width=Math.min(100,unique/8*100)+'%';$('#synergyCount').textContent=unique+' / 8 clases';
    $('#synergyName').textContent=unique>=5?'Hermandad de hierro':unique>=3?'Trinidad de la cripta':'La primera llama';
    $('#synergyText').textContent=unique>=5?'Cinco clases o más: +2 daño a cada ataque.':unique>=3?'Tres clases: toda la cuadrilla gana +1 daño.':'Recluta tres clases para activar +1 daño en toda la cuadrilla.';
    if(game.phase==='reward')$('#message').textContent=game.message;
    if(game.phase==='over')$('#message').textContent=game.won?'El Rey Hueco ha caído.':'El último eco se apaga.';
    updateUnitBars();updateInventory();
  }
  function updateUnitBars(){
    for(const u of game.party){const el=$('#ally-'+u.id+'-');if(el){const fill=el.querySelector('.unit-hp i');if(fill)fill.style.width=Math.max(0,100*u.hp/unitMax(u))+'%';el.classList.toggle('down',u.hp<=0);}const card=$$('.roster-card').find(x=>x.dataset.role===u.id);if(card){const fill=card.querySelector('.roster-hp i');if(fill)fill.style.width=Math.max(0,100*u.hp/unitMax(u))+'%';card.classList.toggle('fallen',u.hp<=0);}}
    for(let i=0;i<game.enemies.length;i++){const e=game.enemies[i],el=$('#foe-'+e.id+'-'+i);if(el){const fill=el.querySelector('.unit-hp i');if(fill)fill.style.width=Math.max(0,100*e.hp/e.maxHp)+'%';el.classList.toggle('down',e.hp<=0);}}
  }
  function updateInventory(){
    const root=$('#inventory');root.replaceChildren();
    const labels=[];
    game.relics.forEach(id=>{const item=relics.find(x=>x.id===id);if(item)labels.push({kind:'item',icon:item.icon,name:item.name});});
    game.cores.forEach(id=>{const item=cores.find(x=>x.id===id);if(item)labels.push({kind:'core',icon:item.icon,name:item.name});});
    if(!labels.length){const chip=node('span',{class:'loot-chip'});chip.append(node('span',{class:'loot-icon'},'◇'),node('small',{},'Sin objetos · elige pactos al vencer'));root.append(chip);return;}
    labels.forEach(x=>{const chip=node('span',{class:'loot-chip '+x.kind});chip.append(node('span',{class:'loot-icon'},x.icon),node('small',{},x.name));root.append(chip);});
  }
  function paint(){updateInventory();setMapScene();buildBoard();drawParty();drawEnemies();updateSound();update();}
  function fresh(focus=false,date=null){
    clearTimeout(game?.battleTimer);clearTimeout(game?.spinTimer);$('#modal').hidden=true;
    game={wave:1,turn:0,battleTick:0,gold:0,embers:0,kills:0,damage:0,reelCount:1,symbols:Array(9).fill('templar'),held:new Set(),unlocked:new Set(['templar']),party:[{id:'templar',level:1,hp:roles.templar.hp}],enemies:[],cores:[],relics:[],bonusHp:0,guard:0,phase:'ready',mode:date?'daily':'classic',date,rng:date?seeded('ironcrypt-slotbound:'+date):null,message:date?'Reto diario · la rueda tiene una sola columna.':'Solo la rueda y un templario. La primera oleada empieza contigo.',over:false,won:false,tutorialRecruit:false,results:[],spinTimer:null,battleTimer:null};
    game.enemies=makeEnemies();paint();if(focus)$('#spin').focus();
  }
  function startClassic(){setDailyUrl(null);fresh(true);}
  function startDaily(date=today()){
    const valid=validDate(date);if(!valid)return;
    if(game&&!game.over&&game.phase!=='ready'&&$('#modal').hidden){game.message='Termina el combate antes de cambiar de reto.';update();return;}
    if(game&&game.phase==='ready'&&(game.wave>1||game.turn>0)&&!confirm('Empezar el reto diario reiniciará esta partida. ¿Continuar?'))return;
    setDailyUrl(valid);fresh(true,valid);
  }
  async function share(){
    if(game.mode!=='daily')return;const u=new URL(location.href);u.searchParams.set('daily',game.date);
    const result=game.won?'Cripta conquistada':'Oleada '+game.wave+' / '+TOTAL_WAVES;
    const msg='🜂 LA CRIPTA DE HIERRO\nReto diario · '+dateLabel(game.date)+'\n'+result+' · '+score()+' puntos · '+game.kills+' enemigos abatidos.\n¿Puedes superar mi run?';
    const button=$('#shareRun'),field=$('#shareFallback'),payload=msg+'\n'+u.href;field.hidden=true;field.value='';
    try{if(navigator.share){await navigator.share({title:'Reto diario · La cripta de hierro',text:msg,url:u.href});button.textContent='Resultado compartido';}
      else {let copied=false;try{if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(payload);copied=true;}}catch{}
        if(!copied){field.value=payload;field.hidden=false;field.focus();field.select();copied=document.execCommand('copy');if(!copied){button.textContent='Texto listo para copiar';return;}field.hidden=true;button.focus();}
        button.textContent='¡Copiado! Comparte el reto';}
      setTimeout(()=>{if(button.isConnected)button.textContent='Compartir resultado';},2200);
    }catch(error){if(error.name!=='AbortError'){field.value=payload;field.hidden=false;field.focus();field.select();button.textContent='Texto listo para copiar';}}
  }
  function sound(kind){
    if(!soundOn)return;try{const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)return;audioContext??=new Audio();if(audioContext.state==='suspended')audioContext.resume();const now=audioContext.currentTime;
      const seq={spin:[[115,.28,'sawtooth'],[180,.24,'triangle']],tap:[[420,.045,'triangle']],hold:[[620,.12,'sine']],deny:[[125,.13,'square']],hit:[[155,.1,'sawtooth']],enemy:[[100,.11,'square']],coin:[[740,.1,'sine'],[990,.14,'sine']],heal:[[520,.11,'sine'],[780,.15,'sine']],summon:[[470,.09,'triangle'],[650,.13,'sine']],merge:[[320,.11,'triangle'],[530,.12,'sine'],[780,.17,'sine']],unlock:[[440,.1,'sine'],[660,.15,'sine'],[880,.22,'sine']],victory:[[520,.13,'sine'],[660,.15,'sine'],[790,.2,'sine']],item:[[370,.09,'triangle'],[550,.14,'sine']]},notes=seq[kind]||[];
      notes.forEach(([hz,d,w],i)=>{const o=audioContext.createOscillator(),g=audioContext.createGain(),t=now+i*.075;o.type=w;o.frequency.setValueAtTime(hz,t);if(kind==='spin')o.frequency.exponentialRampToValueAtTime(190,t+d);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.045,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(audioContext.destination);o.start(t);o.stop(t+d+.02);});
    }catch{}
  }
  function updateSound(){const b=$('#soundBtn');b.setAttribute('aria-pressed',String(soundOn));b.setAttribute('aria-label',soundOn?'Silenciar sonido':'Activar sonido');b.title=soundOn?'Silenciar sonido':'Activar sonido';b.textContent=soundOn?'♫':'♩';}
  function fullscreen(){if(document.fullscreenElement){document.exitFullscreen?.();return;}document.documentElement.requestFullscreen?.().catch(()=>{game.message='Este navegador no permite pantalla completa.';update();});}
  try{soundOn=localStorage.getItem('ironCryptSoundV1')==='true';}catch{}
  $('#soundBtn').addEventListener('click',()=>{soundOn=!soundOn;try{localStorage.setItem('ironCryptSoundV1',String(soundOn));}catch{}updateSound();sound(soundOn?'unlock':'tap');});
  $('#fullscreenBtn').addEventListener('click',fullscreen);document.addEventListener('fullscreenchange',()=>$('#fullscreenBtn').setAttribute('aria-label',document.fullscreenElement?'Salir de pantalla completa':'Pantalla completa'));
  $('#spin').addEventListener('click',spin);$('#reset').addEventListener('click',()=>{if(game.phase!=='ready'&&game.phase!=='over')return;if(confirm('¿Abandonar esta run y volver al comienzo?'))startClassic();});$('#dailyBtn').addEventListener('click',()=>startDaily());$('#shareRun').addEventListener('click',share);
  $('#modal').addEventListener('keydown',e=>{if(e.key!=='Tab')return;const list=[...$('#modal').querySelectorAll('button:not(:disabled):not([hidden]),textarea:not([disabled]):not([hidden])')];if(!list.length)return;const first=list[0],last=list[list.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}});
  window.addEventListener('keydown',e=>{
    if(e.key>='1'&&e.key<='9'&&$('#modal').hidden){const col=Math.floor((Number(e.key)-1)/3),row=(Number(e.key)-1)%3;toggleHold(col*3+row);return;}
    if((e.code==='Space'||e.code==='Enter')&&!e.repeat&&!e.target.closest?.('button,[role="button"],textarea')&&$('#modal').hidden){e.preventDefault();spin();}
  });
  window.addEventListener('pagehide',()=>{clearTimeout(game?.battleTimer);clearTimeout(game?.spinTimer);});
  const initial=validDate(new URLSearchParams(location.search).get('daily'));fresh(false,initial);
  if('serviceWorker'in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('./sw.js').catch(()=>{});
})();
