const loginContainer = document.getElementById('login-container');
const registerContainer = document.getElementById('register-container');
const showLoginBtn = document.getElementById('show-login-btn');
const showRegisterBtn = document.getElementById('show-register-btn');
        function toggleForms(formToShow, buttonToActivate){
            loginContainer.classList.add('hidden');
            registerContainer.classList.add('hidden');
            formToShow.classList.remove('hidden');
            showLoginBtn.classList.remove('active');
            showRegisterBtn.classList.remove('active');
            buttonToActivate.classList.add('active');
            document.getElementById('message').textContent = '';



        }

        showLoginBtn.addEventListener('click', () =>
        toggleForms(loginContainer,showLoginBtn));
        showRegisterBtn.addEventListener('click', () => toggleForms(registerContainer, showRegisterBtn));
