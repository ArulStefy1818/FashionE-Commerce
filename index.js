const menuBtn = document.querySelector(".menu-btn");
const closeBtn = document.querySelector(".close-btn");
const navbar = document.querySelector(".navbar");

menuBtn.addEventListener("click", () => {
    navbar.classList.add("active");
});

closeBtn.addEventListener("click", () => {
    navbar.classList.remove("active");
});

const buttons = document.querySelectorAll(".shop-btn");

buttons.forEach(button => {

    button.addEventListener("click", function(e){

        e.preventDefault();

        const card = this.closest(".shirt-card");

        const product = {
            name: card.dataset.name,
            price: card.dataset.price,
            image: card.dataset.image
        };

        let cart = JSON.parse(localStorage.getItem("cart")) || [];

        cart.push(product);

        localStorage.setItem("cart", JSON.stringify(cart));

        updateCartCount();

         

    });

});

function updateCartCount(){

    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    const count = document.getElementById("cart-count");

    if(count){
        count.textContent = cart.length;
    }
}

updateCartCount();


AOS.init({
    duration: 1000,
    once: true,
    offset: 100,
    easing: 'ease-in-out'
});

document.getElementById("newsletterForm").addEventListener("submit", function(e){

    e.preventDefault();

    const email = document.getElementById("email").value.trim();

    // Empty check
    if(email === ""){
        alert("Please enter your email address.");
        return;
    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!emailPattern.test(email)){
        alert("Please enter a valid email address.");
        return;
    }

    // Success message
    alert("Thank you for subscribing!");

    // Redirect to 404 page
    window.location.href = "404.html";

});

document.addEventListener("DOMContentLoaded", function () {

    const form = document.querySelector(".contact-form form");

    const nameInput = document.querySelector("input[name='name']");
    const emailInput = document.querySelector("input[name='email']");
    const subjectInput = document.querySelector("input[name='subject']");
    const messageInput = document.querySelector("textarea[name='message']");

    // =========================
    // MAP DISPLAY ANIMATION
    // =========================
    const map = document.querySelector(".map-section iframe");

    if (map) {
        setTimeout(() => {
            map.style.opacity = "1";
            map.style.transform = "translateY(0)";
        }, 300);
    }

    // =========================
    // FORM VALIDATION
    // =========================
    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        const subject = subjectInput.value.trim();
        const message = messageInput.value.trim();

        // Name validation (only letters + space)
        const nameRegex = /^[A-Za-z\s]+$/;

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        // Subject validation (letters only)
        const subjectRegex = /^[A-Za-z\s]+$/;

        // EMPTY CHECK
        if (!name || !email || !subject || !message) {
            alert("⚠️ Please fill all fields");
            return;
        }

        // NAME CHECK
        if (!nameRegex.test(name)) {
            alert("⚠️ Name should contain only letters");
            return;
        }

        // EMAIL CHECK
        if (!emailRegex.test(email)) {
            alert("⚠️ Enter a valid email address");
            return;
        }

        // SUBJECT CHECK
        if (!subjectRegex.test(subject)) {
            alert("⚠️ Subject should contain only letters");
            return;
        }

        // MESSAGE LENGTH CHECK
        if (message.length < 2) {
            
            return;
        }

        // SUCCESS ACTION
        alert("✅ Message sent successfully!");

        // redirect to 404 page (as requested)
        window.location.href = "404.html";
    });

});

document.getElementById("searchForm").addEventListener("submit", function (e) {
    e.preventDefault();

    function performSearch() {
    const query = searchInput.value.trim().toLowerCase();

    // ❌ EMPTY VALIDATION (THIS FIXES YOUR ISSUE)
    if (query === "") {
        alert("Please enter something to search 🔍");
        searchInput.focus();
        return;
    }

    }

    // Map keywords → pages
    const routes = {
    shirt: "shirt.html",
    shirts: "shirt.html",
    jean: "jean.html",
    jeans: "jean.html",
    dress: "dress.html",
    Floral_Summer_Dress: "dress.html",
    Elegant_Party_Gown: "dress.html",
    Designer_Maxi_Dress: "dress.html",
    Casual_Midi_Dresss: "dress.html",
    dresses: "dress.html",
    dress: "dress.html",
    footwear: "men-footwear.html",
    shoes: "men-footwear.html",
    bag: "handbags.html",
    handbag: "handbags.html",
    bags: "handbags.html",
    boy: "boy.html",
    boyswear: "boy.html",
    boys: "boy.html",
    girl: "girl.html",
    girls: "girl.html",
    heels: "women-footwear.html",
    flats: "women-footwear.html",
    sandals: "women-footwear.html",

    // extra product keywords
    men: "shirt.html",
    women: "dress.html",
    kids: "boy.html"
};

    let targetPage = "404.html";

    for (let key in routes) {
        if (query.includes(key)) {
            targetPage = routes[key];
            break;
        }
    }

    // send query to next page
    window.location.href = `${targetPage}?search=${encodeURIComponent(query)}`;
});

document.addEventListener("DOMContentLoaded", function () {
    const params = new URLSearchParams(window.location.search);
    const search = params.get("search");

    if (!search) return;

    const products = document.querySelectorAll(".shirt-card");

    let found = false;

    products.forEach(card => {
        const name = card.getAttribute("data-name").toLowerCase();

        if (name.includes(search.toLowerCase())) {
            card.style.display = "block";
            card.scrollIntoView({ behavior: "smooth", block: "center" });
            card.style.border = "2px solid #ff4d4d";
            found = true;
        } else {
            card.style.display = "none";
        }
    });

    // if nothing found → show all again or message
    if (!found) {
        products.forEach(card => card.style.display = "block");
        alert("No matching product found");
    }
});

const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
const searchIcon = document.querySelector(".search-box i");

// Search function
    function performSearch() {
    const query = searchInput.value.trim().toLowerCase();

    // ❌ EMPTY VALIDATION (THIS FIXES YOUR ISSUE)
    if (query === "") {
        alert("Please enter something to search 🔍");
        searchInput.focus();
        return;
    }

    const routes = {
    shirt: "shirt.html",
    shirts: "shirt.html",
    jean: "jean.html",
    jeans: "jean.html",
    dress: "dress.html",
    Floral_Summer_Dress: "dress.html",
    Elegant_Party_Gown: "dress.html",
    Designer_Maxi_Dress: "dress.html",
    Casual_Midi_Dresss: "dress.html",
    dresses: "dress.html",
    dress: "dress.html",
    footwear: "men-footwear.html",
    shoes: "men-footwear.html",
    bag: "handbags.html",
    handbag: "handbags.html",
    bags: "handbags.html",
    boy: "boy.html",
    boys: "boy.html",
    boyswear: "boy.html",
    girl: "girl.html",
    girls: "girl.html",
    heels: "women-footwear.html",
    flats: "women-footwear.html",
    sandals: "women-footwear.html",

    // extra product keywords
    men: "shirt.html",
    women: "dress.html",
    kids: "boy.html"
};

    let targetPage = "404.html";

    for (let key in routes) {
        if (query.includes(key)) {
            targetPage = routes[key];
            break;
        }
    }

    window.location.href = `${targetPage}?search=${encodeURIComponent(query)}`;
}

// Enter key search
searchForm.addEventListener("submit", function (e) {
    e.preventDefault();
    performSearch();
});

// Click icon search
searchIcon.addEventListener("click", function () {
    performSearch();
});

// PRELOADER HIDE SCRIPT
window.addEventListener("load", function () {
    const preloader = document.getElementById("preloader");

    // small delay for smooth effect
    setTimeout(() => {
        preloader.style.opacity = "0";
        preloader.style.visibility = "hidden";
        preloader.style.transition = "0.6s ease";

        // remove from DOM after animation
        setTimeout(() => {
            preloader.remove();
        }, 700);

    }, 1500); // loading delay (adjust if needed)
});

