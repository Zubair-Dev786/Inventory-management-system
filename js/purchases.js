import { purchaseFormValidation } from "./validation.js";
import { supabase } from "./supabase.js";

const partyName = document.getElementById('partyName');
const productName = document.getElementById('productName');
const quantity = document.getElementById('quantity');
const unitPrice = document.getElementById('unitPrice');
const date = document.getElementById('date');
const saveBtn = document.getElementById('saveBtn');
const searchInput = document.getElementById('searchInput');
const tableBody = document.getElementById('tableBody');
const emptyState = document.getElementById('emptyState');



const reset = () => {
    partyName.value = "";
    productName.value = "";
    quantity.value = "";
    unitPrice.value = "";
    date.value = "";
}



saveBtn.onclick = async (e) => {
    e.preventDefault();

    const validation = purchaseFormValidation(
        partyName.value,
        productName.value,
        quantity.value,
        unitPrice.value,
        date.value
    );

    if (validation === false) {
        return false;
    };

    saveBtn.textContent = "Recording purchase...";
    saveBtn.disabled = true;

    try {

        const { error } = await supabase
            .from('countries')
            .insert({ id: 1, name: 'Mordor' })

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
                text: 'Purchase recorded successfully!',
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
        saveBtn.textContent = "Record purchase";
        saveBtn.disabled = false;
    };

}

