function Game(playerChoice){

    let choice = [
        "Rock",
        "Paper",
        "Scissors"
    ];

    let random =
        Math.floor(Math.random() * 3);

    let compChoice =
        choice[random];

    document.getElementById(
        "playerChoice"
    ).textContent =
        "Your Choice: " + playerChoice;

    document.getElementById(
        "compChoice"
    ).textContent =
        "Computer Choice: " + compChoice;

    let result = "";

    if(playerChoice === compChoice){
        result = "It's a Draw!";
    }

    else if(
        (playerChoice === "Rock" &&
         compChoice === "Scissors") ||

        (playerChoice === "Paper" &&
         compChoice === "Rock") ||

        (playerChoice === "Scissors" &&
         compChoice === "Paper")
    ){
        result = "You Won!";
    }

    else{
        result = "Computer Won! Better Luck next time";
    }

    document.getElementById(
        "winner"
    ).textContent = result;
}