document.addEventListener("DOMContentLoaded",()=>{
  const splash=document.getElementById("splash-screen");
  const app=document.getElementById("app");
  setTimeout(()=>{
    splash.classList.add("hidden");
    app.classList.remove("hidden");
    renderMenu();
  },2000);
});

function renderMenu(){
  document.getElementById("app").innerHTML=`
    <h2>Choisis ton jeu 🎉</h2>
    <div class="grid">
      <div class="card-option card-action" onclick="startActionVerite()"><span>🎴</span><h3>Action ou Vérité</h3></div>
      <div class="card-option card-rps" onclick="startRPS()"><span>✊</span><h3>Pierre-Feuille-Ciseaux</h3></div>
      <div class="card-option card-bottle" onclick="startBottle()"><span>🍾</span><h3>Spin the Bottle</h3></div>
      <div class="card-option card-purple" onclick="startPurple()"><span>🟣</span><h3>Purple</h3></div>
      <div class="card-option card-quipourrait" onclick="startQuiPourrait()"><span>❓</span><h3>Qui pourrait</h3></div>
      <div class="card-option card-quiz" onclick="startQuiz()"><span>📚</span><h3>Quiz Équipe</h3></div>
    </div>
  `;
}

function startActionVerite(){alert("Action ou Vérité en cours...");}
function startRPS(){alert("Pierre-Feuille-Ciseaux en cours...");}
function startBottle(){alert("Spin the Bottle en cours...");}
function startQuiPourrait(){alert("Qui pourrait en cours...");}
function startQuiz(){alert("Quiz équipe en cours...");}

// Jeu Purple (cartes flip)
let deck=[];
function startPurple(){
  const app=document.getElementById("app");
  app.innerHTML=`
    <h2>Purple 🟣</h2>
    <button onclick="shuffleDeck()">🔀 Mélanger</button>
    <button onclick="drawCard()">🎴 Tirer une carte</button>
    <div id="card-zone"></div>
    <button onclick="renderMenu()">⬅️ Retour</button>
  `;
}
function buildDeck(){
  const suits=['♥','♦','♣','♠'];
  const values=['A','2','3','4','5','6','7','8','9','10','J','Q','K'];
  deck=[];
  for(let s of suits){for(let v of values){deck.push({suit:s,value:v});}}
}
function shuffleDeck(){
  buildDeck();
  for(let i=deck.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [deck[i],deck[j]]=[deck[j],deck[i]];
  }
  playSound('shuffle.mp3');
  alert("Cartes mélangées !");
}
function drawCard(){
  if(deck.length===0) buildDeck();
  const card=deck.pop();
  const zone=document.getElementById("card-zone");
  const color=(card.suit==='♥'||card.suit==='♦')?'red':'white';
  zone.innerHTML=`
    <div class="card" style="color:${color};font-size:2em;margin-top:20px;">
      ${card.value}${card.suit}
    </div>
  `;
  playSound('flip.mp3');
}
function playSound(file){
  const audio=new Audio(file);
  audio.play();
}
