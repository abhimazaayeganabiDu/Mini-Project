const quote = [
    "The onlu limit to our realization of tomorrow is our doubts of today ",
    "Do not wait to strike till the iron is hot; but make it hot by strike",
    "Whether you think you can or think you can't, you're right. -Henry",
    "The future belongs to those who believe in the beutly of their dream",
    "It always seems impossible untill it's done. - Nelson Mandela",
    "Success in not the key to happines. Happiness is the key to success",
    "Life is 10% what happens to us and 90% how we react to it. - Charles",
    "The purpose of our lives is to be happy. - Dalai Lama"
]

const generateButton = document.getElementById("generateButton")
const quoteText = document.getElementById("quote-text")


generateButton.addEventListener("click", () => {
    quoteText.innerText = ""
    const i = Math.floor(Math.random() * quote.length)
    console.log(i);
    
    const text = quote[i]
    quoteText.innerText = text
})