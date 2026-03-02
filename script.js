let start_btn = document.querySelector(".start-btn");
let setting_btn = document.querySelector(".setting-btn");
let restart_btn = document.querySelector(".restart-btn");
let back_btn = document.querySelector(".backBtn");
let back_btn2 = document.querySelector(".backBtnSec");
let btnrest = document.querySelector(".resetBtn"); 
/*select all screen  */
let screen_first = document.querySelector(".first-screen");
let screen_second = document.querySelector(".second-screen");
let screen_threed = document.querySelector(".threed-screen");
let screen_setting = document.querySelector(".setting-screen");

/*element of setting screen */
let background_Color = document.getElementById("bg-game") ;
let playerInput1 = document.getElementById("player-inp1");
let playerInput2 = document.getElementById("player-inp2");
let newPlayer1;
let newPlayer2;
background_Color.addEventListener("input", (e) => {
    screen_second.style.background = e.target.value;
});



/*select all btn in cotainer of buttons */
let GameBtn = document.querySelectorAll(".btn");

/*everything about Player  */
let showPlayer = document.querySelector(".player");
let Player = ['X','O'];
let playerCurrent = 'X';
let spaceEmpty = 9;

let arrayGame =[["","",""],["","",""],["","",""]];
showPlayer.innerText = playerCurrent;

/*event of screens i mean switch between screens */
start_btn.addEventListener("click",startGame);
restart_btn.addEventListener("click",restartGame);
setting_btn.addEventListener("click",settingScreen);
back_btn.addEventListener("click",backToFirstScreen);
back_btn2.addEventListener("click",secToFirstScreen);
btnrest.addEventListener("click",resetSetting);


/*change icon player */
playerInput1.addEventListener("input", (e) => {
    const file = e.target.files[0];
    console.log(file);
    let checkIcon = document.getElementById("check1");
    checkIcon.style.display = e.target.value !== "" ? "block" : "none";

    newPlayer1 = `<img src="${URL.createObjectURL(file)}" style="width:25px;">`;
});

playerInput2.addEventListener("input", (e) => {
    const file = e.target.files[0];
    
    let checkIcon = document.getElementById("check2");
    checkIcon.style.display = e.target.value !== "" ? "block" : "none";

    newPlayer2 = `<img src="${URL.createObjectURL(file)}" style="width:25px;">`;
});
background_Color.addEventListener("input",()=>{
    console.log(background_Color.value);
    screen_second.style.backgroundColor = background_Color.value;
})




/*display result */
let result = document.querySelector(".NULL");
let result2 = document.querySelector(".win");

GameBtn.forEach((btn,i)=>{
    btn.addEventListener("click",()=>{
        
        let col = btn.dataset.col;
        let row = btn.dataset.row;
        
        if(btn.textContent === ""){
            arrayGame[Number(col)][Number(row)] = playerCurrent;
            if(playerCurrent === "X"){
                btn.innerHTML = playerInput1.value ? newPlayer1 : "X";
            } else {
                btn.innerHTML = playerInput2.value ? newPlayer2 : "O";
            }
            switchPlayer();
            LogiqueGame();
           
        }
        
    })
    

})

function startGame(){
    spaceEmpty = 9;
    
    GameBtn.forEach((btn)=>{
            btn.innerText = "";        
    })
    for(let i = 0; i< 3; i++){
        for(let j = 0; j < 3; j++){
            arrayGame[i][j] = "";
        }
    }
    screen_first.classList.remove("active");
    screen_second.classList.add("active");
}

function restartGame(){
    screen_threed.classList.remove("active");
    screen_first.classList.add("active");
}

function switchPlayer(){
    if(playerCurrent ==='X'){
        playerCurrent = 'O';
    }else{
        playerCurrent = 'X';
    }
    if(playerCurrent === "X"){
            showPlayer.innerHTML = playerInput1.value ? newPlayer1 : "X";
    } else {
            showPlayer.innerHTML = playerInput2.value ? newPlayer2 : "O";
    }
}

function LogiqueGame(){
    
    let checkspaceEmpty = 0;
    let winner = "";
    checkspaceEmpty = checkEmptySpace();
    /*check winner  */
    winner = checkWinner(winner);
    if(checkspaceEmpty === 0 && winner === ""){
        screen_second.classList.remove("active");
        screen_threed.classList.add("active");
        result.innerText = "There no winner in this around";
    }
    if(winner !== "" && checkspaceEmpty !== 0){
        screen_second.classList.remove("active");
        screen_threed.classList.add("active");
        if(playerCurrent === "O"){
            result2.innerHTML = playerInput1.value? newPlayer1 : "X";
        } else {
                result2.innerHTML = playerInput2.value? newPlayer2 : "O";
        }
    }
}

function checkEmptySpace(){
    
    spaceEmpty--;
    return spaceEmpty;
}


function checkWinner(){
    let winner ="";
    console.log(arrayGame);
    for(let i = 0 ; i < 3; i++){
       
        if(arrayGame[0][i] !== "" && arrayGame[0][i] === arrayGame[1][i] && arrayGame[0][i] === arrayGame[2][i] ){
            winner = arrayGame[0][i];
            
        }
          if(arrayGame[i][0] !== "" && arrayGame[i][0] === arrayGame[i][1] && arrayGame[i][0] === arrayGame[i][2] ){
            winner = arrayGame[i][0];
            
            
        }
    }
    if(arrayGame[0][0] !== "" && arrayGame[0][0] === arrayGame[1][1] && arrayGame[0][0] === arrayGame[2][2])
    {
        winner = arrayGame[0][0];
       
    }
     if(arrayGame[2][0] !== "" && arrayGame[2][0] === arrayGame[1][1] && arrayGame[2][0] === arrayGame[0][2])
    {
        winner = arrayGame[2][0];
        
       
    }
        return winner;
}

function settingScreen(){
    screen_first.classList.remove("active");
    screen_setting.classList.add("active");
    
}

function backToFirstScreen(){
    screen_first.classList.add("active");
    screen_setting.classList.remove("active");
}
function secToFirstScreen(){
    screen_second.classList.remove("active");
    screen_first.classList.add("active");
    
}
function resetSetting(){
    screen_second.style.background = "";
    playerInput1.value = "";
    playerInput2.value = "";
    let checkIcon1 = document.getElementById("check1");
    let checkIcon2 = document.getElementById("check2");
    checkIcon1.style.display ="none";
    checkIcon2.style.display ="none";
}


