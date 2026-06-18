// =========================
// SWITCH LOGIN / SIGNUP
// =========================

function showForm(formId){

    document.querySelectorAll('.form').forEach(form=>{
        form.classList.remove('active');
    });

    document.getElementById(formId).classList.add('active');

    document.querySelectorAll('.tabs button').forEach(btn=>{
        btn.classList.remove('active');
    });

    if(formId === 'login'){
        document.querySelectorAll('.tabs button')[0].classList.add('active');
    }else{
        document.querySelectorAll('.tabs button')[1].classList.add('active');
    }
}

// =========================
// PASSWORD TOGGLE
// =========================

function togglePassword(id, icon){

    const input = document.getElementById(id);

    if(input.type === "password"){
        input.type = "text";
        icon.classList.remove("fa-eye");
        icon.classList.add("fa-eye-slash");
    }else{
        input.type = "password";
        icon.classList.remove("fa-eye-slash");
        icon.classList.add("fa-eye");
    }
}

// =========================
// LOGIN VALIDATION
// =========================

document.addEventListener("DOMContentLoaded", ()=>{

    const loginBtn = document.querySelector("#login .submit");
    const signupBtn = document.querySelector("#signup .submit");

    // LOGIN
    loginBtn.addEventListener("click", ()=>{

        const role = document.querySelector("#login select").value;
        const email = document.querySelector("#login input[type='email']").value.trim();
        const password = document.getElementById("loginPass").value.trim();

        if(email === "" || password === ""){
            alert("Please fill all login fields.");
            return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if(!emailPattern.test(email)){
            alert("Enter a valid email address.");
            return;
        }

        if(password.length < 6){
            alert("Password must be at least 6 characters.");
            return;
        }

        localStorage.setItem("userEmail", email);

        if(role.includes("Admin")){
            window.location.href = "admin.html";
        }else{
            window.location.href = "customer-dashboard.html";
        }
    });

    // SIGNUP
    signupBtn.addEventListener("click", ()=>{

        const name = document.querySelector("#signup input[type='text']").value.trim();
        const email = document.querySelectorAll("#signup input[type='email']")[0].value.trim();
        const password = document.getElementById("signupPass").value.trim();
        const confirmPassword = document.getElementById("confirmPass").value.trim();

        // Empty Check
        if(name === "" || email === "" || password === "" || confirmPassword === ""){
            alert("Please fill all signup fields.");
            return;
        }

        // Name Validation
        const namePattern = /^[A-Za-z ]+$/;

        if(!namePattern.test(name)){
            alert("Name should contain only alphabets.");
            return;
        }

        // Email Validation
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if(!emailPattern.test(email)){
            alert("Enter a valid email address.");
            return;
        }

        // Password Length
        if(password.length < 6){
            alert("Password must be at least 6 characters.");
            return;
        }

        // Confirm Password
        if(password !== confirmPassword){
            alert("Passwords do not match.");
            return;
        }

        alert("Account created successfully! Please login.");

        // Clear Signup Form
        document.querySelector("#signup input[type='text']").value = "";
        document.querySelector("#signup input[type='email']").value = "";
        document.getElementById("signupPass").value = "";
        document.getElementById("confirmPass").value = "";

        // Move to Login Form
        showForm("login");
    });

});