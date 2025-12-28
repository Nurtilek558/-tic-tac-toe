const board = document.getElementById("board");
const status = document.getElementById("status");
const restartBtn = document.getElementById("restart");

let cells = [];
let currentPlayer = "X";
let gameActive = true;
const winPatterns = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // Горизонтали
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // Вертикали
    [0, 4, 8], [2, 4, 6] // Диагонали
];

// Создание игрового поля
function createBoard() {
    board.innerHTML = "";
    cells = [];
    for (let i = 0; i < 9; i++) {
        const cell = document.createElement("div");
        cell.classList.add("cell");
        cell.dataset.index = i;
        cell.addEventListener("click", handleMove);
        board.appendChild(cell);
        cells.push(cell);
    }
    currentPlayer = "X"; // Игрок начинает первым
    gameActive = true;
    status.textContent = `Ходит игрок: ${currentPlayer}`;
}

// Обработка хода
function handleMove(event) {
    if (!gameActive || currentPlayer !== "X") return;

    const cell = event.target;
    if (cell.classList.contains("taken")) return;

    makeMove(cell, "X");

    if (gameActive) {
        setTimeout(aiMove, 500); // Задержка перед ходом ИИ
    }
}

// Ход ИИ
function aiMove() {
    if (!gameActive) return;

    let bestMove = findBestMove();
    makeMove(cells[bestMove], "O");
}

// Логика поиска лучшего хода
function findBestMove() {
    // 1. Проверка на победный ход
    for (let i = 0; i < 9; i++) {
        if (!cells[i].classList.contains("taken")) {
            cells[i].textContent = "O";
            if (checkWin()) {
                cells[i].textContent = "";
                return i;
            }
            cells[i].textContent = "";
        }
    }

    // 2. Блокировка победного хода игрока
    for (let i = 0; i < 9; i++) {
        if (!cells[i].classList.contains("taken")) {
            cells[i].textContent = "X";
            if (checkWin()) {
                cells[i].textContent = "";
                return i;
            }
            cells[i].textContent = "";
        }
    }

    // 3. Ход в центр (если свободен)
    if (!cells[4].classList.contains("taken")) {
        return 4;
    }

    // 4. Ход в случайную свободную клетку
    let emptyCells = cells.filter(cell => !cell.classList.contains("taken"));
    return emptyCells[Math.floor(Math.random() * emptyCells.length)].dataset.index;
}

// Выполнение хода
function makeMove(cell, player) {
    if (cell.classList.contains("taken")) return;

    cell.textContent = player;
    cell.classList.add("taken");

    if (checkWin()) {
        status.textContent = `Победил ${player}!`;
        gameActive = false;
        return;
    }

    if (cells.every(cell => cell.classList.contains("taken"))) {
        status.textContent = "Ничья!";
        gameActive = false;
        return;
    }

    currentPlayer = player === "X" ? "O" : "X";
    status.textContent = `Ходит игрок: ${currentPlayer}`;
}

// Проверка победы
function checkWin() {
    return winPatterns.some(pattern =>
        pattern.every(index => cells[index].textContent === currentPlayer)
    );
}

// Перезапуск игры
restartBtn.addEventListener("click", () => {
    createBoard();
});

// Запуск игры
createBoard();
