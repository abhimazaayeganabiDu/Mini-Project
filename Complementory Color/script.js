const colorInput = document.getElementById("colorInput")
const colorCode = document.getElementById("colorCode")
const copyColorButton = document.getElementById("copyColorButton")
const complementoryContainer = document.getElementById("complementoryContainer")
const saveColorButton = document.getElementById("saveColorButton")
const favoriteContainer = document.getElementById("favoriteContainer")
const compColorCode = document.getElementById('compColorCode')

colorInput.addEventListener("input", () => {
    complementoryContainer.innerHTML = ""
    const colorValue = colorInput.value
    colorCode.innerText = colorValue
    colorCode.style.color = colorValue

    const base = parseInt(colorValue.slice(1), 16)
    const complementoryColor = (base ^ '0xFFFFFF').toString(16).padStart(6, '0');
    const compColor = `#${complementoryColor}`

    createBox(compColor, complementoryContainer)

    compColorCode.value = color
    compColorCode.style.color = color

})

function createBox(color, containerInfo) {
    const createBox = document.createElement('div');
    createBox.classList.add("box")
    createBox.style.backgroundColor = color

    containerInfo.appendChild(createBox)
}

saveColorButton.addEventListener("click", () => {
    const color = document.getElementsByClassName("box").
    console.log("color", color);
    
    const newColorBox = createBox(color, favoriteContainer)
})

