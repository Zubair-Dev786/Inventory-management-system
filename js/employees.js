import { employeeFormValidation } from "./validation.js";
import { supabase } from "./supabase.js";

const employeeForm = document.getElementById('employeeForm');
const fullName = document.getElementById('fullName');
const phone = document.getElementById('phone');
const role = document.getElementById('role');
const salary = document.getElementById('salary');
const joiningDate = document.getElementById('joiningDate');
const resetBtn = document.getElementById('resetBtn');
const saveBtn = document.getElementById('saveBtn');
const searchInput = document.getElementById('searchInput');
const employeeCount = document.getElementById('employeeCount');
const tableBody = document.getElementById('tableBody');
const emptyState = document.getElementById('emptyState');



const reset = () => {
    fullName.value = "";
    phone.value = "";
    role.value = "";
    salary.value = "";
    joiningDate.value = "";
}



saveBtn.onclick = (e) => {
    e.preventDefault();

    const validation = employeeFormValidation(
        fullName.value,
        phone.value,
        role.value,
        salary.value,
        joiningDate.value
    );

    if (validation === false) {
        return false;
    };

    saveBtn.textContent = "Adding..."
    saveBtn.disabled = true;

    try {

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
                icon: 'success',
                title: 'Account Created!',
                text: 'Sale recorded successfully!',
                confirmButtonColor: '#2563eb',
                allowOutsideClick: false,
                timer: 4000,
                timerProgressBar: true
            });
        }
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
        reset();
    } finally {
        saveBtn.textContent = "Add employee";
        saveBtn.disabled = false;
    };
}


resetBtn.onclick = reset;

