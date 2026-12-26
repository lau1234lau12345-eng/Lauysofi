(() => {
 const $=id=>document.getElementById(id);
 const screens={title:$('title-screen'),game:$('game-screen'),journal:$('journal-screen'),ending:$('ending-screen')};
 let chapter=0,eventIndex=0,visited=new Set(JSON.parse(localStorage.getItem('sl2026-visited')||'[]'));
 const memories=[
 ["📱","El primer mensaje","Un feliz cumpleaños que abrió la conversación."],
 ["☔","19 de marzo","La patadita, el colectivo y la discusión del huevo."],
 ["🌸","El perfume","Un comentario que dejó a Lau sin saber dónde meterse."],
 ["🧀","18 de mayo","Sofi esperó a Lau y compartieron tequeños."],
 ["🍫","Los brownies","La primera vez que Lau probó algo hecho por Sofi."],
 ["💋","30 de junio","Dos Bon o Bon y el primer beso."],
 ["🐧","La yerbera","Un regalo hecho a mano con un pingüino."],
 ["📸","El día de campo","Lau conoció a los amigos de Sofi."],
 ["💗","17 de septiembre","La pregunta que cambió la historia."],
 ["💐","17 de octubre","Un ramo de lirios y el primer mes."],
 ["⚽","17 de noviembre","La camiseta de River y los dos meses."],
 ["🎄","25 de diciembre","Los regalos de Navidad y el cierre del año."]
 ];
 function show(name){Object.values(screens).forEach(s=>s.hidden=true);screens[name].hidden=false}
 function saved(){localStorage.setItem('sl2026-visited',JSON.stringify([...visited]));}
 function current(){return window.CHAPTERS[chapter]}
 function render(){
   localStorage.setItem('sl2026-last-chapter',String(chapter));
   const ch=current(),ev=ch.events[eventIndex];
   $('chapter-number').textContent=`CAPÍTULO ${String(chapter+1).padStart(2,'0')}`;
   $('chapter-title').textContent=`${capitalize(ch.month)} · ${ch.title}`;
   $('scene-date').textContent=ch.date;
   $('speaker-name').textContent=ev.speaker;
   $('dialogue-text').textContent=ev.text;
   $('dialogue-text').classList.toggle('thought',!!ev.thought);
   $('scene-caption').textContent=ev.caption||'';
   $('progress-label').textContent=`${eventIndex+1} / ${ch.events.length}`;
   $('back-btn').disabled=eventIndex===0;
   $('next-btn').textContent=eventIndex===ch.events.length-1?(chapter===11?'Ver el final ♥':'Terminar capítulo'):'Siguiente ▶';
   $('prev-month').disabled=chapter===0;
   $('next-month').disabled=chapter===11;
   $('month-progress').textContent=`${ch.month} · 2026`;
   const scene=$('scene-window');scene.className='scene-window '+(ev.scene||ch.scene||'');
   const sprites=$('scene-sprites');
   const showSet=ev.show||['lau','sofi'];
   ['lau','sofi'].forEach(n=>{const s=$('sprite-'+n);s.classList.toggle('hidden-sprite',!showSet.includes(n));s.classList.remove('bounce','blush');});
   if(ev.anim==='blush')$('sprite-lau').classList.add('blush');
   if(ev.anim==='bounce'||ev.anim==='happy')$('sprite-sofi').classList.add('bounce');
   if(ev.anim==='kiss'){$('sprite-lau').classList.add('bounce');$('sprite-sofi').classList.add('bounce')}
   const props=(ev.props||[]).map((p,i)=>`<span class="prop" style="left:${8+i*13}%">${p}</span>`).join('');
   $('scene-props').innerHTML=props;
   const anim=$('special-animation');anim.innerHTML='';
   if(ev.anim==='cowboy')anim.innerHTML='<div class="cowboy">🤠</div>';
   if(ev.anim==='rain')anim.innerHTML=Array.from({length:24},(_,i)=>`<i class="rain-drop" style="left:${(i*41)%100}%;animation-delay:${(i%7)*-.13}s"></i>`).join('');
   const labels={typing:'✉️  escribiendo…',think:'¿?',shock:'?!',kiss:'♥  ♥',proposal:'¿QUERÉS SER MI NOVIA?',hearts:'♥  ♥  ♥',confetti:'✦  ✧  ✦',flash:'📸',gift:'🎁',hug:'♥',nervous:'…',drop:'🍦',shake:'!',urgent:'¡',laugh:'HA HA'};
   if(labels[ev.anim])anim.innerHTML=`<div class="pop">${labels[ev.anim]}</div>`;
   $('choices').innerHTML='';
   $('next-btn').disabled=false;
 }
 function capitalize(s){return s.charAt(0)+s.slice(1).toLowerCase()}
 function goEvent(delta){const ch=current();eventIndex=Math.max(0,Math.min(ch.events.length-1,eventIndex+delta));render()}
 function next(){
   const ch=current();
   if(eventIndex<ch.events.length-1){eventIndex++;render();return}
   visited.add(chapter);saved();
   if(chapter===11){show('ending');return}
   if(chapter<11){chapter++;eventIndex=0;render()}
 }
 function changeChapter(n){if(n<0||n>11)return;chapter=n;eventIndex=0;render()}
 function openJournal(){show('journal');$('memory-grid').innerHTML=memories.map((m,i)=>`<article class="memory-card"><span>${m[0]}</span><strong>${m[1]}</strong><p>${m[2]}</p></article>`).join('')}
 $('start-btn').addEventListener('click',()=>{chapter=0;eventIndex=0;show('game');render()});
 $('continue-btn').addEventListener('click',()=>{chapter=Number(localStorage.getItem('sl2026-last-chapter')||0);eventIndex=0;show('game');render()});
 $('memories-btn').addEventListener('click',openJournal);
 $('home-btn').addEventListener('click',()=>show('title'));
 $('journal-btn').addEventListener('click',openJournal);
 $('journal-close').addEventListener('click',()=>{show('game');render()});
 $('next-btn').addEventListener('click',next);
 $('back-btn').addEventListener('click',()=>goEvent(-1));
 $('prev-month').addEventListener('click',()=>changeChapter(chapter-1));
 $('next-month').addEventListener('click',()=>changeChapter(chapter+1));
 $('ending-home').addEventListener('click',()=>show('title'));
 $('continue-btn').hidden=!localStorage.getItem('sl2026-last-chapter');
 const originalRender=render;
 // Persist current month for the Continue button.
 const observer=new MutationObserver(()=>{if(!screens.game.hidden)localStorage.setItem('sl2026-last-chapter',String(chapter));});
 observer.observe(screens.game,{attributes:true,attributeFilter:['hidden']});
 // Keyboard navigation for desktop.
 document.addEventListener('keydown',e=>{if(screens.game.hidden)return;if(e.key==='ArrowRight'||e.key===' '){e.preventDefault();next()}if(e.key==='ArrowLeft')goEvent(-1)});
 show('title');
})();