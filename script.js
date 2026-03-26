function  getComputerChoice(){
    let option = Math.floor(Math.random() * 3) + 1;
    // console.log(option);
    let computerChoice;
    switch(option){
        case 1 :
            computerChoice = "PAPER";
            break;
        case 2 :
            computerChoice = "ROCK";
            break;
        case 3 :
            computerChoice = "SCISSOR";
            break;
    };
    // console.log(computerChoice)
    return computerChoice;
}
function getHumanChoice(){

    let humanchoice = String(prompt("Enter Your Choice")).toUpperCase()
    // console.log(typeof (humanchoice))
    while(humanchoice !== "ROCK" && humanchoice !== "PAPER" && humanchoice !== "SCISSOR"){
        alert("Please Enter a Valid Choice")
        console.log("invalid choice")
        humanchoice = String(prompt("Enter Your Choice")).toUpperCase()
    };
    // console.log(humanchoice)
    return humanchoice
}
let humanScore = 0;
let computerScore = 0;

function playRound(){
    let humanchoice = getHumanChoice();
    let computerChoice = getComputerChoice();
    // computer win
    if(humanchoice === computerChoice){
        console.log("Draw , Your Choice is :" , humanchoice , "Computer Choice is :" , computerChoice);
    }
    else if((humanchoice == "ROCK" && computerChoice == "PAPER") || (humanchoice == "SCISSOR" && computerChoice == "ROCK") || (humanchoice == "PAPER" && computerChoice == "SCISSOR")){
        console.log(`You Lose As ${computerChoice} Beats ${humanchoice}`);
        computerScore++;
    }
    // human win
    else{
        console.log(`You win As ${humanchoice} Beats ${computerChoice}`);
        humanScore++;
    }
    
}

function playGame(){
    playRound()
}

for(let i = 1 ; i<=5 ; i++){
    playGame();
    
}

console.log("Your Score is :" , humanScore);
console.log("Computer Score is :" , computerScore)