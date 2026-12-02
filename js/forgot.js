import { formValidation } from "./validation.js";
import { supabase } from "./supabase.js";


const form = document.getElementById('forgotForm');
const email = document.getElementById('email');
const forgotBtn = document.getElementById('forgotBtn');



forgotBtn.onclick = async (e) => {
    e.preventDefault();

    const valiation = formValidation(
        false,
        email.value,
        false,
        false
    );

    if (!valiation) {
        return false
    };

    forgotBtn.textContent = "Sending...";
    forgotBtn.disabled = true;

    try {
        const { data, error } = await supabase.auth.resetPasswordForEmail(email.value, {
            redirectTo: 'http://127.0.0.1:5500/reset-password.html',
        });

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
                text: 'Reset password link send in your email successfully.',
                confirmButtonText: 'Continue to Dashboard',
                confirmButtonColor: '#2563eb',
                allowOutsideClick: false,
                timer: 4000,
                timerProgressBar: true
            });
        }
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
        forgotBtn.textContent = "Send reset link";
        forgotBtn.disabled = false;
    }
}

