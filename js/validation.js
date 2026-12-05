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



export const salesFormValidation = (customer, product, quantity, price, date) => {

    if (customer !== false) {
        if (customer.trim() === "") {
            showError('Please Enter a Customer name!');
            return false;
        }
    };

    if (product !== false) {
        if (product === "") {
            showError('Please select a product!');
            return false;
        };
    };

    if (quantity !== false) {
        if ((!Number.isFinite(Number(quantity)) || Number(quantity) <= 0)) {
            showError('Please enter a valid selling quantity!');
            return false;
        };
    };

    if (price !== false) {
        if ((!Number.isFinite(Number(price)) || Number(price) <= 0)) {
            showError('Please enter a valid selling price!');
            return false;
        };
    };

    if (date !== false) {
        if (date === "") {
            showError('Please select a selling date!');
            return false;
        };
    };

    return true;
};


export const purchaseFormValidation = (supplierName, product, quantity, price, date) => {

    if (supplierName !== false) {
        if (supplierName.trim() === "") {
            showError('Please Enter a Customer name!');
            return false;
        }
    };

    if (product !== false) {
        if (product === "") {
            showError('Please select a product!');
            return false;
        };
    };

    if (quantity !== false) {
        if ((!Number.isFinite(Number(quantity)) || Number(quantity) <= 0)) {
            showError('Please enter a valid selling quantity!');
            return false;
        };
    };

    if (price !== false) {
        if ((!Number.isFinite(Number(price)) || Number(price) <= 0)) {
            showError('Please enter a valid selling price!');
            return false;
        };
    };

    if (date !== false) {
        if (date === "") {
            showError('Please select a selling date!');
            return false;
        };
    };

    return true;
};



export const employeeFormValidation = (employeeName, phoneNumber, employeeRole, employeeSaylari, date) => {

    if (employeeName !== false) {
        if (employeeName.trim() === "") {
            showError('Please Enter a Employee Name!');
            return false;
        } else if (employeeName.trim().length < 3) {
            showError('Please Enter a Valid Employee Name!');
            return false;
        };
    };

    if (phoneNumber !== false) {
        if ((!Number.isFinite(Number(phoneNumber)) || Number(phoneNumber) <= 0) || Number(phoneNumber).length > 11) {
            showError("Please enter a valid 11-digit phone number.");
            return false;
        };
    };


    if (employeeRole !== false) {
        if (employeeRole.trim() === "") {
            showError('Please select or enter an employee role.');
            return false;
        };
    };


    if (employeeSaylari !== false) {
        if ((!Number.isFinite(Number(employeeSaylari)) || Number(employeeSaylari) <= 0)) {
            showError('Please enter a valid salary amount greater than 0.');
            return false;
        };
    };


    if (date !== false) {
        if (date === "") {
            showError('Please select a valid joining date.');
            return false;
        };
    };

    return true;
}

