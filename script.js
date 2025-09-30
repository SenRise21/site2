document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('feedbackForm');
    
    form.addEventListener('submit', function(event) {
        event.preventDefault(); // Запобігаємо стандартній відправці форми
        
        // Очищаємо попередні повідомлення про помилки
        clearErrors();
        
        // Перевіряємо всі поля
        const isNameValid = validateName();
        const isEmailValid = validateEmail();
        const isMessageValid = validateMessage();
        
        // Якщо всі поля валідні, показуємо повідомлення про успіх
        if (isNameValid && isEmailValid && isMessageValid) {
            alert('Форма успішно відправлена!');
            form.reset(); // Очищаємо форму
        }
    });
    
    function validateName() {
        const nameInput = document.getElementById('name');
        const nameError = document.getElementById('nameError');
        const nameValue = nameInput.value.trim();
        
        if (nameValue === '') {
            showError(nameInput, nameError, "Ім'я не може бути порожнім");
            return false;
        }
        
        return true;
    }
    
    function validateEmail() {
        const emailInput = document.getElementById('email');
        const emailError = document.getElementById('emailError');
        const emailValue = emailInput.value.trim();
        
        if (emailValue === '') {
            showError(emailInput, emailError, "Email не може бути порожнім");
            return false;
        }
        
        // Регулярний вираз для перевірки email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailValue)) {
            showError(emailInput, emailError, "Будь ласка, введіть коректний email");
            return false;
        }
        
        return true;
    }
    
    function validateMessage() {
        const messageInput = document.getElementById('message');
        const messageError = document.getElementById('messageError');
        const messageValue = messageInput.value.trim();
        
        if (messageValue === '') {
            showError(messageInput, messageError, "Повідомлення не може бути порожнім");
            return false;
        }
        
        return true;
    }
    
    function showError(inputElement, errorElement, message) {
        inputElement.classList.add('error');
        errorElement.textContent = message;
    }
    
    function clearErrors() {
        const errorMessages = document.querySelectorAll('.error-message');
        errorMessages.forEach(error => error.textContent = '');
        
        const errorInputs = document.querySelectorAll('.error');
        errorInputs.forEach(input => input.classList.remove('error'));
    }
});