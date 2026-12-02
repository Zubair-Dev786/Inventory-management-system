const showError = (message) => {
    Swal.fire({
        icon: 'error',
        title: 'Required Field Missing',
        text: message,
        confirmButtonText: 'Fix It',
        confirmButtonColor: '#d33',
        background: '#fff',
        iconColor: '#d33'
    });
}

const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;


export const formValidation = (name, email, password, confirmPassword) => {


    if (name !== false) {
        if (name.trim() === "") {
            showError('Please fill out all required fields before submitting.');
            return false
        } else if (name.trim().length === 0) {
            showError('Please Enter a Valid Name');
            return false;
        }
    };


    if (email !== false) {
        if (email.trim() === "") {
            showError('Please fill out all required fields before submitting.');
            return false;
        } else if (!emailRegex.test(email)) {
            showError('Please Enter a Valid email');
            return false;
        }
    };


    if (password !== false) {
        if (!password || password.trim().length < 6) {
            showError('Password minimum length required is 6 characters.');
            return false;
        }
    };


    if (confirmPassword !== false) {
        if (confirmPassword !== password) {
            showError('Passwords do not match.');
            return false;
        }
    };


    return true;
};