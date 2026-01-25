let menuBtn = document.querySelector('#btn')
let boxBtn = document.querySelector("#box")

menuBtn.addEventListener("click", () => {
  boxBtn.classList.toggle("-translate-x-full")
})


// Telegram form submisson
let TOKEN = '8464588853:AAFysjz6YKl1xa8iT61a8n0rdUBhEGAyuo4'
let CHAT_ID = '2060481412'

let form = document.querySelector('#contactForm')

form.addEventListener('submit', (e) => {
  e.preventDefault()

  let formData = new FormData(form)

  let text = `
    📩 *Yangi Contact Xabar*

    👤 *Ism:* ${formData.get('name')}
    📧 *Email:* ${formData.get('email')}
    📞 *Telefon:* ${formData.get('phone')}
    🛠 *Xizmat:* ${formData.get('service')}

    📄 *Loyiha tafsilotlari:*
    ${formData.get('message')}
  `

  sendToTelegram(text)
})

let sendToTelegram = (text) => {
  fetch(`https://api.telegram.org/bot${TOKEN}/sendMessage`, {
    method: 'POST',
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      chat_id: CHAT_ID,
      text,
      parse_mode: "Markdown",
    }),
  })
  .then((res) => res.json())
  .then(() => {
    alert('Xabaringiz yuborildi! ✅')
    form.reset()
  })
  .catch((err) => {
    alert("Xabar yuborilmadi! ❌")
    console.error(err);
  })
}
