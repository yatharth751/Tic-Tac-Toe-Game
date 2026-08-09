let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset");
let newBtn = document.querySelector("#new-btn");
let msg = document.querySelector("#msg");
let msgContainer = document.querySelector(".msg-container");

// Enable boxes funtion
const enableBoxes = () => {
  for (let b of boxes) {
    b.disabled = false;
    b.innerText = "";
  }
};

// reset button function
const resetGame = () => {
  turnO = true;
  enableBoxes();
  msgContainer.classList.add("hide");
};

// Draw  condition
const gameDraw = () => {
  msg.innerText = `Game was a Draw.`;
  msgContainer.classList.remove("hide");
  disableBoxes();
};

// Functionality for reset and new game button
newBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);

// For two players X and O
let turnO = true; //if true O will come else X
let count = 0;
const winPattern = [
  [0, 1, 2], // top row
  [3, 4, 5], // middle row
  [6, 7, 8], // bottom row

  [0, 3, 6], // left column
  [1, 4, 7], // middle column
  [2, 5, 8], // right column

  [0, 4, 8], // diagonal
  [2, 4, 6], // diagonal
];

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    console.log("Box was clicked");
    if (turnO) {
      box.innerHTML = "O";
      turnO = false;
    } else {
      box.innerHTML = "X";
      turnO = true;
    } //The problem here is the content of box will keep changing unless we disbale the button

    // Disabling the button
    box.disabled = true;
    count++;

    let isWinner = checkWinner();

    if (count === 9 && !isWinner) {
      gameDraw();
    }
  });
});

// Function to disable all the boxes after win
const disableBoxes = () => {
  for (let b of boxes) {
    b.disabled = true;
  }
};

const showWinner = (winner) => {
  msgContainer.classList.remove("hide");
  msg.innerText = `Winner is ${winner}`;
  disableBoxes();
};
const checkWinner = () => {
  for (let pattern of winPattern) {
    let p1val = boxes[pattern[0]].innerText;
    let p2val = boxes[pattern[1]].innerText;
    let p3val = boxes[pattern[2]].innerText;

    if (p1val != "" && p2val != "" && p3val != "") {
      if (p1val === p2val && p2val === p3val) {
        console.log("Winner is", p1val);
        showWinner(`${p1val}`);
        boxes.disabled = true;
      }
    }
  }
};
