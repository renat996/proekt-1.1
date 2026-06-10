const slides = document.querySelectorAll('.tab_content_block'); 
let currentSlideIndex = 0;
let sliderInterval;

const showSlide = (index) => {
    slides.forEach((slide, i) => {
        if (i === index) {
            slide.style.display = 'block';
        } else {
            slide.style.display = 'none';  
        }
    });
};

const nextSlide = () => {
    currentSlideIndex++;
    if (currentSlideIndex >= slides.length) {
        currentSlideIndex = 0; 
    }
    showSlide(currentSlideIndex);
};

const startAutoSlider = () => {
    sliderInterval = setInterval(nextSlide, 3000);  
};

const stopAutoSlider = () => {
    clearInterval(sliderInterval);
};

startAutoSlider();


const somInput = document.querySelector('#som');
const usdInput = document.querySelector('#usd');
const eurInput = document.querySelector('#eur');
const errorText = document.querySelector('.error');

const calculate = (element, somRateInUsd, somRateInEur) => {
    const value = element.value.trim();

    if (value === '') {
        if (somInput) somInput.value = '';
        if (usdInput) usdInput.value = '';
        if (eurInput) eurInput.value = '';
        return;
    }

    const numericValue = parseFloat(value);

    if (isNaN(numericValue)) {
        if (somInput) somInput.value = '';
        if (usdInput) usdInput.value = '';
        if (eurInput) eurInput.value = '';
        return;
    }

    if (element.id === 'som') {
        if (usdInput) usdInput.value = (numericValue / somRateInUsd).toFixed(2);
        if (eurInput) eurInput.value = (numericValue / somRateInEur).toFixed(2);
    } else if (element.id === 'usd') {
        const somValue = numericValue * somRateInUsd;
        if (somInput) somInput.value = somValue.toFixed(2);
        if (eurInput) eurInput.value = (somValue / somRateInEur).toFixed(2);
    } else if (element.id === 'eur') {
        const somValue = numericValue * somRateInEur;
        if (somInput) somInput.value = somValue.toFixed(2);
        if (usdInput) usdInput.value = (somValue / somRateInUsd).toFixed(2);
    }
};

const initConverter = async () => {
    if (!somInput || !usdInput || !eurInput) return;

    try {
        const response = await fetch('../data/converter.json');
        
        if (!response.ok) {
            throw new Error('Ошибка сервера');
        }

        const data = await response.json();
        const usdRate = data.usd; 
        const eurRate = data.eur; 

        somInput.oninput = () => calculate(somInput, usdRate, eurRate);
        usdInput.oninput = () => calculate(usdInput, usdRate, eurRate);
        eurInput.oninput = () => calculate(eurInput, usdRate, eurRate);

    } catch (error) {
        if (errorText) {
            errorText.textContent = 'Ошибка загрузки данных курса валют';
        }
        console.error('Converter error:', error);
    }
};

initConverter();
