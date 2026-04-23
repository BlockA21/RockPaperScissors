type RPS = "rock" | "paper" | "scissors"
const urls: Record<RPS, string> = {
  rock:"https://zachtsch.github.io/rpsimages/rock.png",
  paper:"https://zachtsch.github.io/rpsimages/paper.png",
  scissors: "https://zachtsch.github.io/rpsimages/scissors.png"}
const result = document.querySelector("#result") as HTMLHeadingElement;
const computerText = document.querySelector("#computerChoice") as HTMLParagraphElement;

const choices: RPS[] = ["rock","paper","scissors"]
choices.forEach(choice => {
  const img = document.querySelector(`#${choice}`)!
  img.addEventListener("click", () => play(choice))
})


function play(player: RPS) {
  const computer = randomChoice()
  computerText.textContent = `Computer picked: ${computer}`
  if (player === computer) {
    result.textContent = "It's a tie! Boooo"
  } else if (
    (player ==="rock" && computer === "scissors") ||
    (player ==="paper" && computer === "rock") ||
    (player === "scissors" && computer === "paper")) 
    {result.textContent = "You win!!!!!!!!!!"} 
    else {result.textContent = "You lose! L"}}

function randomChoice(): RPS {
  const index = Math.floor(Math.random() * 3)
  return choices[index]}
