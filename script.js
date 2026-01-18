// Burger Menu
const burger = document.getElementById("burger");
const nav = document.getElementById("nav");

burger.addEventListener("click", () => {
  nav.classList.toggle("active");
});

// Fetch API (local JSON)
fetch("data/products.json")
  .then(response => response.json())
  .then(data => {
    const productList = document.getElementById("productList");

    data.forEach(item => {
      const div = document.createElement("div");
      div.className = "product";
      div.textContent = item.name;
      productList.appendChild(div);
    });
  });
