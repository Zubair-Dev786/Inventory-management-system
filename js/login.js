import { formValidation } from "./validation";

const form = document.getElementById('loginForm');
const email = document.getElementById('email');
const password = document.getElementById('password');
const rememberMe = document.getElementById('rememberMe');
const loginBtn = document.getElementById('loginBtn');


loginBtn.onclick = () => {
    const validation = formValidation(
        false,
        email.value,
        password.value,
        false
    );

    if (!validation) {
        return false
    };
}
