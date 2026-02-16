let userScore = 0;
let comScore = 0;

 const choices = document.querySelectorAll(".choice");
 const msg = document.querySelector("#msg")
 const userScorePara = document.querySelector("#user-score");
  const comScorePara = document.querySelector("#Com-score");

  

 const genCompChoice = () =>{
 const option = ["rock" , "scissor", "paper"]
 const randomIdx = Math.floor(Math.random() * 3);
 return option[randomIdx]
 }

 const drawGame = () => {
 msg.innerText = "Game was Draw play again";
 msg.style.backgroundColor = "#081b31"
 }

 const showWinner = (userWin , userChoice , comChoice) =>{
if(userWin){
    userScore++;
    userScorePara.innerText = userScore
    msg.innerText = `You Win Your ${userChoice} beats ${comChoice}`
    msg.style.backgroundColor = "green"
}else{
     comScore++;
    comScorePara.innerText = comScore
    msg.innerText = `You lost  ${comChoice} beats your ${userChoice}`;
     msg.style.backgroundColor = "red"
}
 };

 const playGame = (userChoice) =>{
// computer choice
const comChoice = genCompChoice();

if(userChoice === comChoice){
drawGame();
}else{
    let userWin = true;
    if(userChoice === "rock"){
        // scissor , paper 
     userWin =   comChoice === "paper"? false: true;
    }else if(userChoice === "paper"){
        //scissor , rock
      userWin=  comChoice === "scissor"?false : true;
    }else{
        // paper , rock
userWin = comChoice === "rock"? false:true;
    }
showWinner(userWin , userChoice  , comChoice);
}
 };


 choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id")
playGame(userChoice)
    })
 })