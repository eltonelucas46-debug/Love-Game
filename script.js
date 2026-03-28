// 🔥 Your Firebase config here
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  databaseURL: "https://YOUR_PROJECT.firebaseio.com",
  projectId: "YOUR_PROJECT",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "XXXX",
  appId: "XXXX"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.database();

// Player scores
let eltoneScore = 0;
let devinnahScore = 0;
const targetScore = 30;
const winnerText = document.getElementById("winner");
const gameArea = document.getElementById("gameArea");

// Sync with Firebase
function updateScores() {
  db.ref('scores').set({ eltone: eltoneScore, devinnah: devinnahScore });
}

db.ref('scores').on('value', snapshot => {
  const data = snapshot.val();
  if(data) {
    eltoneScore = data.eltone;
    devinnahScore = data.devinnah;
    document.getElementById("eltoneScore").textContent = eltoneScore;
    document.getElementById("devinnahScore").textContent = devinnahScore;
    checkWinner();
  }
});

// Generate hearts
function createHeart() {
  const heart = document.createElement('div');
  heart.classList.add('heart');
  heart.textContent = '💖';
  heart.style.left = Math.random() * (gameArea.offsetWidth - 50) + 'px';
  heart.style.animationDuration = (3 + Math.random() * 3) + 's';

  heart.addEventListener('click', () => {
    const player = prompt("Who's catching? (Eltone/Devinnah)");
    if(player.toLowerCase() === 'eltone') eltoneScore++;
    else if(player.toLowerCase() === 'devinnah') devinnahScore++;
    updateScores();
    heart.remove();
  });

  gameArea.appendChild(heart);

  setTimeout(() => heart.remove(), 6000);
}

// Hearts fall every 1 second
setInterval(createHeart, 1000);

// Check for winner
function checkWinner() {
  if (eltoneScore >= targetScore) winnerText.textContent = "Eltone ❤️ Wins! I love you, Devinnah! 💕";
  else if (devinnahScore >= targetScore) winnerText.textContent = "Devinnah 💕 Wins! Eltone loves you! ❤️";
}
