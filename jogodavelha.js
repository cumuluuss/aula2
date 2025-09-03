
let currentPlayer = 'X';
let gameBoard = ['', '', '', '', '', '', '', '', ''];
let gameActive = true;

const winningConditions = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

function makeMove(cellIndex) {
    if (gameBoard[cellIndex] !== '' || !gameActive) {
        return;
    }

    gameBoard[cellIndex] = currentPlayer;
    document.getElementById(`cell-${cellIndex}`).textContent = currentPlayer;

    if (checkWinner()) {
        document.getElementById('game-status').textContent = `Jogador ${currentPlayer} venceu!`;
        gameActive = false;
        return;
    }

    if (gameBoard.every(cell => cell !== '')) {
        document.getElementById('game-status').textContent = 'Empate!';
        gameActive = false;
        return;
    }

    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    document.getElementById('game-status').textContent = `Vez do jogador ${currentPlayer}`;
}

function checkWinner() {
    return winningConditions.some(condition => {
        return condition.every(index => {
            return gameBoard[index] === currentPlayer;
        });
    });
}

function resetGame() {
    currentPlayer = 'X';
    gameBoard = ['', '', '', '', '', '', '', '', ''];
    gameActive = true;
    document.getElementById('game-status').textContent = 'Vez do jogador X';
    
    for (let i = 0; i < 9; i++) {
        document.getElementById(`cell-${i}`).textContent = '';
    }
}
