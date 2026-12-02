import { formValidation } from "./validation";

const form = document.getElementById('resetForm');
const newPassword = document.getElementById('newPassword');
const confirmNewPassword = document.getElementById('confirmNewPassword');
const resetBtn = document.getElementById('resetBtn');


resetBtn.onclick = () => {
    const validation = formValidation(
        false,
        false,
        newPassword.value,
        confirmNewPassword.value,
    );

    if (!validation) {
        return false
    };
}
