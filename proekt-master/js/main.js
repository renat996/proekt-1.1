// RANDOM COLOR GENERATOR

const buttonsColor = document.querySelectorAll('.btn-color')
const javaScript = document.querySelector('#js-color')

const generateRandomColor = () => {
    const hexCodes = '0123456789ABCDEF'
    let color = ''
    for (let i = 0; i < 6; i++) {
        color += hexCodes[Math.floor(Math.random() * hexCodes.length)]
    }
    return '#' + color
}

const setRandomColors = () => {
    buttonsColor.forEach((buttonColor) => {
        buttonColor.innerHTML = generateRandomColor()
        buttonColor.onclick = (event) => {
            javaScript.style.color = event.target.innerHTML
        }
    })
}

window.onload = () => setRandomColors()
window.onkeydown = (event) => {
    if (event.code.toLowerCase() === 'space') {
        event.preventDefault()
        setRandomColors()
    }
}

// SLIDER BLOCK

const slides = document.querySelectorAll('.slide')
const next = document.querySelector('#next')
const prev = document.querySelector('#prev')
let index = 0

const hideSlide = () => {
    slides.forEach((slide) => {
        slide.style.opacity = 0
        slide.classList.remove('active_slide')
    })
}
const showSlide = (i = 0) => {
    slides[i].style.opacity = 1
    slides[i].classList.add('active_slide')
}

hideSlide()
showSlide(index)


const autoSlider = () => {
    setInterval(() => {
        index = (index + 1) % slides.length
        hideSlide()
        showSlide(index)
    }, 5000)
}

next.onclick = () => {
    index < slides.length - 1 ? index++ : index = 0
    hideSlide()
    showSlide(index)
}

prev.onclick = () => {
    index > 0 ? index-- : index = slides.length - 1
    hideSlide()
    showSlide(index)
}

autoSlider()
const TOTAL_CARDS = 200
let currentId = 1

const cardEl = document.querySelector('.card')
const btnPrev = document.querySelector('#btn-prev')
const btnNext = document.querySelector('#btn-next')

const renderCard = (user) => {
    cardEl.innerHTML = `
        <h4>${user.name}</h4>
        <p><b>Username:</b> @${user.username}</p>
        <p><b>Email:</b> ${user.email}</p>
        <p><b>Phone:</b> ${user.phone}</p>
        <p><b>Website:</b> ${user.website}</p>
        <p><b>Company:</b> ${user.company.name}</p>
        <p><b>City:</b> ${user.address.city}</p>
    `
}

const fetchUser = (id) => {
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
        .then(res => res.json())
        .then(user => renderCard(user))
        .catch(err => console.error('Ошибка:', err))
}

const navigate = (direction) => {
    if (direction === 'next') {
        currentId = currentId === TOTAL_CARDS ? 1 : currentId + 1
    } else {
        currentId = currentId === 1 ? TOTAL_CARDS : currentId - 1
    }
    fetchUser(currentId)
}

btnNext.onclick = () => navigate('next')
btnPrev.onclick = () => navigate('prev')

fetchUser(currentId)

fetch('https://jsonplaceholder.typicode.com/posts')
    .then(res => res.json())
    .then(posts => console.log('Posts:', posts))
    .catch(err => console.error('Ошибка загрузки постов:', err))