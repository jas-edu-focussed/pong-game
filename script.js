const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const playerScoreEl = document.getElementById("playerScore");
const aiScoreEl = document.getElementById("aiScore");
const restartBtn = document.getElementById("restartBtn");

const WIN_SCORE = 7;

const state = {
  running: true,
  winner: "",
  playerScore: 0,
  aiScore: 0,
  keys: {
    up: false,
    down: false,
  },
};

const paddle = {
  w: 14,
  h: 110,
  speed: 8,
};

const player = {
  x: 28,
  y: canvas.height / 2 - paddle.h / 2,
  vy: 0,
};

const ai = {
  x: canvas.width - 28 - paddle.w,
  y: canvas.height / 2 - paddle.h / 2,
  vy: 0,
  maxSpeed: 6.2,
  reaction: 0.1,
};

const ball = {
  x: canvas.width / 2,
  y: canvas.height / 2,
  r: 9,
  speed: 6.5,
  vx: 6.5 * (Math.random() < 0.5 ? -1 : 1),
  vy: Math.random() * 4 - 2,
};

function resetBall(scoredOnLeft) {
  ball.x = canvas.width / 2;
  ball.y = canvas.height / 2;
  ball.speed = 6.5;
  const dir = scoredOnLeft ? 1 : -1;
  ball.vx = dir * ball.speed;
  ball.vy = Math.random() * 5 - 2.5;
}

function resetGame() {
  state.running = true;
  state.winner = "";
  state.playerScore = 0;
  state.aiScore = 0;
  player.y = canvas.height / 2 - paddle.h / 2;
  ai.y = canvas.height / 2 - paddle.h / 2;
  resetBall(Math.random() < 0.5);
  syncHud();
}

function syncHud() {
  playerScoreEl.textContent = String(state.playerScore);
  aiScoreEl.textContent = String(state.aiScore);
}

function clampPaddles() {
  player.y = Math.max(0, Math.min(canvas.height - paddle.h, player.y));
  ai.y = Math.max(0, Math.min(canvas.height - paddle.h, ai.y));
}

function handleInput() {
  player.vy = 0;
  if (state.keys.up) player.vy = -paddle.speed;
  if (state.keys.down) player.vy = paddle.speed;
  player.y += player.vy;
}

function moveAI() {
  const target = ball.y - paddle.h / 2 + ball.vy * 2.5;
  const delta = target - ai.y;
  ai.vy += delta * ai.reaction;
  ai.vy *= 0.85;
  ai.vy = Math.max(-ai.maxSpeed, Math.min(ai.maxSpeed, ai.vy));
  ai.y += ai.vy;
}

function collideWithPaddle(p) {
  return (
    ball.x - ball.r < p.x + paddle.w &&
    ball.x + ball.r > p.x &&
    ball.y + ball.r > p.y &&
    ball.y - ball.r < p.y + paddle.h
  );
}

function handlePaddleCollision(p, isPlayer) {
  const relative = (ball.y - (p.y + paddle.h / 2)) / (paddle.h / 2);
  const bounce = relative * 1.15;
  ball.speed = Math.min(ball.speed + 0.25, 13);
  ball.vx = (isPlayer ? 1 : -1) * ball.speed;
  ball.vy = bounce * ball.speed;
  ball.x = isPlayer ? p.x + paddle.w + ball.r : p.x - ball.r;
}

function updateBall() {
  ball.x += ball.vx;
  ball.y += ball.vy;

  if (ball.y - ball.r <= 0) {
    ball.y = ball.r;
    ball.vy *= -1;
  }
  if (ball.y + ball.r >= canvas.height) {
    ball.y = canvas.height - ball.r;
    ball.vy *= -1;
  }

  if (collideWithPaddle(player) && ball.vx < 0) {
    handlePaddleCollision(player, true);
  }
  if (collideWithPaddle(ai) && ball.vx > 0) {
    handlePaddleCollision(ai, false);
  }

  if (ball.x + ball.r < 0) {
    state.aiScore++;
    syncHud();
    checkGameOver();
    if (state.running) resetBall(true);
  }

  if (ball.x - ball.r > canvas.width) {
    state.playerScore++;
    syncHud();
    checkGameOver();
    if (state.running) resetBall(false);
  }
}

function checkGameOver() {
  if (state.playerScore >= WIN_SCORE) {
    state.running = false;
    state.winner = "You win!";
  } else if (state.aiScore >= WIN_SCORE) {
    state.running = false;
    state.winner = "AI wins!";
  }
}

function drawCenterLine() {
  ctx.strokeStyle = "rgba(244, 241, 222, 0.22)";
  ctx.setLineDash([9, 14]);
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(canvas.width / 2, 0);
  ctx.lineTo(canvas.width / 2, canvas.height);
  ctx.stroke();
  ctx.setLineDash([]);
}

function drawPaddle(x, y) {
  ctx.fillStyle = "#f4f1de";
  ctx.fillRect(x, y, paddle.w, paddle.h);
}

function drawBall() {
  ctx.fillStyle = "#f2cc8f";
  ctx.beginPath();
  ctx.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2);
  ctx.fill();
}

function drawGameOver() {
  ctx.fillStyle = "rgba(0, 0, 0, 0.55)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#f4f1de";
  ctx.textAlign = "center";
  ctx.font = "bold 56px Trebuchet MS, sans-serif";
  ctx.fillText("Game Over", canvas.width / 2, canvas.height / 2 - 34);

  ctx.fillStyle = "#f2cc8f";
  ctx.font = "bold 40px Trebuchet MS, sans-serif";
  ctx.fillText(state.winner, canvas.width / 2, canvas.height / 2 + 20);

  ctx.fillStyle = "#e07a5f";
  ctx.font = "24px Trebuchet MS, sans-serif";
  ctx.fillText(
    "Press Restart Game to play again",
    canvas.width / 2,
    canvas.height / 2 + 72,
  );
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawCenterLine();
  drawPaddle(player.x, player.y);
  drawPaddle(ai.x, ai.y);
  drawBall();

  if (!state.running) {
    drawGameOver();
  }
}

function tick() {
  if (state.running) {
    handleInput();
    moveAI();
    clampPaddles();
    updateBall();
  }
  draw();
  requestAnimationFrame(tick);
}

window.addEventListener("keydown", (e) => {
  if (e.key === "w" || e.key === "ArrowUp") state.keys.up = true;
  if (e.key === "s" || e.key === "ArrowDown") state.keys.down = true;
});

window.addEventListener("keyup", (e) => {
  if (e.key === "w" || e.key === "ArrowUp") state.keys.up = false;
  if (e.key === "s" || e.key === "ArrowDown") state.keys.down = false;
});

restartBtn.addEventListener("click", resetGame);

syncHud();
tick();
