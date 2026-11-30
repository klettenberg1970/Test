const canvas = document.getElementById('canvas');
 const container = document.getElementById('canvascontainer');
const punkte= document.getElementById('score');
const ende= document.getElementById('gameOver');
const ctx = canvas.getContext('2d');

const nrOfTilesInX = 30;
const nrOfTilesInY = 30;

let tileSize;   // ← NEU: deklarieren

const snakeColor = "blue";
let snakeX = 2;
let snakeY = 2;

let score = 0;
let speed =300;
let gameLoopInterval;

const foodColor = "green";
let foodX = getRandomNumber(0, nrOfTilesInX - 1);
let foodY = getRandomNumber(0, nrOfTilesInY - 1);

const fillTile = (x, y, color) => {
    ctx.fillStyle = color;
    ctx.fillRect(x * tileSize, y * tileSize, tileSize, tileSize);
};

const Direction = {
    UP: "UP",
    RIGHT: "RIGHT",
    DOWN: "DOWN",
    LEFT: "LEFT"
};


let snakeDirection = Direction.RIGHT;



function gameLoop() {
    clearCanvas();
    moveSnake();
    checkWallCollision(); 
     checkFoodCollision();
    fillTile(snakeX, snakeY, snakeColor);
    fillTile(foodX, foodY, foodColor);
    showScore();
     
};

function startGameLoop() {
    if (gameLoopInterval) {
        clearInterval(gameLoopInterval);
    }
    gameLoopInterval = setInterval(gameLoop, speed);
}

function getRandomNumber(start, end) {
    return Math.floor(Math.random() * (end - start + 1) + start);
}

function showScore (){
punkte.textContent = `Punkte: ${score}`
}

function checkFoodCollision() {
    if (snakeX == foodX && snakeY == foodY) {
        score = score + 1;

        // Geschwindigkeit erhöhen, aber nicht unter 100 ms
        speed = Math.max(50, speed - 50);

        startGameLoop();     // Timer mit neuem speed neu starten
        generateNewFood();
    }
}

function generateNewFood() {
    foodX = getRandomNumber(0, nrOfTilesInX-1);
    foodY = getRandomNumber(0, nrOfTilesInY-1);
}

function clearCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
}

function updateSize() {
   

    tileSize = Math.floor(Math.min(
        container.clientWidth  / nrOfTilesInX,
        container.clientHeight / nrOfTilesInY
    ));
    if (tileSize < 1) tileSize = 1;

    canvas.width  = nrOfTilesInX * tileSize;
    canvas.height = nrOfTilesInY * tileSize;
    canvas.style.width  = canvas.width  + 'px';
    canvas.style.height = canvas.height + 'px';
}

function moveSnake() {
    if (snakeDirection == Direction.UP) {
        snakeY = snakeY - 1;
    } else if (snakeDirection == Direction.RIGHT) {
        snakeX = snakeX + 1;
    } else if (snakeDirection == Direction.DOWN) {
        snakeY = snakeY + 1;
    } else if (snakeDirection == Direction.LEFT) {
        snakeX = snakeX - 1;
    }
}

function keyPressed(event) {
    if (event.key == "ArrowUp") {
        snakeDirection = Direction.UP;
    } else if (event.key == "ArrowRight") {
        snakeDirection = Direction.RIGHT;
    } else if (event.key == "ArrowDown") {
        snakeDirection = Direction.DOWN;
    } else if (event.key == "ArrowLeft") {
        snakeDirection = Direction.LEFT;
    }
}

function checkWallCollision() {
    // in X direction
    if (snakeX < 0 || snakeX > nrOfTilesInX) {
        gameOver();
    }

    // in Y direction
    if (snakeY < 0 || snakeY > nrOfTilesInY) {
        gameOver();
    }
}

function gameOver() {
    console.log('gameOver wurde aufgerufen!');   // ← TEST
    clearInterval(gameLoopInterval);
    ende.textContent = 'GAME OVER';
}



document.addEventListener("keydown", keyPressed);

window.addEventListener('resize', updateSize);  // bei Resize
updateSize();  
startGameLoop();                                  // ← NEU: einmal sofort!

