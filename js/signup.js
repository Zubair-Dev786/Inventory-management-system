import { formValidation } from "./validation";

const form = document.getElementById('signupForm');
const message = document.getElementById('formMessage');
const fullName = document.getElementById('fullName');
const email = document.getElementById('email');
const password = document.getElementById('password');
const confirmPassword = document.getElementById('confirmPassword');
const signupBtn = document.getElementById('signupBtn');


signupBtn.onclick = () => {

    const validation = formValidation(
        fullName.value,
        email.value,
        password.value,
        confirmPassword.value
    );

    if (!validation) {
        return false
    };
}
