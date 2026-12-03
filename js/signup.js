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

    signupBtn.textContent = "Creating account...";
    signupBtn.disabled = true;

    try {

        const { data, error } = await supabase.auth.signUp({
            email: email.value.trim(),
            password: password.value,
            options: {
                data: {
                    full_name: fullName.value.trim()
                }
            }
        });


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
        } else if (data.user && data.user.identities?.length === 0) {
            Swal.fire({
                icon: 'error',
                title: 'Account Already Exists',
                text: 'An account with this email address may already be registered. Please try signing in.',
                confirmButtonText: 'Understood',
                confirmButtonColor: '#2563eb'
            });
        } else {
            Swal.fire({
                icon: 'success',
                title: 'Account Created!',
                text: 'Your account has been created successfully.',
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
            title: 'Something went wrong',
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
