
function getComputerChoice(){
    const computerChoice = Math.floor(Math.random() * 3);

    switch(computerChoice){
        case 0:
            return 'Rock';
            break;
        case 1:
            return 'Paper';
            break;
        case 3:
            return 'Scissors';
            break;
        default:
            return 'Scissors';
            break;
    }
}

function getHumanChoice(){
    const humanChoice = prompt('Choose between : "Rock", "Paper", "Scissors"');
    return humanChoice
}



function playGame(){
let humanScore = 0;
let computerScore = 0;


function playround(human, computer){
    const humanChoice = human.toLowerCase();
    const computerChoice = computer.toLowerCase();

   if(humanChoice == computerChoice){
    return `Equal,because you both choose ${humanChoice}`
   }

   if(humanChoice == "Rock".toLocaleLowerCase() && computerChoice == "Paper".toLocaleLowerCase()){
        computerScore++;
        return `You lose, Paper beat Rock!`    

    }
   if(humanChoice == "Rock".toLocaleLowerCase() && computerChoice == "Scissors".toLocaleLowerCase()){
        humanScore++;
        return `You Win, Rock beat Scissors!`    

    }

    ///
      if(humanChoice == "Paper".toLocaleLowerCase() && computerChoice == "Rock".toLocaleLowerCase()){
        humanScore++;
        return `You win,Paper beat Rock!`    

     }
     if(humanChoice == "Paper".toLocaleLowerCase() && computerChoice == "Scissors".toLocaleLowerCase()){
                computerScore++;
                return `You Lose, Scissors beat Paper!`    

         }
    ///
      if(humanChoice == "Scissors".toLocaleLowerCase() && computerChoice == "Rock".toLocaleLowerCase()){
        computerScore++;
        return `You lose, Rock beat Scissors !`    

        }
        if(humanChoice == "Scissors".toLocaleLowerCase() && computerChoice == "Paper".toLocaleLowerCase()){
                humanScore++;
                return `You Win, Scissors beat Paper!`    

         }
}


for(let i=0; i<5; i++){
    const human = getHumanChoice();
    const computer = getComputerChoice();

    const result = playround(human, computer);
    console.log(result);
}

if(humanScore > computerScore){
    console.log(`Human win by ${humanScore} to ${computerScore}`)
}else if(computerScore > humanScore){
    console.log(`Computer win by ${computerScore} to ${humanScore}`)
}else if(humanScore == computerScore){
    console.log(`There is no winner, you both have ${humanScore}`)
}
}

playGame()