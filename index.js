let homeEl = document.getElementById("home-el")
let awayEl = document.getElementById("away-el")

let homeScore = 0
let awayScore = 0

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

function add1away() {
    awayScore += 1
    awayEl.textContent = awayScore
    awayEl.setAttribute("aria-label", "Away score: " + awayScore)
}

function add2away() {
    awayScore += 2
    awayEl.textContent = awayScore
    awayEl.setAttribute("aria-label", "Away score: " + awayScore)
}

function add3away() {
    awayScore += 3
    awayEl.textContent = awayScore
    awayEl.setAttribute("aria-label", "Away score: " + awayScore)
}

function resetScores() {
    awayScore = 0
    homeScore = 0
    homeEl.textContent = 0
    awayEl.textContent = 0
    homeEl.setAttribute("aria-label", "Home score: 0")
    awayEl.setAttribute("aria-label", "Away score: 0")
}