const timeInput = document.getElementById('timeInput')
const startButton = document.getElementById('startBtn')
const pauseResumeButton = document.getElementById('pauseResumeBtn')
const countDownDisplay = document.getElementById('countDownDisplay')
let times;
let value;

function startTimer() {
    value = parseInt(timeInput.value)
    if (isNaN(value) || value < 0) {
        countDownDisplay.innerText = "Please Enter a valid number"
        return;
    }


    if (startButton.innerHTML == "Reset Count") {
        startButton.innerText = "Start Count"
        timeInput.value = ""
        countDownDisplay.innerText = ""

        clearInterval(times)

    } else if (startButton.innerText == "Start Count") {
        startButton.innerText = "Reset Count"

        times = setInterval(() => {
            countDownDisplay.innerText = `Time remaining is : ${value}`
            value--;


            if (value < 0) {
                clearInterval(times);
                countDownDisplay.innerText = `Time up `
            }
        }, 1000)
    }

}


function pauseResumeTimer() {
    if (startButton.innerHTML != "Start Count") {
        if (pauseResumeButton.innerText == "Pause Count") {
            pauseResumeButton.innerText = "Resume Count"
            clearInterval(times)

        } else if (pauseResumeButton.innerText == "Resume Count") {
            pauseResumeButton.innerText = "Pause Count"

            times = setInterval(() => {
                countDownDisplay.innerText = `Time remaining is : ${value}`
                value--;


                if (value < 0) {
                    clearInterval(times);
                    countDownDisplay.innerText = `Time up `
                }
            }, 1000)
        }
    }
}

pauseResumeButton.addEventListener("click", pauseResumeTimer)
startButton.addEventListener("click", startTimer)