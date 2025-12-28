let userscore = 0;
let compscore = 0;
let rock = document.querySelector("#rock");
let paper = document.querySelector("#paper");
let scissor = document.querySelector("#scissor");
let userScorePara = document.querySelector("#userscore")
let compScorePara = document.querySelector("#compscore")

const result = () => {
  document.querySelector("userChoice");
  console.log(userChoice)
}
const genCompChoice = ( ) => {
  const options = ["paper","scissor",'rock']
  const randIdx = Math.floor(Math.random()*3);
  return options[randIdx];
}
const showWinner = (userWin) => {
 let msgg = document.querySelector("#msgg");
 let userScore = document.querySelector("#userscore")
 let compScore = document.querySelector("#compscore")
  if(userWin == true){
     let winMsg = msgg.innerText = "you win"
     msgg.style.backgroundColor = "green";
     msgg.style.color = "white";
     userScorePara.innerText = userscore;
     userscore++;
     console.log(winMsg);
     
  } else {
    let looseMsg = msgg.innerText = "you loose"
     msgg.style.backgroundColor = "red";
     msgg.style.color = "white";
         compScorePara.innerText = compscore;
     compscore++;
    console.log(looseMsg);
  }
  
}
const playGame = (userChoice) => {
  console.log("user-choice=", userChoice);
  const compChoice = genCompChoice();
  console.log("comp-choice=",compChoice)
  if(userChoice == compChoice){
    let msgg = document.querySelector("#msgg");
    let drawMsg = msgg.innerText = "the game is draw";
    msgg.style.backgroundColor = "black";
    msgg.style.color = "white"
    console.log(drawMsg);
  } else {
    let userWin = true;
    if(userChoice == "rock"){
    // scissor,paper
    userWin = compChoice === "paper" ? false : true;
    }
    else if (userChoice == "paper"){
      //rock,scissor
      userWin = compChoice === "scissor" ? false : true;
      }
      else {
        userWin = compChoice === "rock" ? false : true ;
        
      }
      showWinner(userWin);
    }
    
  }
const choices = document.querySelectorAll(".choice");
choices.forEach((choice) => {
  choice.addEventListener("click",() => {
    const userChoice = choice.getAttribute("id")
    playGame(userChoice);
})
});
