const choiceHint = document.getElementById("choice-hint");
const numberInput = document.getElementById("number");
const playButton = document.getElementById("play");
const resetButton = document.getElementById("reset");
const computerOut = document.getElementById("computer");
const totalOut = document.getElementById("total");
const winnerOut = document.getElementById("winner");

const chips = Array.from(document.querySelectorAll(".chip"));
let selectedChoice = null;

const setChoice = (choice) => {
  selectedChoice = choice;
  chips.forEach((chip) => {
    chip.classList.toggle("active", chip.dataset.choice === choice);
  });
  choiceHint.textContent = `You chose ${choice}.`;
};

chips.forEach((chip) => {
  chip.addEventListener("click", () => setChoice(chip.dataset.choice));
});

playButton.addEventListener("click", () => {
  if (!selectedChoice) {
    choiceHint.textContent = "Pick even or odd to play.";
    return;
  }

  const userNumber = Number.parseInt(numberInput.value, 10);
  if (Number.isNaN(userNumber) || userNumber < 0 || userNumber > 10) {
    choiceHint.textContent = "Enter a number between 0 and 10.";
    return;
  }

  fetch("/play", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ choice: selectedChoice, number: userNumber }),
  })
    .then((response) => response.json())
    .then((data) => {
      if (data.error) {
        choiceHint.textContent = data.error;
        return;
      }

      computerOut.textContent = data.computer;
      totalOut.textContent = data.total;
      winnerOut.textContent = data.winner;
    })
    .catch(() => {
      choiceHint.textContent = "Something went wrong. Try again.";
    });
});

resetButton.addEventListener("click", () => {
  selectedChoice = null;
  chips.forEach((chip) => chip.classList.remove("active"));
  numberInput.value = 0;
  choiceHint.textContent = "Choose one to start.";
  computerOut.textContent = "-";
  totalOut.textContent = "-";
  winnerOut.textContent = "-";
});
