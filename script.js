const board = document.querySelector('.board');
const startbutton = document.querySelector('.start-btn');
const modal = document.querySelector('.modal');
const startmodal = document.querySelector('.start-game');
const restartmodal = document.querySelector('.game-over');
const restartbutton = document.querySelector('.restart-btn');

const highScoreElement = document.querySelector('#high-score');
const scoreElement = document.querySelector('#score');
const timeElement = document.querySelector('#time');
const toggle = document.getElementById('toggleMode');

if (toggle) {
    toggle.addEventListener('change', () => {
        if(toggle.checked){
            document.body.classList.add('dark-mode');
        }
        else{
            document.body.classList.remove('dark-mode');
        }
    });
}


const blockHeight = 50;
const blockWidth = 50;

let highscore = parseInt(localStorage.getItem('highscore') || '0', 10);
let score = 0;
let time = `00-00`;

highScoreElement.innerText = highscore;

const cols = Math.floor(board.clientWidth / blockWidth);
const rows = Math.floor(board.clientHeight / blockHeight);
let direction = 'right';
let IntervalId = null;
let timerIntervalId = null;
let food = {x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols)};

 
const blocks = [];//to store the blocks in a 2D array format, where the key is the row and column index (e.g., "0-0" for the block at row 0 and column 0)

let snake = [
    {x: 1, y: 4},
    /*{x: 1, y: 5},
    {x: 1, y: 6}*/
];


for(let row = 0; row < rows; row++){
    for(let col = 0; col < cols; col++){
        const block = document.createElement('div');
        block.classList.add('block');
        /*block.innerText = `${row}-${col}`;*/
        board.appendChild(block);
        blocks[`${row}-${col}`] = block;
    }
}

function render(){
    let head = null;
    
    blocks[`${food.x}-${food.y}`].classList.add('food');
      
    if(direction === 'left'){
        head = {x: snake[0].x, y: snake[0].y - 1};
    }
    else if(direction === 'right'){
        head = {x: snake[0].x, y: snake[0].y + 1};
    }
    else if(direction === 'up'){
        head = {x: snake[0].x - 1, y: snake[0].y};
    }
    else if(direction === 'down'){
        head = {x: snake[0].x + 1, y: snake[0].y};
    }
    
    if(head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols || snake.some(segment => segment.x === head.x && segment.y === head.y)){
        clearInterval(IntervalId);
        clearInterval(timerIntervalId);
        modal.style.display = 'flex';
        startmodal.style.display = 'none';
        restartmodal.style.display = 'flex';
        return;
    }
    
    //food cosume logic.
    if(head.x === food.x && head.y === food.y){
        blocks[`${food.x}-${food.y}`].classList.remove('food');
        food = {
            x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols)
        };
        blocks[`${food.x}-${food.y}`].classList.add('food');
        snake.unshift(head);

        score += 10;
        scoreElement.innerText = score;

        if(score > highscore){
            highscore = score;
            localStorage.setItem('highscore', highscore.toString());
        }
    }

    snake.forEach(segment => {
        blocks[`${segment.x}-${segment.y}`].classList.remove('fill');
    })
    
    snake.unshift(head);
    snake.pop();

    snake.forEach(segment => {
        blocks[`${segment.x}-${segment.y}`].classList.add('fill');
    })
}

startbutton.addEventListener('click', () => {
   modal.style.display = 'none';
   IntervalId = setInterval(() => {
    render();
   },300);

   timerIntervalId = setInterval(() => {
       const [minutes, seconds] = time.split('-').map(Number);
       if(seconds === 59){
           time = `${String(minutes + 1).padStart(2, '0')}-00`;
        }
        else{
            time = `${String(minutes).padStart(2, '0')}-${String(seconds + 1).padStart(2, '0')}`;
        }
        
        timeElement.innerText = time;
    },1000);
});

restartbutton.addEventListener('click',restartgame);

function restartgame() {
    modal.style.display = 'none';
    
    blocks[`${food.x}-${food.y}`].classList.remove('food');

    snake.forEach(segment => {
        blocks[`${segment.x}-${segment.y}`].classList.remove('fill');
    });

    score = 0;
    time = `00-00`;
    scoreElement.innerText = score;
    timeElement.innerText = time;
    highScoreElement.innerText = highscore;

    snake = [
        {x: 1, y: 4},
    ];
    direction = 'right';
    food = {x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols)};

    IntervalId = setInterval(() => {
    render();
    },200);

    timerIntervalId = setInterval(() => {
       const [minutes, seconds] = time.split('-').map(Number);
       if(seconds === 59){
           time = `${String(minutes + 1).padStart(2, '0')}-00`;
        }
        else{
            time = `${String(minutes).padStart(2, '0')}-${String(seconds + 1).padStart(2, '0')}`;
        }
        
        timeElement.innerText = time;
    },1000);
}


window.addEventListener('keydown', (e) => {
if(e.key === 'ArrowLeft'){
    direction = 'left';
}
else if(e.key === 'ArrowRight'){
    direction = 'right';
}
else if(e.key === 'ArrowUp'){
    direction = 'up';
}
else if(e.key === 'ArrowDown'){
    direction = 'down';
}        
});