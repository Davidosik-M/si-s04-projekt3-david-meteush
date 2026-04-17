const timerResult = document.querySelector("#timer > span")
const clicksResult = document.querySelector("#clicks > span")
const scoreResult = document.querySelector("#score > span")
const clickSection = document.querySelector("section")
const startBtn = document.querySelector("#start")

const CIRCLE_COLORS = ["red", "green", "blue", "pink", "yellow", "orange"]
let clicks = 0
let gameActive = false
let startDate
let gameInterval

const toggleGame = (state) => {
    gameActive = state
    startBtn.disabled = state

    if (state) {
        clicks = 0
        clicksResult.textContent = 0
    }

    if (!state) clearInterval(gameInterval)
}

clickSection.addEventListener("click", (event) => {
    if (!gameActive) return
    const X = event.offsetX
    const Y = event.offsetY

    const RANDOM_RADIUS = Math.floor(Math.random() * (10 - 2) + 2)
    const HALF_SIZE = (RANDOM_RADIUS * 16) / 2
    
    const clickCircle = document.createElement("div")
    clickCircle.classList.add("target") 

    clickCircle.style.left = (X - HALF_SIZE) + "px"
    clickCircle.style.top = (Y - HALF_SIZE) + "px"

    clickCircle.style.width = RANDOM_RADIUS + "rem"
    clickCircle.style.height = RANDOM_RADIUS + "rem"

    clickCircle.style.backgroundColor = CIRCLE_COLORS[Math.floor(Math.random() * CIRCLE_COLORS.length)]
    
    clicksResult.textContent = ++clicks

    setTimeout(() => { clickCircle.classList.add("close") }, 350)
    clickSection.append(clickCircle)
    
    setTimeout(() => { clickCircle.remove() }, 400)
})

startBtn.addEventListener("click", () => {
    toggleGame(true)
    startDate = Date.now()

    gameInterval = setInterval(() => {
        timerResult.textContent = ((Date.now() - startDate) / 1000).toFixed(2) + "s"
    }, 10)

    setTimeout(() => {
        scoreResult.textContent = (clicks / ((Date.now() - startDate) / 1000)).toFixed(1) + " CPS"
        toggleGame(false)
    }, 5000)
})

document.addEventListener("keydown", (e) => {
    if (e.code === "Space") e.preventDefault()
})

document.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        alert("Tutaj trzeba klikać, a nie skrolować!")
        window.scrollTo(0, 0)
    }
})
      
