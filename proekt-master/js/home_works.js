const gmailRgx = document.querySelector('#gmail_input');
const button = document.querySelector('#gmail_button');
const result = document.querySelector('#gmail_result');
const emailRgx = /^[a-zA-Z0-9._+-]+@gmail\.com$/;
const parent_block = document.querySelector('.parent_block');
const child_block = document.querySelector('.child_block');
const button1 = document.querySelector('#move_button');

button.addEventListener('click', (event) => {
    const email = gmailRgx.value.trim();
    if (emailRgx.test(email)) {
        result.textContent = 'Email is valid';
        result.style.color = 'green';
    } else {
        event.preventDefault();
        result.textContent = 'Email is invalid';
        result.style.color = 'red';
    }
});

let posX = 0;
let posY = 0;
let isMoving = false;
const speed = 3;

button1.addEventListener('click', startMoving);

function startMoving() {
    if (isMoving) return;
    isMoving = true;
    moveBlock();
}

function moveBlock() {
    const maxLeft = parent_block.clientWidth - child_block.clientWidth;
    const maxTop = parent_block.clientHeight - child_block.clientHeight;
    
    if (posY === 0 && posX < maxLeft) {
        posX = Math.min(posX + speed, maxLeft);
    } else if (posX === maxLeft && posY < maxTop) {
        posY = Math.min(posY + speed, maxTop);
    } else if (posY === maxTop && posX > 0) {
        posX = Math.max(posX - speed, 0);
    } else if (posX === 0 && posY > 0) {
        posY = Math.max(posY - speed, 0);
    }

    child_block.style.left = `${posX}px`;
    child_block.style.top = `${posY}px`;

    if (posX !== 0 || posY !== 0) {
        requestAnimationFrame(moveBlock);
    } else {
        isMoving = false;
    }
}

const startBtn = document.querySelector('#start');
const stopBtn = document.querySelector('#stop');
const resetBtn = document.querySelector('#reset');
const secondsDisplay = document.querySelector('#seconds');

let seconds = 0;
let intervalId = null;
let isRunning = false;

startBtn.addEventListener('click', () => {
    if (isRunning) return;
    if (seconds >= 67) return;
    
    isRunning = true;
    intervalId = setInterval(() => {
        seconds++;
        secondsDisplay.textContent = seconds;
        
        if (seconds >= 67) {
            clearInterval(intervalId);
            intervalId = null;
            isRunning = false;
        }
    }, 1000);
});

stopBtn.addEventListener('click', () => {
    if (intervalId !== null) {
        clearInterval(intervalId);
        intervalId = null;
        isRunning = false;
    }
});

resetBtn.addEventListener('click', () => {
    if (intervalId !== null) {
        clearInterval(intervalId);
        intervalId = null;
    }
    seconds = 0;
    secondsDisplay.textContent = '0';
    isRunning = false;
});

let sliderInterval;

function autoPlaySlider() {
    const slides = document.querySelectorAll('.slide');
    const activeSlide = document.querySelector('.slide.active');
    const nextBtn = document.querySelector('#next-btn');

    if (nextBtn) {
        nextBtn.click();
    } else if (activeSlide && slides.length > 0) {
        activeSlide.classList.remove('active');
        if (activeSlide.nextElementSibling && activeSlide.nextElementSibling.classList.contains('slide')) {
            activeSlide.nextElementSibling.classList.add('active');
        } else {
            slides.classList.add('active');
        }
    }
}

function startSlider() {
    sliderInterval = setInterval(autoPlaySlider, 5000);
}

startSlider();

const sliderContainer = document.querySelector('.slider-container');
if (sliderContainer) {
    sliderContainer.addEventListener('mouseenter', () => clearInterval(sliderInterval));
    sliderContainer.addEventListener('mouseleave', startSlider);
}

const modal = document.querySelector('.modal');
const closeModalBtn = document.querySelector('.modal_close');
const nameInput = document.querySelector('input[name="name"]');
const phoneInput = document.querySelector('input[name="phone"]');

if (nameInput) {
    nameInput.addEventListener('input', () => {
        nameInput.value = nameInput.value.replace(/[^a-zA-Zа-яА-ЯёЁ\s]/g, '');
    });
}

if (phoneInput) {
    phoneInput.addEventListener('input', () => {
        phoneInput.value = phoneInput.value.replace(/\D/g, '');
    });
}

function openModal() {
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
        window.removeEventListener('scroll', showModalOnScroll);
    }
}

function closeModal() {
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = '';
    }
}

function showModalOnScroll() {
    const currentScroll = window.innerHeight + window.scrollY;
    const totalPageHeight = document.documentElement.scrollHeight;

    if (currentScroll >= totalPageHeight - 2) {
        openModal();
    }
}

window.addEventListener('scroll', showModalOnScroll);

setTimeout(() => {
    openModal();
}, 10000);

if (closeModalBtn) {
    closeModalBtn.addEventListener('click', closeModal);
}

if (modal) {
    modal.addEventListener('click', (event) => {
        if (event.target === modal) {
            closeModal();
        }
    });
}

const charactersContainer = document.querySelector('.characters-list');

function loadCharacters() {
    const xhr = new XMLHttpRequest();
    xhr.open('GET', '../data/characters.json');
    xhr.responseType = 'json';
    xhr.onload = () => {
        if (xhr.status >= 200 && xhr.status < 300) {
            const characters = xhr.response;
            renderCharacters(characters);
        } else {
            console.error('Не удалось загрузить characters.json:', xhr.status, xhr.statusText);
            if (charactersContainer) charactersContainer.textContent = 'Ошибка загрузки персонажей.';
        }
    };
    xhr.onerror = () => {
        console.error('Произошла сетевая ошибка при загрузке characters.json');
        if (charactersContainer) charactersContainer.textContent = 'Ошибка сети при загрузке персонажей.';
    };
    xhr.send();
}

function renderCharacters(characters) {
    if (!charactersContainer) return;
    if (!Array.isArray(characters) || characters.length === 0) {
        charactersContainer.textContent = 'Персонажи не найдены.';
        return;
    }

    charactersContainer.innerHTML = '';
    characters.forEach((character) => {
        const card = document.createElement('div');
        card.classList.add('character-card');

        const photoWrapper = document.createElement('div');
        photoWrapper.classList.add('character-photo');
        photoWrapper.innerHTML = `
            <img src="${character.person_photo}" alt="${character.name}" loading="lazy">
        `;

        const nameElement = document.createElement('h4');
        nameElement.textContent = character.name;

        const roleElement = document.createElement('p');
        roleElement.textContent = character.role || '';

        const descriptionElement = document.createElement('p');
        descriptionElement.textContent = character.description || '';

        card.append(photoWrapper, nameElement, roleElement, descriptionElement);
        charactersContainer.append(card);
    });
}

function loadBio() {
    const xhr = new XMLHttpRequest();
    xhr.open('GET', '../data/bio.json');
    xhr.responseType = 'json';
    xhr.onload = () => {
        if (xhr.status >= 200 && xhr.status < 300) {
            console.log('Данные из bio.json:', xhr.response);
        } else {
            console.error('Не удалось загрузить bio.json:', xhr.status, xhr.statusText);
        }
    };
    xhr.onerror = () => {
        console.error('Произошла сетевая ошибка при загрузке bio.json');
    };
    xhr.send();
}

loadCharacters();
loadBio();
const modalTimerId = setTimeout(openModal, 10000);

function showModalByScroll() {
    if (window.pageYOffset + document.documentElement.clientHeight >= document.documentElement.scrollHeight - 1) {
        openModal();
        window.removeEventListener('scroll', showModalByScroll);
    }
}
window.addEventListener('scroll', showModalByScroll);
