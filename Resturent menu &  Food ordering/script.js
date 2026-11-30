
let foods = [
    { name: "Zinger Burger", price: 450, category: "Burger", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400" },
    { name: "Pizza", price: 900, category: "Pizza", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400" },
    { name: "Cold Drink", price: 100, category: "Drinks", image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400" },
    { name: "French Fries", price: 200, category: "Burger", image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400" }
];

let cart = [];

let menu = document.getElementById("food-container");

// Display Food
function showFoods(list) {
    menu.innerHTML = "";

    for (let i = 0; i < list.length; i++) {
        menu.innerHTML += `
            <div class="food-card">
                <img src="${list[i].image}">
                <h3>${list[i].name}</h3>
                <p>Rs. ${list[i].price}</p>
                <button onclick="addCart('${list[i].name}')">Add to Cart</button>
            </div> `;
    }
}

showFoods(foods);

// Search and Category Filter
function filterFoods() {
    let search = document.getElementById("search").value.toLowerCase();
    let category = document.getElementById("category").value;

    let result = [];
    for (let i = 0; i < foods.length; i++) {
        if (foods[i].name.toLowerCase().includes(search) &&
            (category === "all" || foods[i].category === category)) {
            result.push(foods[i]);
        }
    }
    showFoods(result);
}

document.getElementById("search").addEventListener("input", filterFoods);
document.getElementById("category").addEventListener("change", filterFoods);

// Add to Cart
function addCart(name) {
    let found = false;
    for (let i = 0; i < cart.length; i++) {
        if (cart[i].name === name) {
            cart[i].quantity++;
            found = true;
            break;
        }
    }

    if (found === false) {
        for (let i = 0; i < foods.length; i++) {
            if (foods[i].name === name) {
                cart.push({
                    name: foods[i].name,
                    price: foods[i].price,
                    quantity: 1
                });
            }
        }
    }
    showCart();
}

// Display Cart and Calculate Bill
function showCart() {
    let box = document.getElementById("cart-items");
    let bill = 0;

    box.innerHTML = "";

    for (let i = 0; i < cart.length; i++) {
        let price = cart[i].price * cart[i].quantity;
        bill += price;

        box.innerHTML += `
            <div class="cart-item">
                <h3>${cart[i].name}</h3>
                <p>Quantity: ${cart[i].quantity}</p>
                <p>Price: Rs. ${price}</p>
                <button onclick="changeQty(${i}, 1)">+</button>
                <button onclick="changeQty(${i}, -1)">-</button>
                <button onclick="removeItem(${i})">Remove</button>
            </div>
        `;
    }

    document.getElementById("total").innerText = bill;
}

// Change Quantity
function changeQty(index, number) {
    cart[index].quantity += number;

    if (cart[index].quantity <= 0) {
        removeItem(index);
    } else {
        showCart();
    }
}

// Remove Item
function removeItem(index) {
    cart.splice(index, 1);
    showCart();
}

// Checkout
function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
    } else {
        document.getElementById("checkout").scrollIntoView();
    }
}

// Confirm Order
document.getElementById("order-form").addEventListener("submit", function (e) {
    e.preventDefault();

    if (cart.length === 0) {
        alert("Please add food to your cart!");
        return;
    }

    let name = document.getElementById("name").value;
    let phone = document.getElementById("phone").value;
    let address = document.getElementById("address").value;
    let bill = document.getElementById("total").innerText;

    document.getElementById("order-details").innerText =
        "Name: " + name + " | Phone: " + phone +
        " | Address: " + address + " | Total: Rs. " + bill;

    document.getElementById("confirmation").style.display = "block";

    cart = [];
    showCart();
    this.reset();

    document.getElementById("confirmation").scrollIntoView();
});
