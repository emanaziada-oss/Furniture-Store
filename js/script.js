const serverDataFiles = {
  products: "../../server/data/products.json",
};
window.addEventListener("DOMContentLoaded", () => {
  Object.entries(serverDataFiles).forEach(([key, url]) => {
    if (!localStorage.getItem(key)) {
      fetch(url)
        .then((res) => res.json())
        .then((data) => {
          localStorage.setItem(key, JSON.stringify(data));
          console.log(`${key} saved`, data);
        })
        .catch((err) =>
          console.error(`Error loading ${key} from ${url}:`, err)
        );
    } else {
      console.log(`${key} already in localStorage`);
    }
  });

});


////////// build productcard from localstorage
let products = JSON.parse(localStorage.getItem("products")) || [];
let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

let productList = document.getElementById("product-list");
let homeproducts = products.slice(0, 8);

homeproducts.forEach((product) => {
  let card = document.createElement("div");
  card.className = "col-6 col-md-3 mb-4";
  let isFavorite = favorites.includes(product.id);

  card.innerHTML = `
    <div class="card product-card homecardproduct">
          <div class="image-scale">

      <img src="${product.image}" class="card-img-top" alt="${product.name}">
      </div>
     <div class="card-body text-center">
  <h6 class=" card-title text-truncate">${product.name}</h6>
  <div class="card-text mb-2">
    <span class="newprice fw-bold">$${product.price}</span>
    ${
      product.oldPrice
        ? `<span class="old-price text-secondary text-decoration-line-through">${product.oldPrice}</span>`
        : ""
    }
  </div>
</div>
    </div>
  `;

  card.addEventListener("click", () => {
    window.location.href = `#${product.id}`;
  });

  productList.appendChild(card);
});

