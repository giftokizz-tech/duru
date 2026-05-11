let firstCard = getRandomCard()
let secondCard = getRandomCard()
let cards = [ firstCard, secondCard]
let sum = firstCard + secondCard
let win = false
let inGame = true
let message = ""

let messageEL = document.getElementById("message-el")
let sumEl = document.querySelector(".sum-el")
let cardsEl = document.getElementById("cards-el")


function getRandomCard(){
    let randomCard = Math.floor( Math.random() * 13 + 1)
    if (randomCard > 10){
        return 10
    }else if (randomCard === 1) {
        return 11
    } else {
        return randomCard
    }
}

function startGame(){
    renderGame()
}

function renderGame() {

    cardsEl.textContent = "cards: " 
    for (let i = 0; i < cards.length; i ++) {
    cardsEl.textContent += cards[i] + " "
    }
    sumEl.textContent = "sum: " + sum
    if (sum <= 20) {
        message = "do you want a new card?" 
    } else if (sum === 21) {
        win = true
        message = "you`v got blackjack"
    } else {
        message = "you`r out of the game!"
        inGame = false
    }
    messageEL.textContent  = message

}

function newCard() {
    let newCard = getRandomCard()
    sum += newCard
    cards.push(newCard)
    renderGame()  
}
console.log();

