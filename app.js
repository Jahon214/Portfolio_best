let menuBtn = document.querySelector('#btn')
let boxBtn = document.querySelector("#box")

menuBtn.addEventListener("click", () => {
  boxBtn.classList.toggle("-translate-x-full")
})