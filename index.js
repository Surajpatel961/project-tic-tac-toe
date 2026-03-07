let board = ["", "", "", "", "", "", "", "", "",];
let currentPlayer = "X";
let computer = "O";
let gameActive = true;
let available = [];

const cells = document.querySelectorAll(".cell");

cells.forEach((cell) => {
    cell.addEventListener("click", HandleClick);
});

function HandleClick(event) {

    if (!gameActive) return;

    const playerIndex = event.target.dataset.index;

    if (board[playerIndex] !== "") return;

    board[playerIndex] = currentPlayer;
    event.target.textContent = currentPlayer;

    if (checkWinner()) return;

    if (!board.includes("")) {
        setTimeout(() => {
            gameActive = false;
            alert("Draw");
            return;
        }, 0);
    }

    computerMove();
}

function computerMove() {

    if (!gameActive) return;

    let available = [];

    board.forEach((cell, index) => {
        if (cell === "") {
            available.push(index);
        }
    });

    if(available.length === 0) return;

    let randomIndex =
        available[Math.floor(Math.random() * available.length)];

    board[randomIndex] = computer;
    cells[randomIndex].textContent = computer;

    checkWinner();
}

const winningPattern = [[0, 1, 2],
[3, 4, 5],
[6, 7, 8],
[0, 3, 6],
[1, 4, 7],
[2, 5, 8],
[0, 4, 8],
[2, 4, 6]];

function checkWinner() {

    for (let combo of winningPattern) {

        let [a, b, c] = combo;

        if (
            board[a] !== "" &&
            board[a] === board[b] &&
            board[a] === board[c]
        ) {

            cells[a].classList.add("win");
            cells[b].classList.add("win");
            cells[c].classList.add("win");

            showWinner(board[a]);

            gameActive = false;

            return true;
        }
    }

    return false;
}

function showWinner(player) {

    const popup = document.getElementById("winnerPopup");

    popup.textContent = `🎉 Player ${player} Wins!`;
    popup.classList.add("show-popup");
}

document.querySelector(".reset-btn").addEventListener("click", () => {

    cells.forEach(cell => {
        cell.textContent = "";
        cell.classList.remove("win");
    });

    board.fill("");

    document.getElementById("winnerPopup")
            .classList.remove("show-popup");

    currentPlayer = "X";
    gameActive = true;
});