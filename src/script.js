// --- Elements ---
const homeScreen = document.getElementById('home-screen');
const gameScreen = document.getElementById('game-screen');
const startBtn = document.getElementById('start-btn');
const mainQuitBtn = document.getElementById('main-quit-btn');

const cells = document.querySelectorAll('.cell');
const statusText = document.getElementById('status');
const resetBtn = document.getElementById('reset-btn');
const strikeSvg = document.getElementById('strike-svg');
const strikeLine = document.getElementById('strike-line');

const winnerOverlay = document.getElementById('winner-overlay');
const overlayText = document.getElementById('overlay-text');
const overlayReset = document.getElementById('overlay-reset');
const overlayQuit = document.getElementById('overlay-quit');

const scoreXElement = document.getElementById('score-x');
const scoreOElement = document.getElementById('score-o');
const nameXElement = document.getElementById('name-x');
const nameOElement = document.getElementById('name-o');

// --- State ---
let currentPlayer = 'X';
let gameState = ["", "", "", "", "", "", "", "", ""];
let gameActive = true;
let scoreX = 0;
let scoreO = 0;

const winningConditions = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
];

const strikeCoords = [
    { x1: 10, y1: 50, x2: 290, y2: 50 }, { x1: 10, y1: 150, x2: 290, y2: 150 }, { x1: 10, y1: 250, x2: 290, y2: 250 },
    { x1: 50, y1: 10, x2: 50, y2: 290 }, { x1: 150, y1: 10, x2: 150, y2: 290 }, { x1: 250, y1: 10, x2: 250, y2: 290 },
    { x1: 20, y1: 20, x2: 280, y2: 280 }, { x1: 280, y1: 20, x2: 20, y2: 280 }
];

// --- Handlers ---
function getPlayerName(symbol) {
    const name = symbol === 'X' ? nameXElement.innerText : nameOElement.innerText;
    return name.trim() || `Player ${symbol}`;
}

startBtn.addEventListener('click', () => {
    homeScreen.classList.add('hidden');
    gameScreen.classList.remove('hidden');
    updateStatus();
});

const quitAction = () => {
    winnerOverlay.classList.add('hidden');
    gameScreen.classList.add('hidden');
    homeScreen.classList.remove('hidden');
    fullReset();
};

overlayQuit.addEventListener('click', quitAction);
mainQuitBtn.addEventListener('click', quitAction);

function handleCellClick(e) {
    const index = e.target.getAttribute('data-index');
    if (gameState[index] !== "" || !gameActive) return;

    gameState[index] = currentPlayer;
    e.target.innerText = currentPlayer;
    e.target.classList.remove('cell-active');
    e.target.classList.add(currentPlayer === 'X' ? 'text-x' : 'text-o');

    checkResult();
}

function checkResult() {
    let roundWon = false;
    let winIndex = -1;

    for (let i = 0; i < winningConditions.length; i++) {
        const [a, b, c] = winningConditions[i];
        if (gameState[a] && gameState[a] === gameState[b] && gameState[a] === gameState[c]) {
            roundWon = true;
            winIndex = i;
            break;
        }
    }

    if (roundWon) {
        gameActive = false;
        drawWinLine(winIndex);
        return;
    }

    if (!gameState.includes("")) {
        gameActive = false;
        showOverlay("DRAW MATCH");
        return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";
    updateStatus();
}

function updateStatus() {
    statusText.innerText = `${getPlayerName(currentPlayer).toUpperCase()}'S TURN`;
    statusText.style.color = currentPlayer === 'X' ? '#22d3ee' : '#f43f5e';
}

function drawWinLine(index) {
    const coords = strikeCoords[index];
    strikeLine.setAttribute('x1', coords.x1);
    strikeLine.setAttribute('y1', coords.y1);
    strikeLine.setAttribute('x2', coords.x2);
    strikeLine.setAttribute('y2', coords.y2);
    strikeSvg.classList.remove('hidden');

    setTimeout(() => {
        if (currentPlayer === 'X') scoreX++; else scoreO++;
        scoreXElement.innerText = scoreX;
        scoreOElement.innerText = scoreO;
        showOverlay(`${getPlayerName(currentPlayer).toUpperCase()} WINS!`);
    }, 800);
}

function showOverlay(text) {
    overlayText.innerText = text;
    overlayText.style.color = text.includes(getPlayerName('X').toUpperCase()) ? '#22d3ee' : text.includes(getPlayerName('O').toUpperCase()) ? '#f43f5e' : '#fff';
    winnerOverlay.classList.remove('hidden');
}

function restartMatch() {
    currentPlayer = "X";
    gameState = ["", "", "", "", "", "", "", "", ""];
    gameActive = true;
    winnerOverlay.classList.add('hidden');
    strikeSvg.classList.add('hidden');
    updateStatus();
    cells.forEach(cell => {
        cell.innerText = "";
        cell.classList.add('cell-active');
        cell.classList.remove('text-x', 'text-o');
    });
}

function fullReset() {
    restartMatch();
    scoreX = 0; scoreO = 0;
    scoreXElement.innerText = '0';
    scoreOElement.innerText = '0';
    nameXElement.innerText = 'Player X';
    nameOElement.innerText = 'Player O';
}

// Name editing safety
[nameXElement, nameOElement].forEach(el => {
    el.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); el.blur(); updateStatus(); } });
    el.addEventListener('blur', updateStatus);
});

cells.forEach(cell => cell.addEventListener('click', handleCellClick));
resetBtn.addEventListener('click', restartMatch);
overlayReset.addEventListener('click', restartMatch);