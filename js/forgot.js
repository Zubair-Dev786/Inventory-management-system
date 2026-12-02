import { formValidation } from "./validation";


const form = document.getElementById('forgotForm');
const email = document.getElementById('email');
const forgotBtn = document.getElementById('forgotBtn');



forgotBtn.onclick = () => {
    const valiation = formValidation(
        false,
        email.value,
        false,
        false
    );

    if (!valiation) {
        return false
    };
}

