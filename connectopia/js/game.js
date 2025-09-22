// --- Initialization ---
let board = createEmptyBoard();
let history = [];
let stats = {wins:0, losses:0, avgMoves:0};
let voiceMode = 'serious';
let lang = 'en';
let synth = window.speechSynthesis;

// Load voicepacks (JSON with phrases)
const voicepacks = {
  serious: {/*...*/},
  trash: {/*...*/},
  coach: {/*...*/}
};

// Sound effects
const soundDrop = new Audio('assets/audio/drop.mp3');
const soundWin  = new Audio('assets/audio/win.mp3');
const soundTaunt = new Audio('assets/audio/taunt.mp3');

// Particle fx init (e.g. using tsParticles library or Canvas)
initParticles('#particle-bg');

// Build board UI
renderBoard();

// Event listeners
document.getElementById('voiceMode').onchange = e => voiceMode = e.target.value;
document.getElementById('language').onchange = e => lang = e.target.value;
document.getElementById('hintBtn').onclick = showHint;
document.getElementById('replayBtn').onclick = replayGame;

// --- Core gameplay ---
function placeDisc(col) {
  let row = findAvailableRow(board, col);
  if (row < 0) return;
  board[row][col] = currentPlayer;
  history.push({player: currentPlayer, col, row});
  animateDiscDrop(col, row);
  soundDrop.play();
  showRandomEmote();
  speak(getPhrase('drop'));

  if (checkWin(board, currentPlayer)) {
    endGame(currentPlayer);
  } else {
    currentPlayer = 3 - currentPlayer;
    speak(getPhrase('turn', currentPlayer));
  }
}

// --- Hint system ---
function showHint(){
  let bestCol = computeBestMove(board, currentPlayer);
  highlightColumn(bestCol);
  speak(getPhrase('hint', currentPlayer));
}

// --- Game end ---
function endGame(player){
  speak(getPhrase('win', player));
  soundWin.play();
  confettiEffect();
  updateStats(player);
}

// --- Replay ---
function replayGame(){
  if (!history.length) return;
  resetBoardUI();
  let delay = 0;
  for (let move of history) {
    setTimeout(() => {
      animateDiscDrop(move.col, move.row);
    }, delay);
    delay += 600;
  }
}

// --- Speech helper ---
function speak(key, player=null){
  let phrase = voicepacks[voiceMode][key][lang];
  if (player) phrase = phrase.replace('{player}', player);
  let utter = new SpeechSynthesisUtterance(phrase);
  utter.lang = lang;
  synth.speak(utter);
}

// --- Emotes ---
function showRandomEmote(){
  let emotes = ['😮','🎉','😤','😎'];
  let e = emotes[Math.floor(Math.random()*emotes.length)];
  let div = document.createElement('div');
  div.className = 'emote';
  div.innerText = e;
  document.getElementById('emote-layer').append(div);
  setTimeout(()=>div.remove(), 1500);
}

// --- Stats Chart ---
function drawStats(){
  new Chart(document.getElementById('statsChart'), {
    type:'line',
    data: {
      labels:['Wins','Losses'],
      datasets:[{
        label:'Your Stats',
        data:[stats.wins,stats.losses],
        backgroundColor:'rgba(138,0,255,0.3)',
        borderColor:'#8A00FF',
        borderWidth:2
      }]
    },
    options: { responsive:true }
  });
}
