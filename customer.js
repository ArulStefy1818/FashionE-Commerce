document.addEventListener("DOMContentLoaded", function () {

    const emailSpan = document.getElementById("customerEmail");

    // Read email from localStorage
    const email = localStorage.getItem("userEmail");

    if(email){
        emailSpan.textContent = email;
    }else{
        emailSpan.textContent = "Guest User";
    }

});

// =========================
// TRACK ORDER BUTTON
// =========================

const trackButtons = document.querySelectorAll(".track-btn");

trackButtons.forEach(button => {

    button.addEventListener("click", function () {

        const productName =
            this.closest(".order-card")
            .querySelector("h4").innerText;

        alert(
            "Tracking Details\n\n" +
            "Product: " + productName + "\n" +
            "Status: Your order is on the way.\n" +
            "Expected Delivery: 2-3 Days."
        );

    });

});


// =========================
// INVOICE BUTTON
// =========================

const invoiceButtons = document.querySelectorAll(".invoice-btn");

invoiceButtons.forEach(button => {

    button.addEventListener("click", function () {

        const card = this.closest(".order-card");

        const product =
            card.querySelector("h4").innerText;

        const orderId =
            card.querySelectorAll("p")[0].innerText;

        const price =
            card.querySelectorAll("p")[1].innerText;

        const date =
            card.querySelectorAll("p")[2].innerText;

        alert(
            "INVOICE\n\n" +
            product + "\n" +
            orderId + "\n" +
            price + "\n" +
            date + "\n\n" +
            "Thank you for shopping with us!"
        );

    });

});

// =========================
// ADD TO CART FUNCTION
// =========================

const cartButtons = document.querySelectorAll(".cart-btn");

cartButtons.forEach((btn) => {
    btn.addEventListener("click", function () {

        const card = this.closest(".wishlist-card");

        const productName = card.querySelector("h4").innerText;
        const productPrice = card.querySelector("h5").innerText;
        const productImage = card.querySelector("img").src;

        const product = {
            name: productName,
            price: productPrice,
            image: productImage,
            quantity: 1
        };

        // Get existing cart or empty array
        let cart = JSON.parse(localStorage.getItem("cart")) || [];

        // Check if product already exists
        const existingIndex = cart.findIndex(item => item.name === product.name);

        if (existingIndex !== -1) {
            cart[existingIndex].quantity += 1;
        } else {
            cart.push(product);
        }

        localStorage.setItem("cart", JSON.stringify(cart));

        // Button animation feedback
        this.innerHTML = `<i class="fas fa-check"></i> Added`;
        this.style.background = "#28a745";

        setTimeout(() => {
            this.innerHTML = `<i class="fas fa-shopping-cart"></i> Add to Cart`;
            this.style.background = "";
        }, 1500);

    });
});


// =========================
// REMOVE FROM WISHLIST
// =========================

const removeButtons = document.querySelectorAll(".remove-btn");

removeButtons.forEach((btn) => {
    btn.addEventListener("click", function () {

        const card = this.closest(".wishlist-card");

        // Smooth remove animation
        card.style.transition = "all 0.4s ease";
        card.style.transform = "scale(0.8)";
        card.style.opacity = "0";

        setTimeout(() => {
            card.remove();
        }, 400);

        // Optional: show message
        showToast("Removed from wishlist");

    });
});


// =========================
// TOAST MESSAGE
// =========================

function showToast(message) {

    let toast = document.createElement("div");

    toast.innerText = message;

    toast.style.position = "fixed";
    toast.style.bottom = "20px";
    toast.style.left = "50%";
    toast.style.transform = "translateX(-50%)";
    toast.style.background = "#111";
    toast.style.color = "#fff";
    toast.style.padding = "12px 20px";
    toast.style.borderRadius = "8px";
    toast.style.boxShadow = "0 10px 20px rgba(0,0,0,0.3)";
    toast.style.zIndex = "9999";
    toast.style.fontSize = "14px";

    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = "0";
        toast.style.transition = "0.4s";
    }, 1200);

    setTimeout(() => {
        toast.remove();
    }, 1700);
}

// =========================
// DELETE ADDRESS
// =========================

const deleteButtons = document.querySelectorAll(".delete-btn");

deleteButtons.forEach((btn) => {
    btn.addEventListener("click", function () {

        const card = this.closest(".address-card");

        card.style.transition = "0.3s";
        card.style.transform = "scale(0.8)";
        card.style.opacity = "0";

        setTimeout(() => {
            card.remove();
        }, 300);

    });
});


// =========================
// EDIT ADDRESS
// =========================

const editButtons = document.querySelectorAll(".edit-btn");

editButtons.forEach((btn) => {
    btn.addEventListener("click", function () {

        const card = this.closest(".address-card");

        const name = prompt("Enter Name:", card.querySelector("h4").innerText);
        const address = prompt("Enter Address:", card.querySelectorAll("p")[0].innerText);
        const phone = prompt("Enter Phone:", card.querySelectorAll("p")[1].innerText);

        if (name) card.querySelector("h4").innerText = name;
        if (address) card.querySelectorAll("p")[0].innerText = address;
        if (phone) card.querySelectorAll("p")[1].innerText = phone;

    });
});

// =========================
// EDIT PROFILE (FIXED VERSION)
// =========================

document.querySelector(".edit-profile-btn").addEventListener("click", function () {

    const nameEl = document.getElementById("customerName");
    const emailEl = document.querySelector(".profile-email span");
    const phoneEl = document.querySelector(".profile-phone");
    const locationEl = document.querySelector(".profile-location");

    // Get current values correctly
    let name = prompt("Enter Name:", nameEl.innerText);
    let email = prompt("Enter Email:", emailEl.innerText);

    let phone = prompt(
        "Enter Phone:",
        phoneEl.innerText.replace("📞", "").replace("📱", "").trim()
    );

    let location = prompt(
        "Enter Location:",
        locationEl.innerText.replace("📍", "").trim()
    );

    // Update NAME
    if (name && name.trim() !== "") {
        nameEl.innerText = name;
    }

    // Update EMAIL (IMPORTANT FIX)
    if (email && email.trim() !== "") {
        emailEl.innerText = email;
    }

    // Update PHONE (FIXED HTML STRUCTURE)
    if (phone && phone.trim() !== "") {
        phoneEl.innerHTML = `<i class="fas fa-phone"></i> ${phone}`;
    }

    // Update LOCATION (FIXED HTML STRUCTURE)
    if (location && location.trim() !== "") {
        locationEl.innerHTML = `<i class="fas fa-map-marker-alt"></i> ${location}`;
    }

});