import { formValidation } from "./validation.js";
import { supabase } from "./supabase.js";


const form = document.getElementById('loginForm');
const message = document.getElementById('formMessage');
const email = document.getElementById('email');
const password = document.getElementById('password');
const rememberMe = document.getElementById('rememberMe');
const loginBtn = document.getElementById('loginBtn');


loginBtn.onclick = async (e) => {
    e.preventDefault();

    const validation = formValidation(
        false,
        email.value,
        password.value,
        false
    );

    if (!validation) {
        return false
    };

    loginBtn.textContent = "Signing in...";
    loginBtn.disabled = true;

    try {

        const { data, error } = await supabase.auth.signInWithPassword({
            email: email.value,
            password: password.value,
        })


        if (error) {
            Swal.fire({
                icon: 'error',
                title: 'Something went wrong',
                text: error.message,
                confirmButtonText: 'Fix It',
                confirmButtonColor: '#d33',
                background: '#fff',
                iconColor: '#d33'
            });
        } else {
            Swal.fire({
                toast: true,
                position: 'top-end',
                icon: 'success',
                title: 'Signed in successfully!',
                showConfirmButton: false,
                timer: 1500
            }).then(() => {
                window.location.href = 'dashboard.html';
            });
        };
    } catch (error) {
        Swal.fire({
            icon: 'error',
            title: 'Something went wrong',
            text: error.message,
            confirmButtonText: 'Fix It',
            confirmButtonColor: '#d33',
            background: '#fff',
            iconColor: '#d33'
        });
    } finally {
        loginBtn.textContent = "Sign in";
        loginBtn.disabled = false;
    };
}
