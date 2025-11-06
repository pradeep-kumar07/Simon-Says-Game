let gameSeq = [];
let userSeq = [];
let start = false;
let level = 0;
let h3 = document.querySelector('h3');
let btns = ['red', 'yellow', 'green', 'blue'];
let h2 = document.querySelector('h2');
let highScore = 0;
document.addEventListener('keypress', function() {
    if(start == false){
        console.log('Game is started!');
        start = true;
        levelUp();
    }
})
function gameFlash(btn) {
    btn.classList.add('gameflash');
    setTimeout(function() {
        btn.classList.remove('gameflash')
    }, 350);
}
function userFlash(btn) {
    btn.classList.add('userflash');
    setTimeout(function() {
        btn.classList.remove('userflash')
    }, 250);
}
function levelUp() {
    userSeq = [];
    level++;
    h3.innerText = `Level ${level}`;
    let randIdx = Math.floor(Math.random() * 4);
    let randColor = btns[randIdx];
    let randBtn = document.querySelector(`.${randColor}`);
    gameSeq.push(randColor);
    console.log(`Level ${level} = ${gameSeq}`);
    gameFlash(randBtn);
}
function checkAns(idx) {
    if(userSeq[idx] === gameSeq[idx]){
        if(userSeq.length == gameSeq.length){
            if(highScore<level){
                h2.innerText = `Highest Score: ${level}`;
                highScore = level;
            }
            setTimeout(levelUp, 1000);
        }
    } else {
        // h3.innerHTML = `GAME OVER! Your score is ${level-1} <br> Press any key to start.`;
        h3.innerText = `GAME OVER! Your score is ${level-1}. (Press any key to start again)`;
        document.querySelector('body').style.backgroundColor = 'red';
        setTimeout(function() {
            document.querySelector('body').style.backgroundColor = 'white';
        }, 250);
        reset();
    }
}
function btnPress() {
    if(!start){
        return;
    }
    let btn = this;
    userFlash(btn);
    let userColor = btn.getAttribute('id');
    userSeq.push(userColor);
    // console.log(`User = ${userSeq}`);
    checkAns(userSeq.length-1);
}
let allBtns = document.querySelectorAll('.btn');
for(btn of allBtns){
    btn.addEventListener('click', btnPress);
}
function reset() {
    start = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
}