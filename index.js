let homeEl = document.getElementById("home-el")
let guestEl = document.getElementById("guest-el")

let homeScore = 0
let guestScore = 0

function add1home() {
    homeScore += 1
    homeEl.textContent = homeScore
    homeEl.setAttribute("aria-label", "Home score: " + homeScore)
}

function add2home() {
    homeScore += 2
    homeEl.textContent = homeScore
    homeEl.setAttribute("aria-label", "Home score: " + homeScore)
}

function add3home() {
    homeScore += 3
    homeEl.textContent = homeScore
    homeEl.setAttribute("aria-label", "Home score: " + homeScore)
}

function add1guest() {
    guestScore += 1
    guestEl.textContent = guestScore
    guestEl.setAttribute("aria-label", "Guest score: " + guestScore)
}

function add2guest() {
    guestScore += 2
    guestEl.textContent = guestScore
    guestEl.setAttribute("aria-label", "Guest score: " + guestScore)
}

function add3guest() {
    guestScore += 3
    guestEl.textContent = guestScore
    guestEl.setAttribute("aria-label", "Guest score: " + guestScore)
}

function resetScores() {
    guestScore = 0
    homeScore = 0
    homeEl.textContent = 0
    guestEl.textContent = 0
    homeEl.setAttribute("aria-label", "Home score: 0")
    guestEl.setAttribute("aria-label", "Guest score: 0")
}