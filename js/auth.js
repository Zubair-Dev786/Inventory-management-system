import { supabase } from "./supabase.js";


const checkUser = async () => {
    const { data, error } = await supabase.auth.getSession();

    if (error || !data.session) {
        window.location.href = "login.html";
    }
};

const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {
    logoutBtn.addEventListener("click", async () => {
        logoutBtn.disabled = true;
        logoutBtn.textContent = "Signing out...";

        const { error } = await supabase.auth.signOut();

        if (error) {
            Swal.fire({
                icon: "error",
                title: "Logout Failed",
                text: error.message
            });

            logoutBtn.disabled = false;
            logoutBtn.textContent = "Logout";
            return;
        }

        window.location.href = "login.html";
    });
}

checkUser();