// Product catalogue — DO NOT change these values
const products = [
  { id: 1, name: "Laptop", price: 999.99, stock: 5 },
  { id: 2, name: "Mouse", price: 29.99, stock: 20 },
  { id: 3, name: "Keyboard", price: 49.99, stock: 15 },
  { id: 4, name: "Monitor", price: 349.99, stock: 3 },
  { id: 5, name: "Headphones", price: 79.99, stock: 8 },
  { id: 6, name: "Webcam", price: 59.99, stock: 12 },
];

// The cart starts empty.
// Each item you add will become an object: { id, name, price, qty }
const cart = [];
console.log(products[0]);

// ── Write all your functions below this line ────────────────
//Task 2
function displayProducts() {
  const prodL = document.getElementById("product-list");
  prodL.textContent = "";

  for (let prod of products) {
    const card = document.createElement("div");
    card.classList.add("product-card");
    const name = document.createElement("h3");
    name.textContent = prod.name;
    const price = document.createElement("p");
    price.textContent = ` $ ${prod.price.toFixed(2)}`;
    const stock = document.createElement("p");
    stock.textContent = `In stock: ${prod.stock}`;
    const add = document.createElement("button");
    add.textContent = "Add to cart";
    add.addEventListener("click", () => {
      cart.push(prod);
      console.log("Item was Added");
    });
    card.appendChild(name);
    card.appendChild(price);
    card.appendChild(stock);
    card.appendChild(add);
    prodL.appendChild(card);
  }
}
displayProducts();
function card_element() {}
