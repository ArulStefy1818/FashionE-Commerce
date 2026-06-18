let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartItems = document.getElementById("cart-items");

function renderCart(){

    cartItems.innerHTML = "";

    let subtotal = 0;

    cart.forEach((item,index)=>{

        let qty = item.qty || 1;

        subtotal += item.price * qty;

        cartItems.innerHTML += `

        <div class="cart-item">

            <img src="${item.image}" alt="">

            <div class="item-info">

                <h3>${item.name}</h3>

                <div class="item-price">
                    ₹${item.price}
                </div>

                <div class="quantity">

                    <button class="qty-btn"
                    onclick="decreaseQty(${index})">-</button>

                    <span class="qty-value">${qty}</span>

                    <button class="qty-btn"
                    onclick="increaseQty(${index})">+</button>

                </div>

                <button class="delete-btn"
                onclick="removeItem(${index})">

                <i class="fas fa-trash"></i>
                Remove

                </button>

            </div>

        </div>

        `;
    });

    let shipping = cart.length ? 99 : 0;
    let discount = cart.length ? 100 : 0;

    let total = subtotal + shipping - discount;

    document.getElementById("subtotal").textContent =
    "₹" + subtotal;

    document.getElementById("total").textContent =
    "₹" + total;

    document.getElementById("item-count").textContent =
    cart.length + " Items";

    localStorage.setItem("cart", JSON.stringify(cart));
}

function increaseQty(index){

    cart[index].qty = (cart[index].qty || 1) + 1;

    renderCart();
}

function decreaseQty(index){

    if((cart[index].qty || 1) > 1){

        cart[index].qty--;

    }else{

        removeItem(index);
    }

    renderCart();
}

function removeItem(index){

    cart.splice(index,1);

    renderCart();
}

renderCart();

document.querySelector(".checkout-btn").addEventListener("click", function () {
    window.location.href = "404.html";
});