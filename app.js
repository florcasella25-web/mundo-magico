const startBtn=document.getElementById('startBtn');
const welcome=document.querySelector('.welcome');
const worlds=document.getElementById('worlds');
const activity=document.getElementById('activity');
startBtn.addEventListener('click',()=>{welcome.hidden=true;worlds.hidden=false;});
const rounds=[{letter:'A',word:'ÁRBOL',emoji:'🌳'},{letter:'E',word:'ELEFANTE',emoji:'🐘'},{letter:'I',word:'ISLA',emoji:'🏝️'},{letter:'O',word:'OSO',emoji:'🐻'},{letter:'U',word:'UVA',emoji:'🍇'}];
let round=0,stars=0;
document.querySelectorAll('.world').forEach(btn=>btn.addEventListener('click',()=>{
 const w=btn.dataset.world;
 if(w==='letters'){round=0;showRound();return;}
 const messages={syllables:'¡Pronto vas a poder unir sílabas para formar palabras!',words:'¡Estamos preparando el Castillo para construir palabras!',library:'¡La Biblioteca Encantada pronto tendrá cuentos interactivos!',creators:'¡Muy pronto vas a inventar tus propias historias!'};
 activity.innerHTML=`<h3>${btn.querySelector('b').textContent}</h3><p>${messages[w]}</p><button class="back" onclick="closeActivity()">Volver a los mundos</button>`;
}));
function showRound(){
 const r=rounds[round];const distractors=rounds.filter(x=>x.letter!==r.letter).sort(()=>Math.random()-.5).slice(0,2);
 const options=[r,...distractors].sort(()=>Math.random()-.5);
 activity.innerHTML=`<h3>🐉 Draco te pregunta</h3><p>¿Qué vocal escuchás al comienzo de <b>${r.word}</b> ${r.emoji}?</p><div class="choices">${options.map(o=>`<button class="choice" data-letter="${o.letter}">${o.letter}</button>`).join('')}</div><p class="feedback" id="feedback"></p><p>⭐ Estrellas: ${stars}</p><button class="back" onclick="closeActivity()">Volver a los mundos</button>`;
 activity.querySelectorAll('.choice').forEach(b=>b.addEventListener('click',()=>{
  const f=document.getElementById('feedback');
  if(b.dataset.letter===r.letter){stars++;f.textContent='¡Muy bien! ¡Encontraste la vocal! ✨';activity.querySelectorAll('.choice').forEach(x=>x.disabled=true);setTimeout(()=>{round++;if(round<rounds.length)showRound();else{activity.innerHTML=`<h3>¡Misión cumplida! 🎉</h3><p>Ganaste ${stars} estrellas ayudando a Draco.</p><button class="action" onclick="restartGame()">Jugar otra vez</button><br><button class="back" onclick="closeActivity()">Volver a los mundos</button>`;}},900);}
  else f.textContent='¡Casi! Probá otra vez. Draco te ayuda 💜';
 }));
}
window.closeActivity=()=>{activity.innerHTML='';};
window.restartGame=()=>{round=0;showRound();};
if('serviceWorker' in navigator && location.protocol.startsWith('http')){window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));}
