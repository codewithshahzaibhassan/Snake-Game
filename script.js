const Board = document.querySelector(".board");
const Blockwidth = 80;
const BlockHeight = 80;
const column = Math.floor(Board.clientWidth / Blockwidth);
const rows = Math.floor(Board.clientHeight / BlockHeight);

const Modal = document.querySelector(".modall");
const StartButton = document.querySelector(".start-btn");
const ReStartButton = document.querySelector(".restart-btn");
const StartGame = document.querySelector(".start-game");
const ReStartGame = document.querySelector(".restart-game");

const HighScoreElement=document.querySelector(".high-score");
const ScoreElement=document.querySelector(".score");
const TimeElement=document.querySelector(".time");

let Score=0;
let Highscore=localStorage.getItem("Highscore");
    HighScoreElement.innerHTML=Highscore;
let Time=`0-0`;
let timeinterval=null;
// direction variable 
let direction = 'down';
// intervalid for snake movement 
let intervalid = null;
// store all Block in Blocks 
const Blocks = [];
// snake Position 
let snake = [{
    x: 1,
    y: 4,
}];
// initil food define 
let food = {
    x: 0,
    y: 0
};
//Random food generate...
function foodGenerater() {
    do {
        food = {
            x: Math.floor(Math.random() * rows),
            y: Math.floor(Math.random() * column),
        }
    } while (snake.some(segment => segment.x === food.x && segment.y === food.y))
};
// End food generater function 
// start Block Making function 
function BlockMaking() {
    for (let row = 0; row < rows; row++) {
        for (let colm = 0; colm < column; colm++) {
            let Block = document.createElement("div");
            Block.classList.add("block");
            Board.appendChild(Block)
            // Block.innerHTML = `${row}-${colm}`;
            Blocks[`${row}-${colm}`] = Block;
        }
    }
}
BlockMaking()
// End Block Making functiona
// Start Game Play function
function gameplay() {
    // Snake appear logic
    Blocks[`${snake[0].x}-${snake[0].y}`]?.classList.add("fill");
    // food apper logic .
    Blocks[`${food.x}-${food.y}`]?.classList.add("food");
    // Snake movement logic .
    let head = null;
    if (direction === "left") {
        head = { x: snake[0].x, y: snake[0].y - 1 };
    } else if (direction === "right") {
        head = { x: snake[0].x, y: snake[0].y + 1 };
    } else if (direction === "up") {
        head = { x: snake[0].x - 1, y: snake[0].y };
    } else if (direction === "down") {
        head = { x: snake[0].x + 1, y: snake[0].y };
    }
    // snake movement logic End.
    // gameover logic.
    if (head.x < 0 || head.x >= rows || head.y < 0 || head.y >= column) {
        gameover()
    };
    // End game over logic .
    //start self collesion gameover logic 
    for (let i = 1; i < snake.length; i++) {
        if (head.x === snake[i].x && head.y === snake[i].y) {
            gameover();
            return;
        }
    };
    // End self collesion gameover logic 

    // fode consume logic 
    if (head.x == food.x && head.y == food.y) {
        Blocks[`${food.x}-${food.y}`]?.classList.remove("food");
        // call foodGenerater function 
        foodGenerater();
        Blocks[`${food.x}-${food.y}`]?.classList.add("food");
        snake.unshift(head);
        Score+=5;
        ScoreElement.innerHTML=Score;
        if(Score>Highscore){
            Highscore=Score;
            localStorage.setItem("Highscore",Highscore.toString());
        }
    };
    
    // food cosume logic End.
    // End gameover logic 
    snake.forEach((element) => {
        Blocks[`${element.x}-${element.y}`]?.classList.remove("fill");
    });
    snake.unshift(head);
    snake.pop();
    snake.forEach((element) => {
        Blocks[`${element.x}-${element.y}`]?.classList.add("fill");
    });
};
// End game play function 
// start Game over function 
function gameover() {
    clearInterval(intervalid);
    clearInterval(timeinterval);
    Modal.style.display = "flex";
    StartGame.style.display = "none";
    ReStartGame.style.display = "flex";
    Score=0;
    ScoreElement.innerHTML=Score;
    HighScoreElement.innerHTML=Highscore;
    Time=`0-0`;
    TimeElement.innerHTML=Time;
};
// End game over function 
// start controler function 
function controler() {
    window.addEventListener("keydown", (e) => {
        if (e.key == "ArrowDown" && direction !== "up") {
            direction = "down";
        } else if (e.key == "ArrowUp" && direction !== "down") {
            direction = "up";
        } else if (e.key == "ArrowLeft" && direction !== "right") {
            direction = "left";
        } else if (e.key == "ArrowRight" && direction !== "left") {
            direction = "right";
        }
    });
};
// End game controler function 
// Call Controler function 
controler();
// time function making logic 
function Timefnc(){
        timeinterval=setInterval(() => {
        let [min,sec]=Time.split("-").map(Number);
        if(sec==59){
            min+=1;
            sec=0;
        }else{
            sec+=1;
        }
        Time=`${min}-${sec}`;
        TimeElement.innerHTML=Time;
    }, 1000);
}
StartButton.addEventListener("click", () => {
    // call foodGenerater function 
    foodGenerater()
    intervalid = setInterval(() => {
        gameplay()
    }, 300);
    Modal.style.display = "none";
    // time interval call
Timefnc();
});
ReStartButton.addEventListener("click", () => {

    // stop old game loop
    clearInterval(intervalid);
    clearInterval(timeinterval);

    // remove snake from board
    snake.forEach(segment => {
        Blocks[`${segment.x}-${segment.y}`]?.classList.remove("fill");
    });


    // remove old food
    if (food) {
        Blocks[`${food.x}-${food.y}`]?.classList.remove("food");
    }

    // hide modal
    Modal.style.display = "none";

    // reset snake
    snake = [{ x: 1, y: 4 }];

    // reset direction
    direction = "right";

    // generate new food
    foodGenerater();
    console.log("RESTART CLICKED");
    // start game again
    intervalid = setInterval(() => {
        gameplay();
    }, 300);
    // time interval fnc call 
    Timefnc();
});
