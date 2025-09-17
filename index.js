const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const snake = [
    {x: 0, y: 0},
    {x: 40, y: 0},
    {x: 80, y: 0},
]

let direction = {x: 0, y: 0}
document.addEventListener("keydown", (e) => {
    if (e.key === 'w') direction = { x: 0, y: -40 };
    if (e.key === 's') direction = { x: 0, y: 40 };
    if (e.key === 'a') direction = { x: -40, y: 0 };
    if (e.key === 'd') direction = { x: 40, y: 0 };
});

function drawBoard(){
    ctx.fillStyle = 'green';
    for (let segment of snake){
        ctx.fillRect(segment.x, segment.y, 40, 40);
    }

    ctx.fillStyle = 'red';
    ctx.fillRect(food.x, food.y, 40, 40);
}

let food = {
    x: 0,
    y: 0
};

function spawnFood() {
    food.x = Math.floor(Math.random() * (canvas.width / 40)) * 40;
    food.y = Math.floor(Math.random() * (canvas.height / 40)) * 40;
}

let frameCounter = 0;

function update(){
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    frameCounter++;

    if ((frameCounter >= 60) && (direction.x !== 0 || direction.y !== 0)){
        let newhead = {
            x: snake[0].x + direction.x,
            y: snake[0].y + direction.y,
        };
        snake.unshift(newhead);

        if (newhead.x === food.x && newhead.y === food.y) {
            spawnFood(); 
        } else {
            snake.pop();
        }
        frameCounter = 0;
    }
    
    drawBoard();

    requestAnimationFrame(update);
}

spawnFood();
update();