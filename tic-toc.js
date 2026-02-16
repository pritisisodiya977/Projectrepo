let btns = document.querySelectorAll(".btn");
let resetbtn = document.querySelector("#Reset-btn");
let newGamebtn = document.querySelector("#new-btn");
let msgcontainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turnO = true; //PlayerX , PlanyerO

const winPatterns = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
]


const resetGame = () =>{
    turnO = true;
    enablBtns();
    msgcontainer.classList.add("hide")
};

btns.forEach((btn) => {
    btn.addEventListener("click", () => {
       
        if(turnO ){
        btn.style.color = "green";
            btn.innerText = "O";
            turnO = false;
        }else{
            btn.innerText = "X";
            turnO = true;
        }
        btn.disabled = true;
        checkWinner();
    });
});
const disabledBtn = () => {
    for(let btn of btns){
        btn.disabled = true;
    }
}

const enablBtns = () => {
    for(let btn of btns){
        btn.disabled = false;
        btn.innerText= "";
    }
}
const showWinner = (winner) => {
msg.innerText = `Congratulation , Winner is ${winner}`;
msgcontainer.classList.remove("hide");
disabledBtn();
};

const checkWinner = () => {
    for (let pattern of winPatterns){
     let pos1Val = btns[pattern[0]].innerText;
     let pos2Val = btns[pattern[1]].innerText;
     let pos3Val = btns[pattern[2]].innerText;
     
      if(pos1Val != "" && pos2Val != "" && pos3Val != ""){
        if(pos1Val === pos2Val && pos2Val === pos3Val){
           

            showWinner(pos1Val);
        }
      }

    }
};

newGamebtn.addEventListener("click", resetGame);
resetbtn.addEventListener("click",resetGame)





