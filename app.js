let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll('.choice');

const msg = document.querySelector("#msg")
const userScorePara = document.getElementById("user-score");
const compScorePara = document.getElementById("comp-score");

const genCompChoice = () => {
    const options = ["paper", "rock", "scissors"];
    const compID = Math.floor(Math.random() * 3);
    return options[compID];
}

const drawGame = () => {
    console.log("Game is draw")
    msg.innerText = "Game is draw. Play again"
    msg.style.backgroundColor = "darkblue";

}

const showWinner = (userWin, userChoice, computerChocie) => {
    if (userWin) {
        userScore++;
        userScorePara.innerText = userScore
        console.log("You win");
        msg.innerText = `You win! Your ${userChoice} beats ${computerChocie} ` ;
        msg.style.backgroundColor = "green";
    } else {
        compScore++
        compScorePara.innerText = compScore;
        console.log("You lose")
        msg.innerText = `You lose! computer ${computerChocie} beats your ${userChoice}`;
        msg.style.backgroundColor = "red";

    }
}
const playGame = (userChoice) => {
    // User choice
    console.log("User choice =", userChoice)

    // Computer choice
    const computerChocie = genCompChoice();
    console.log("Computer choice =", computerChocie)

    if (userChoice === computerChocie) {
        drawGame()
    } else {
        let userWin = true;
        if (userChoice === "rock") {
            userWin = computerChocie === "paper" ? false : true;
        } else if (userChoice === "paper") {
            userWin = computerChocie === "scissors" ? false : true;
        } else {
            userWin = computerChocie === "rock" ? false : true;
        }
        showWinner(userWin, userChoice, computerChocie);
    }

}
choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute('id')
        playGame(userChoice)
    })
})