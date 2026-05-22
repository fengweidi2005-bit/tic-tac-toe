const WINNING_LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
];

let board = Array(9).fill(null);
let currentPlayer = 'X';
let gameOver = false;
const score = { X: 0, O: 0, Draw: 0 };

const cells = document.querySelectorAll('.cell');
const statusEl = document.getElementById('status');
const resetBtn = document.getElementById('resetBtn');
const scoreX = document.getElementById('scoreX');
const scoreO = document.getElementById('scoreO');
const scoreDraw = document.getElementById('scoreDraw');

cells.forEach(cell => cell.addEventListener('click', handleClick));
resetBtn.addEventListener('click', resetGame);

function handleClick(e) {
  const idx = +e.target.dataset.index;
  if (gameOver || board[idx]) return;

  board[idx] = currentPlayer;
  e.target.textContent = currentPlayer;
  e.target.classList.add(currentPlayer.toLowerCase(), 'taken');

  const winner = getWinner();
  if (winner) {
    highlight(winner.line);
    statusEl.textContent = `Player ${winner.player} wins!`;
    score[winner.player]++;
    updateScore();
    gameOver = true;
    return;
  }

  if (board.every(Boolean)) {
    statusEl.textContent = "It's a draw!";
    score.Draw++;
    updateScore();
    gameOver = true;
    return;
  }

  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  statusEl.textContent = `Player ${currentPlayer}'s turn`;
}

function getWinner() {
  for (const line of WINNING_LINES) {
    const [a, b, c] = line;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { player: board[a], line };
    }
  }
  return null;
}

function highlight(line) {
  line.forEach(i => cells[i].classList.add('win'));
}

function resetGame() {
  board = Array(9).fill(null);
  currentPlayer = 'X';
  gameOver = false;
  statusEl.textContent = `Player X's turn`;
  cells.forEach(cell => {
    cell.textContent = '';
    cell.className = 'cell';
  });
}

function updateScore() {
  scoreX.textContent = score.X;
  scoreO.textContent = score.O;
  scoreDraw.textContent = score.Draw;
}
