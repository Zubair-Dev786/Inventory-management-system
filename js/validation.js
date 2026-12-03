const showError = (message) => {
    Swal.fire({
        icon: 'error',
        title: 'Something went wrong',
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
            showError('Please complete all required fields.');
            return false
        } else if (name.trim().length < 3) {
            showError('Please Enter a Valid Name');
            return false;
        }
    };


    if (email !== false) {
        if (email.trim() === "") {
            showError('Please complete all required fields.');
            return false;
        } else if (!emailRegex.test(email.trim())) {
            showError('Please enter a valid email address.');
            return false;
        }
    };


    if (password !== false) {
        if (!password || password.trim().length < 6) {
            showError('Password must be at least 6 characters long.');
            return false;
        }
    };


    if (confirmPassword !== false) {
        if (confirmPassword !== password) {
            showError('Your passwords do not match.');
            return false;
        }
    };


    return true;
};