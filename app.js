const cells = document.querySelectorAll('.cell');
const resetBtn = document.getElementById('reset-btn');
const resetScoresBtn = document.getElementById('reset-scores-btn');
const newGameBtn = document.getElementById('new-btn');
const overlay = document.getElementById('overlay');
const msg = document.getElementById('msg');
const modalIcon = document.getElementById('modal-icon');
const turnIndicator = document.getElementById('turn-indicator');
const turnMarker = document.getElementById('turn-marker');
const scoreXEl = document.getElementById('score-x');
const scoreOEl = document.getElementById('score-o');
const scoreDrawEl = document.getElementById('score-draw');

let board = Array(9).fill('');
let turnX = true;
let gameActive = true;
let scores = { X: 0, O: 0, draw: 0 };

const WIN_PATTERNS = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6],
];

function init() {
    cells.forEach(function (cell) {
        cell.addEventListener('click', handleCellClick);
    });
    newGameBtn.addEventListener('click', resetGame);
    resetBtn.addEventListener('click', resetGame);
    resetScoresBtn.addEventListener('click', resetScores);
    updateTurnIndicator();
}

function handleCellClick(e) {
    var index = parseInt(e.target.dataset.index);

    if (board[index] !== '' || !gameActive) return;

    var mark = turnX ? 'X' : 'O';
    board[index] = mark;

    var cell = e.target;
    cell.textContent = mark;
    cell.classList.add(turnX ? 'cell-x' : 'cell-o', 'pop');
    cell.disabled = true;

    cell.addEventListener('animationend', function () {
        cell.classList.remove('pop');
    }, { once: true });

    var winPattern = checkWinner(mark);

    if (winPattern) {
        gameActive = false;
        highlightWinningCells(winPattern);
        scores[mark]++;
        updateScoreboard();
        setTimeout(function () { showModal(mark); }, 600);
        return;
    }

    if (board.every(function (c) { return c !== ''; })) {
        gameActive = false;
        scores.draw++;
        updateScoreboard();
        setTimeout(function () { showModal('draw'); }, 400);
        return;
    }

    turnX = !turnX;
    updateTurnIndicator();
}

function checkWinner(mark) {
    for (var i = 0; i < WIN_PATTERNS.length; i++) {
        var p = WIN_PATTERNS[i];
        if (board[p[0]] === mark && board[p[1]] === mark && board[p[2]] === mark) {
            return p;
        }
    }
    return null;
}

function highlightWinningCells(pattern) {
    pattern.forEach(function (index) {
        cells[index].classList.add('win-cell');
    });
}

function showModal(result) {
    if (result === 'draw') {
        modalIcon.textContent = '\uD83E\uDD1D';
        msg.textContent = "It's a Draw!";
        overlay.classList.add('draw');
    } else {
        var emoji = result === 'X' ? '\u274C' : '\u2B55';
        modalIcon.textContent = emoji;
        msg.textContent = result + ' Wins!';
        overlay.classList.remove('draw');
    }
    overlay.classList.remove('hide');
}

function updateTurnIndicator() {
    turnMarker.textContent = turnX ? 'X' : 'O';
    turnMarker.className = 'turn-marker ' + (turnX ? 'x-turn' : 'o-turn');
}

function updateScoreboard() {
    scoreXEl.textContent = scores.X;
    scoreOEl.textContent = scores.O;
    scoreDrawEl.textContent = scores.draw;
}

function resetGame() {
    board = Array(9).fill('');
    turnX = true;
    gameActive = true;

    cells.forEach(function (cell) {
        cell.textContent = '';
        cell.disabled = false;
        cell.className = 'cell';
    });

    overlay.classList.add('hide');
    overlay.classList.remove('draw');
    updateTurnIndicator();
}

function resetScores() {
    scores = { X: 0, O: 0, draw: 0 };
    updateScoreboard();
    resetGame();
}

init();
