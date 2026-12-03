import { formValidation } from "./validation.js";
import { supabase } from "./supabase.js";

const form = document.getElementById('resetForm');
const message = document.getElementById('formMessage');
const newPassword = document.getElementById('newPassword');
const confirmNewPassword = document.getElementById('confirmNewPassword');
const resetBtn = document.getElementById('resetBtn');


resetBtn.onclick = async (e) => {
    e.preventDefault();

    const validation = formValidation(
        false,
        false,
        newPassword.value,
        confirmNewPassword.value,
    );

    if (!validation) {
        return false
    };

    resetBtn.textContent = "Updating password...";
    resetBtn.disabled = true;

    try {

        const { data, error } = await supabase.auth.updateUser({
            password: newPassword.value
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
        } else {
            Swal.fire({
                toast: true,
                position: 'top-end',
                icon: 'success',
                title: 'Your password has been updated successfully.',
                showConfirmButton: false,
                timer: 1500
            }).then(() => {
                window.location.href = 'login.html';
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
        resetBtn.textContent = "Update password";
        resetBtn.disabled = false;
    };
}
