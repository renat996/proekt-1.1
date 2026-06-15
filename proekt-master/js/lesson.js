// TAB SLIDER
const tabSlides = document.querySelectorAll('.tab_content_block')
let currentSlideIndex = 0
let sliderInterval

const showTabSlide = (index) => {
    tabSlides.forEach((slide, i) => {
        slide.style.display = i === index ? 'block' : 'none'
    })
}

const nextTabSlide = () => {
    currentSlideIndex = (currentSlideIndex + 1) % tabSlides.length
    showTabSlide(currentSlideIndex)
}

const startAutoSlider = () => {
    sliderInterval = setInterval(nextTabSlide, 3000)
}

startAutoSlider()

const somInput = document.querySelector('#som')
const usdInput = document.querySelector('#usd')
const eurInput = document.querySelector('#eur')

const calculate = (element, usdRate, eurRate) => {
    const value = parseFloat(element.value.trim())

    if (!element.value.trim() || isNaN(value)) {
        if (somInput) somInput.value = ''
        if (usdInput) usdInput.value = ''
        if (eurInput) eurInput.value = ''
        return
    }

    if (element.id === 'som') {
        if (usdInput) usdInput.value = (value / usdRate).toFixed(2)
        if (eurInput) eurInput.value = (value / eurRate).toFixed(2)
    } else if (element.id === 'usd') {
        const somValue = value * usdRate
        if (somInput) somInput.value = somValue.toFixed(2)
        if (eurInput) eurInput.value = (somValue / eurRate).toFixed(2)
    } else if (element.id === 'eur') {
        const somValue = value * eurRate
        if (somInput) somInput.value = somValue.toFixed(2)
        if (usdInput) usdInput.value = (somValue / usdRate).toFixed(2)
    }
}

const initConverter = async () => {
    if (!somInput || !usdInput || !eurInput) return
    try {
        const response = await fetch('../data/converter.json')
        if (!response.ok) throw new Error('Ошибка сервера')
        const data = await response.json()
        somInput.oninput = () => calculate(somInput, data.usd, data.eur)
        usdInput.oninput = () => calculate(usdInput, data.usd, data.eur)
        eurInput.oninput = () => calculate(eurInput, data.usd, data.eur)
    } catch (error) {
        console.error('Converter error:', error)
    }
}

initConverter()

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

const TOTAL_CARDS = 200
let currentId = 1

const cardEl = document.querySelector('.card')
const btnPrev = document.querySelector('#btn-prev')
const btnNext = document.querySelector('#btn-next')



const renderCard = (todo) => {
    cardEl.innerHTML = `
        <h4>ID: ${todo.id}</h4>
        <p><b>Title:</b> ${todo.title}</p>
        <p><b>Completed:</b> ${todo.completed ? '✅' : '❌'}</p>
        <p><b>User ID:</b> ${todo.userId}</p>
    `
}

const fetchUser = (id) => {
    fetch(`https://jsonplaceholder.typicode.com/todos/${id}`)
        .then(res => res.json())
        .then(todo => renderCard(todo))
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