const modal = document.querySelector('.modal');
const modalClose = document.querySelector('.modal_close');
const modalDialog = document.querySelector('.modal_dialog');
let scrollModalShown = false;
let timeoutModalShown = false;
let scrollListenerActive = true;

const openModal = (trigger) => {
    if (!modal || modal.style.display === 'block') return;
    modal.style.display = 'block';
    if (trigger === 'scroll') {
        scrollModalShown = true;
    } else if (trigger === 'timeout') {
        timeoutModalShown = true;
    }
    if (scrollListenerActive) {
        window.removeEventListener('scroll', onScroll);
        scrollListenerActive = false;
    }
};

const closeModal = () => {
    if (!modal) return;
    modal.style.display = 'none';
};

const onScroll = () => {
    if (scrollModalShown) {
        window.removeEventListener('scroll', onScroll);
        scrollListenerActive = false;
        return;
    }

    if ((window.innerHeight + window.scrollY) >= (document.documentElement.scrollHeight - 1)) {
        openModal('scroll');
    }
};

window.addEventListener('scroll', onScroll);

if (modalClose) {
    modalClose.addEventListener('click', closeModal);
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

if (modal) {
    modal.addEventListener('click', (event) => {
        if (event.target === modal) {
            closeModal();
        }
    });
}

setTimeout(() => {
    if (!timeoutModalShown) {
        openModal('timeout');
    }
}, 10000);
