const cartDiv = document.getElementById("cart");
const totalDiv = document.getElementById("total");

let cart = JSON.parse(localStorage.getItem("cart")) || [];
let total = 0;

Promise.all(cart.map(id => fetch(`https://fakestoreapi.com/products/${id}`).then(r => r.json())))
    .then(items => {
        items.forEach(item => {
            total += item.price;

            const div = document.createElement("div");
            div.className = "cart-item";

            div.innerHTML = `
                <img src="${item.image}" alt="${item.title}">
                <div class="cart-info">
                    <p class="cart-title">${item.title}</p>
                    <p class="cart-price">$${item.price}</p>
                </div>
                <button onclick="removeItem(${item.id})">Remove</button>
            `;

            cartDiv.appendChild(div);
        });

        totalDiv.innerText = `Total: $${total.toFixed(2)}`;
    });

function removeItem(id) {
    cart = cart.filter(item => item !== id); //vfiltrav arrays mag product ID-s gareshe
    localStorage.setItem("cart", JSON.stringify(cart));
    location.reload();
}
