import { formValidation } from "./validation.js";
import { supabase } from "./supabase.js";


const form = document.getElementById('signupForm');
const message = document.getElementById('formMessage');
const fullName = document.getElementById('fullName');
const email = document.getElementById('email');
const password = document.getElementById('password');
const confirmPassword = document.getElementById('confirmPassword');
const signupBtn = document.getElementById('signupBtn');


signupBtn.onclick = async (e) => {
    e.preventDefault();

    const validation = formValidation(
        fullName.value,
        email.value,
        password.value,
        confirmPassword.value
    );

    if (!validation) {
        return false
    };

    signupBtn.textContent = "Signning in....";
    signupBtn.disabled = true;

    try {

        const { data, error } = await supabase.auth.signUp({
            email: email.value,
            password: password.value,
        }); options: {
            data: {
                full_name: fullName.value.trim()
            }
        }


        if (error) {
            Swal.fire({
                icon: 'error',
                title: 'Opps',
                text: error.message,
                confirmButtonText: 'Fix It',
                confirmButtonColor: '#d33',
                background: '#fff',
                iconColor: '#d33'
            });
        } else {
            Swal.fire({
                icon: 'success',
                title: 'Account Created!',
                text: 'Your registration was successfully!.',
                confirmButtonText: 'Continue to Dashboard',
                confirmButtonColor: '#2563eb',
                allowOutsideClick: false,
                timer: 4000,
                timerProgressBar: true
            });
            window.location.href = 'dashboard.html';
        };
    } catch (error) {
        Swal.fire({
            icon: 'error',
            title: 'Opps',
            text: error.message,
            confirmButtonText: 'Fix It',
            confirmButtonColor: '#d33',
            background: '#fff',
            iconColor: '#d33'
        });
    } finally {
        signupBtn.textContent = "Create account";
        signupBtn.disabled = false;
    };
}
