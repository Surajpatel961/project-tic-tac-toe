let board = ["", "", "", "", "", "", "", "", "",];
let currentPlayer = "X";
let gameActive = true;

const winningPattern = [[0, 1, 2],
[3, 4, 5],
[6, 7, 8],
[0, 3, 6],
[1, 4, 7],
[2, 5, 8],
[0, 4, 8],
[2, 4, 6]];

const cells = document.querySelectorAll(".cell");

cells.forEach((cell) => {
    cell.addEventListener("click", HandleClick);
});

function HandleClick(event) {
    if (event.target.textContent != "") return;
    if (!gameActive) return;

    const index = event.target.dataset.index;
    board[index] = currentPlayer;
    console.log(board)

    event.target.textContent = currentPlayer;
    
    let winner = checkWinner();
    let winnerPlayer = currentPlayer;

    if (winner) {
        gameActive = false;
        setTimeout(() => {
            alert(winnerPlayer + " is winner")
        }, 0);
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";

    if (!winner && !board.includes("")) {
        gameActive = false;
        setTimeout(() => {
            alert(" draw")
        }, 0);
    }


     function checkWinner() {

    for (let combo of winningPattern) {

        let [a, b, c] = combo;

        if (board[a] &&
            board[a] === board[b] &&
            board[a] === board[c]) {

            cells[a].classList.add("win");
            cells[b].classList.add("win");
            cells[c].classList.add("win");

            showWinner(board[a]);
            gameActive = false;
            return;
        }
    }
}

    function showWinner(player) {
    
        const popup = document.getElementById("winnerPopup");
    
        popup.textContent = `🎉 Player ${player} Wins!`;
        popup.classList.add("show-popup");
    
    }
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

     


