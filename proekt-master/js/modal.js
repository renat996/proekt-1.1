const modal = document.querySelector('.modal'); 
const modalClose = document.querySelector('.modal_close');
const modalDialog = document.querySelector('.modal_dialog');
let isModalOpened = false; 

const openModal = () => {
    if (!modal || isModalOpened) return;
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
    isModalOpened = true;
    
    window.removeEventListener('scroll', scrollHandler);
};

const closeModal = () => {
    if (!modal) return;
    modal.style.display = 'none';
    document.body.style.overflow = ''; 
};

const scrollHandler = () => {
    const scrolledTotal = window.scrollY + window.innerHeight;
    const documentHeight = document.documentElement.scrollHeight;

    if (scrolledTotal >= documentHeight - 2) {
        openModal();
    }
};

window.addEventListener('scroll', scrollHandler);

setTimeout(() => {
    openModal();
}, 10000);

if (modalClose) {
    modalClose.addEventListener('click', closeModal);
}

if (modal) {
    modal.addEventListener('click', (event) => {
        if (event.target === modal) {
            closeModal();
        }
    });
}

const showPhoneError = (input, message) => {
    if (!input) return;
    let error = input.nextElementSibling;
    if (!error || !error.classList.contains('phone-error')) {
        error = document.createElement('div');
        error.className = 'phone-error';
        error.style.color = 'red';
        error.style.fontSize = '0.9rem';
        error.style.marginTop = '5px';
        input.parentNode.insertBefore(error, input.nextSibling);
    }
    error.textContent = message;
};

const hidePhoneError = (input) => {
    if (!input) return;
    const error = input.nextElementSibling;
    if (error && error.classList.contains('phone-error')) {
        error.textContent = '';
    }
};

const validatePhoneInput = (input) => {
    if (!input) return true;
    if (input.value.length !== 9) {
        showPhoneError(input, 'Номер должен содержать ровно 9 цифр');
        return false;
    }
    hidePhoneError(input);
    return true;
};

const phoneInputs = document.querySelectorAll('input[name="phone"]');
phoneInputs.forEach((input) => {
    input.setAttribute('inputmode', 'numeric');
    input.setAttribute('maxlength', '9');
    input.addEventListener('input', () => {
        input.value = input.value.replace(/\D/g, '');
        if (input.value.length > 9) {
            input.value = input.value.slice(0, 9);
        }
        if (input.value.length === 9) {
            hidePhoneError(input);
        }
    });
    input.addEventListener('blur', () => {
        if (input.value.length > 0) {
            validatePhoneInput(input);
        }
    });
});

const modalForms = document.querySelectorAll('.modal form');
modalForms.forEach((form) => {
    form.addEventListener('submit', (event) => {
        const phoneInput = form.querySelector('input[name="phone"]');
        if (!validatePhoneInput(phoneInput)) {
            event.preventDefault();
        }
    });
});
