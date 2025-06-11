const itemMen = document.querySelector("#item-men .items-products");
const itemWomen = document.querySelector("#item-women .items-products");
const itemJewelery = document.querySelector("#item-jewelery .items-products");
let itemCart = JSON.parse(localStorage.getItem("item-cart")) || [];
let counter = 0;
itemCart.forEach((item) => {
  counter += item.quantity;
});
document.querySelector("header .icons .cart span").innerHTML = counter;
const itemelEctronics = document.querySelector(
  "#item-electronics .items-products"
);
async function fetchProducts() {
  try {
    const response = await fetch("https://fakestoreapi.com/products");
    if (!response.ok) throw new Error("Failed to fetch products");

    const data = await response.json();
    displayProducts(data);
  } catch (err) {
    console.log("Error : ", err);
    const messageError = `<p>Something went wrong while loading products.</p>`;
    itemMen.innerHTML = messageError;
    itemWomen.innerHTML = messageError;
    itemJewelery.innerHTML = messageError;
    itemelEctronics.innerHTML = messageError;
  }
}

function displayProducts(data) {
  itemMen.innerHTML = "";
  itemWomen.innerHTML = "";
  itemJewelery.innerHTML = "";
  itemelEctronics.innerHTML = "";
  data.forEach((item) => {
    const findActive = itemCart.some((e) => e.id === item.id);
    const divItem = `        
        <div class="swiper-slide">
              <div class="box">
                <div class="image">
                  <img src="${item.image}" alt="" />
                </div>
                <div class="text">
                ${item.description}
                </div>
                <div class="rate">
                  <i class="fa-solid fa-star"></i>
                  <i class="fa-solid fa-star"></i>
                  <i class="fa-solid fa-star"></i>
                  <i class="fa-solid fa-star"></i>
                  <i class="fa-solid fa-star"></i>
                </div>
                <div class="info">
                  <span class="price">$${item.price}</span>
                  <div class="icons">
                    <div class="icon">
                      <i class="fa-regular fa-heart"></i>
                    </div>
                    <div class="icon ${
                      findActive ? "active" : ""
                    }" id="add-cart" data-id="${item.id}">
                      <i class="fa-solid fa-cart-shopping"></i>
                    </div>
                  </div>
                </div>
              </div>
            </div>`;
    if (item.category === "men's clothing") {
      itemMen.innerHTML += divItem;
    } else if (item.category === "women's clothing") {
      itemWomen.innerHTML += divItem;
    } else if (item.category === "jewelery") {
      itemJewelery.innerHTML += divItem;
    } else if (item.category === "electronics") {
      itemelEctronics.innerHTML += divItem;
    }
  });
}
fetchProducts();
