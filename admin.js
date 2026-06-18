const email = localStorage.getItem("userEmail");

document.getElementById("adminEmail").innerHTML =
email ? email : "admin@stackly.com";

// =========================
// EDIT PRODUCT
// =========================

document.querySelectorAll(".edit-btn").forEach(button => {

    button.addEventListener("click", function () {

        const card = this.closest(".product-card");

        const title = card.querySelector("h4");
        const category = card.querySelector("p");
        const newPrice = card.querySelector(".new-price");
        const oldPrice = card.querySelector(".old-price");
        const stock = card.querySelector(".stock");

        let productName = prompt(
            "Edit Product Name:",
            title.textContent
        );

        if(productName === null) return;

        let productCategory = prompt(
            "Edit Category:",
            category.textContent.replace("Category: ", "")
        );

        if(productCategory === null) return;

        let productPrice = prompt(
            "Edit New Price:",
            newPrice.textContent.replace("₹", "")
        );

        if(productPrice === null) return;

        let oldProductPrice = prompt(
            "Edit Old Price:",
            oldPrice.textContent.replace("₹", "")
        );

        if(oldProductPrice === null) return;

        let stockQty = prompt(
            "Edit Stock Quantity:",
            stock.textContent.replace(/[^\d]/g, "")
        );

        if(stockQty === null) return;

        title.textContent = productName;
        category.textContent = "Category: " + productCategory;
        newPrice.textContent = "₹" + productPrice;
        oldPrice.textContent = "₹" + oldProductPrice;

        stock.innerHTML =
            '<i class="fas fa-box"></i> In Stock: ' + stockQty;

        alert("Product Updated Successfully!");
    });

});


// =========================
// DELETE PRODUCT
// =========================

document.querySelectorAll(".delete-btn").forEach(button => {

    button.addEventListener("click", function () {

        const card = this.closest(".product-card");

        const confirmDelete = confirm(
            "Are you sure you want to delete this product?"
        );

        if(confirmDelete){

            card.style.transform = "scale(0)";
            card.style.opacity = "0";
            card.style.transition = "0.4s";

            setTimeout(() => {
                card.remove();
            }, 400);

        }

    });

});

// =========================
// VIEW ORDER
// =========================

document.querySelectorAll(".view-btn").forEach(button => {

    button.addEventListener("click", function () {

        const row = this.closest("tr");

        const orderId = row.cells[0].innerText;
        const customer = row.cells[1].innerText;
        const product = row.cells[2].innerText;
        const date = row.cells[3].innerText;
        const amount = row.cells[4].innerText;
        const status = row.cells[5].innerText.trim();

        alert(
            "📦 Order Details\n\n" +
            "Order ID: " + orderId + "\n" +
            "Customer: " + customer + "\n" +
            "Product: " + product + "\n" +
            "Date: " + date + "\n" +
            "Amount: " + amount + "\n" +
            "Status: " + status
        );

    });

});


// =========================
// DELETE ORDER
// =========================

document.querySelectorAll(".delete-btn").forEach(button => {

    button.addEventListener("click", function () {

        const row = this.closest("tr");

        const orderId = row.cells[0].innerText;

        const confirmDelete = confirm(
            `Are you sure you want to delete ${orderId}?`
        );

        if (confirmDelete) {

            row.style.transition = "0.4s";
            row.style.opacity = "0";
            row.style.transform = "translateX(50px)";

            setTimeout(() => {
                row.remove();
            }, 400);

        }

    });

});

// ==========================
// VIEW CUSTOMER
// ==========================

document.querySelectorAll(".view-btn").forEach(button => {

    button.addEventListener("click", function () {

        const card = this.closest(".customer-card");

        const name = card.querySelector("h4").innerText;
        const email = card.querySelector(".fa-envelope").parentElement.innerText.trim();
        const phone = card.querySelector(".fa-phone").parentElement.innerText.trim();
        const orders = card.querySelector(".fa-shopping-bag").parentElement.innerText.trim();

        alert(
            "Customer Details\n\n" +
            "Name: " + name + "\n" +
            "Email: " + email + "\n" +
            "Phone: " + phone + "\n" +
            orders
        );

    });

});


// ==========================
// EDIT CUSTOMER
// ==========================

document.querySelectorAll(".edit-btn").forEach(button => {

    button.addEventListener("click", function () {

        const card = this.closest(".customer-card");

        const nameElement = card.querySelector("h4");

        let newName = prompt(
            "Edit Customer Name:",
            nameElement.innerText
        );

        if(newName && newName.trim() !== ""){
            nameElement.innerText = newName;
            alert("Customer updated successfully!");
        }

    });

});


// ==========================
// DELETE CUSTOMER
// ==========================

document.querySelectorAll(".delete-btn").forEach(button => {

    button.addEventListener("click", function () {

        const card = this.closest(".customer-card");

        const customerName =
            card.querySelector("h4").innerText;

        const confirmDelete = confirm(
            "Delete " + customerName + " ?"
        );

        if(confirmDelete){

            card.style.transform = "scale(0)";
            card.style.opacity = "0";
            card.style.transition = "0.4s";

            setTimeout(() => {
                card.remove();
            }, 400);

        }

    });

});

// =========================
// CATEGORY BUTTON ACTIONS
// =========================

// VIEW BUTTON
document.querySelectorAll(".view-btn").forEach(button => {
    button.addEventListener("click", function () {

        const card = this.closest(".category-card");
        const categoryName = card.querySelector("h4").innerText;
        const description = card.querySelector("p").innerText;
        const products = card.querySelector(".category-stats span").innerText;

        alert(
            "Category: " + categoryName +
            "\n\nDescription: " + description +
            "\n\n" + products
        );

    });
});

// EDIT BUTTON
document.querySelectorAll(".edit-btn").forEach(button => {
    button.addEventListener("click", function () {

        const card = this.closest(".category-card");

        const title = card.querySelector("h4");

        const newName = prompt(
            "Edit Category Name:",
            title.innerText
        );

        if (newName && newName.trim() !== "") {
            title.innerText = newName;
            alert("Category updated successfully!");
        }

    });
});

// DELETE BUTTON
document.querySelectorAll(".delete-btn").forEach(button => {
    button.addEventListener("click", function () {

        const card = this.closest(".category-card");
        const categoryName = card.querySelector("h4").innerText;

        if (
            confirm(
                "Are you sure you want to delete '" +
                categoryName +
                "' category?"
            )
        ) {

            card.style.transition = "0.4s";
            card.style.transform = "scale(0)";
            card.style.opacity = "0";

            setTimeout(() => {
                card.remove();
            }, 400);

        }

    });
});

// =========================
// REVIEW BUTTON ACTIONS
// =========================

// VIEW REVIEW
document.querySelectorAll(".review-card .view-btn").forEach(button => {

    button.addEventListener("click", function () {

        const card = this.closest(".review-card");

        const customerName =
            card.querySelector("h4").innerText;

        const reviewText =
            card.querySelector(".review-text").innerText;

        const productName =
            card.querySelector(".review-product").innerText;

        const rating =
            card.querySelectorAll(".rating i").length;

        alert(
            "Customer: " + customerName +
            "\n\nRating: " + rating + " Stars" +
            "\n\n" + productName +
            "\n\nReview:\n" + reviewText
        );

    });

});


// EDIT REVIEW
document.querySelectorAll(".review-card .edit-btn").forEach(button => {

    button.addEventListener("click", function () {

        const card = this.closest(".review-card");

        const reviewText =
            card.querySelector(".review-text");

        const newReview = prompt(
            "Edit Review:",
            reviewText.innerText
        );

        if (
            newReview !== null &&
            newReview.trim() !== ""
        ) {

            reviewText.innerText = newReview;

            alert("Review updated successfully!");

        }

    });

});


// DELETE REVIEW
document.querySelectorAll(".review-card .delete-btn").forEach(button => {

    button.addEventListener("click", function () {

        const card = this.closest(".review-card");

        const customerName =
            card.querySelector("h4").innerText;

        const confirmDelete = confirm(
            "Delete review from " +
            customerName +
            " ?"
        );

        if (confirmDelete) {

            card.style.transition =
                "all 0.5s ease";

            card.style.transform =
                "scale(0.8)";

            card.style.opacity = "0";

            setTimeout(() => {

                card.remove();

                alert(
                    "Review deleted successfully!"
                );

            }, 500);

        }

    });

});

document.addEventListener("DOMContentLoaded", function () {

    const saveBtn = document.querySelector(".save-settings-btn");

    saveBtn.addEventListener("click", function () {

        // Inputs
        const adminName = document.querySelector('input[type="text"]');
        const email = document.querySelector('input[type="email"]');
        const phone = document.querySelectorAll('input[type="text"]')[1];

        const currentPassword =
            document.querySelectorAll('input[type="password"]')[0];

        const newPassword =
            document.querySelectorAll('input[type="password"]')[1];

        const confirmPassword =
            document.querySelectorAll('input[type="password"]')[2];

        // Validation Patterns
        const namePattern = /^[A-Za-z ]+$/;
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phonePattern = /^[0-9]{10}$/;

        // Name Validation
        if (adminName.value.trim() === "") {
            alert("Please enter Admin Name");
            adminName.focus();
            return;
        }

        if (!namePattern.test(adminName.value.trim())) {
            alert("Name should contain only alphabets");
            adminName.focus();
            return;
        }

        // Email Validation
        if (email.value.trim() === "") {
            alert("Please enter Email Address");
            email.focus();
            return;
        }

        if (!emailPattern.test(email.value.trim())) {
            alert("Please enter a valid Email Address");
            email.focus();
            return;
        }

        // Phone Validation
        if (phone.value.trim() === "") {
            alert("Please enter Phone Number");
            phone.focus();
            return;
        }

        if (!phonePattern.test(phone.value.trim())) {
            alert("Phone Number must contain exactly 10 digits");
            phone.focus();
            return;
        }

        // Password Validation
        if (
            currentPassword.value.trim() === "" ||
            newPassword.value.trim() === "" ||
            confirmPassword.value.trim() === ""
        ) {
            alert("Please fill all password fields");
            return;
        }

        if (newPassword.value.length < 6) {
            alert("New Password must be at least 6 characters");
            newPassword.focus();
            return;
        }

        if (newPassword.value !== confirmPassword.value) {
            alert("Passwords do not match");
            confirmPassword.focus();
            return;
        }

        // Success Message
        alert("Settings Saved Successfully!");

        // Clear All Inputs
        adminName.value = "";
        email.value = "";
        phone.value = "";

        currentPassword.value = "";
        newPassword.value = "";
        confirmPassword.value = "";

        // Reset Checkboxes
        document.querySelectorAll('.switch input[type="checkbox"]')
            .forEach(check => {
                check.checked = false;
            });

        // Redirect after 2 seconds
        setTimeout(() => {
            window.location.href = "404.html";
        }, 1500);

    });

});