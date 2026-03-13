const grid = document.getElementById("grid")
const nextBtn = document.getElementById("nextBtn")

const emojis = ["🫶🏻","🫶🏻","💩","💩","🤍","🤍","🔥","🔥"]

let firstCard = null
let secondCard = null
let lock = false
let matches = 0

// خلط الصور
emojis.sort(() => 0.5 - Math.random())

// إنشاء البطاقات
emojis.forEach(emoji => {

let card = document.createElement("div")
card.classList.add("card")
card.dataset.emoji = emoji
card.innerHTML = "?"

card.onclick = () => flipCard(card)

grid.appendChild(card)

})

function flipCard(card){

if(lock) return
if(card.classList.contains("open")) return

card.classList.add("open")
card.innerHTML = card.dataset.emoji

if(!firstCard){

firstCard = card
return

}

secondCard = card
lock = true

if(firstCard.dataset.emoji === secondCard.dataset.emoji){

matches++

resetTurn()

if(matches === 4){

nextBtn.style.display = "inline-block"

}

}else{

setTimeout(() => {

firstCard.classList.remove("open")
secondCard.classList.remove("open")
firstCard.innerHTML = "?"
secondCard.innerHTML = "?"

resetTurn()

},800)

}

}

function resetTurn(){

[firstCard,secondCard,lock] = [null,null,false]

}

function nextPage(){

window.location.href = "page6.html"

}