import { salesFormValidation } from "./validation.js";
import { supabase } from "./supabase.js";

const partyName = document.getElementById('partyName');
const productSelect = document.getElementById('productSelect');
const quantity = document.getElementById('quantity');
const unitPrice = document.getElementById('unitPrice');
const date = document.getElementById('date');
const saveBtn = document.getElementById('saveBtn');
const searchInput = document.getElementById('searchInput');
const tableBody = document.getElementById('tableBody');
const emptyState = document.getElementById('emptyState');



const reset = () => {
    partyName.value = "";
    productSelect.value = "";
    quantity.value = "";
    unitPrice.value = "";
    date.value = "";
};



saveBtn.onclick = (e) => {
    e.preventDefault();

    const validation = salesFormValidation(
        partyName.value,
        productSelect.value,
        quantity.value,
        unitPrice.value,
        date.value
    );

    if (validation === false) {
        return false;
    };

    saveBtn.textContent = "Recording sale...";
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
            reset();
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
    } finally {
        saveBtn.textContent = "Record sale";
        saveBtn.disabled = false;
    };

}

