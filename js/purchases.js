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
};




const displayData = async () => {
    try {
        const { data, error } = await supabase
            .from('purchases')
            .select('*, products(product_name)');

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
            tableBody.innerHTML = "";


            if (data.length === 0) {
                emptyState.textContent = 'No records yet. Add your first purchase above.';
            } else {
                emptyState.textContent = '';
                data.forEach((item) => {
                    tableBody.innerHTML += `
                    <tr>
                        <td>${item.supplier_name}</td>
                        <td>${item.products.product_name}</td>
                        <td>${item.quantity}</td>
                        <td>${item.purchase_price}</td>
                        <td>Rs ${item.quantity * item.purchase_price}</td>
                        <td>${item.purchase_date}</td>
                        <td>Purchase ${item.id}</td>
                    </tr>
                `;
                });
            }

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
    }
};


saveBtn.onclick = async (e) => {
    e.preventDefault();

    const validation = purchaseFormValidation(
        partyName.value,
        productName.value,
        quantity.value,
        unitPrice.value,
        date.value
    );

    if (validation === false) return;

    saveBtn.textContent = "Recording purchase...";
    saveBtn.disabled = true;

    try {
        // Check product
        const { data: product, error } = await supabase
            .from('products')
            .select('*')
            .eq('product_name', productName.value);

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

            let productId;

            if (product.length > 0) {

                productId = product[0].id;

                // Update stock
                const { error } = await supabase
                    .from('products')
                    .update({
                        quantity: product[0].quantity + Number(quantity.value)
                    })
                    .eq('id', productId);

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
                    return;
                }

            } else {

                // Create new product
                const { data, error } = await supabase
                    .from('products')
                    .insert({
                        product_name: productName.value,
                        quantity: Number(quantity.value)
                    })
                    .select();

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
                    return;
                }

                productId = data[0].id;
            }

            // Save purchase
            const purchases = {
                product_id: productId,
                supplier_name: partyName.value,
                quantity: Number(quantity.value),
                purchase_price: Number(unitPrice.value),
                purchase_date: date.value
            };

            const { error } = await supabase
                .from('purchases')
                .insert(purchases);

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
                    title: 'Purchase Recorded!',
                    text: 'Purchase recorded successfully!',
                    confirmButtonColor: '#2563eb',
                    allowOutsideClick: false,
                    timer: 4000,
                    timerProgressBar: true
                });

                reset();
                displayData();
            }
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
        saveBtn.textContent = "Record purchase";
        saveBtn.disabled = false;
    }
};

displayData();

