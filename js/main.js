let toggleMenu = document.querySelector("header .links .toggle-menu");
let links = document.querySelector("header .links ul");
toggleMenu.addEventListener("click", (e) => {
  links.classList.toggle("open");
});
let closeMenu = document.querySelector("header .links ul .close-menu");
closeMenu.addEventListener("click", (e) => {
  links.classList.toggle("open");
});

const searchIcon = document.getElementById("search-icon");
searchIcon.addEventListener("click", (e) => {
  e.stopPropagation();
  searchIcon.classList.add("open");
  displaySearchDiv();
});
document.addEventListener("click", (e) => {
  if (
    searchIcon.classList.contains("open") &&
    !e.target.classList.contains("input-container") &&
    !e.target.parentNode.classList.contains("input-search")
  ) {
    searchIcon.classList.remove("open");
    document.querySelector(".b-overlay").remove();
    document.querySelector(".input-container").remove();
  }
});
function displaySearchDiv() {
  const overlay = document.createElement("div");
  overlay.className = "b-overlay";
  document.body.appendChild(overlay);
  const searchContainer = document.createElement("div");
  searchContainer.className = "input-container";
  const searchInput = document.createElement("div");
  searchInput.className = "input-search";
  const input = document.createElement("input");
  input.type = "text";
  input.name = "search";
  input.id = "search-input";
  input.placeholder = "Enter Your Search";
  const iconDiv = document.createElement("div");
  iconDiv.className = "icon";
  const icon = document.createElement("i");
  icon.className = "fa-solid fa-magnifying-glass";
  iconDiv.appendChild(icon);
  searchInput.appendChild(input);
  searchInput.appendChild(iconDiv);
  searchContainer.appendChild(searchInput);
  document.body.appendChild(searchContainer);
}
async function updateItem() {
  try {
    const response = await fetch("https://fakestoreapi.com/products");
    if (!response.ok) {
      throw new Error("Failed to fetch products");
    }
    const products = await response.json();

    const allButtonAdd = document.querySelectorAll("#add-cart");
    console.log(allButtonAdd);
    allButtonAdd.forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.target.classList.add("active");
        const itemId = parseInt(e.target.getAttribute("data-id"));
        console.log(itemId);
        const selectProduct = products.find((e) => e.id === itemId);
        setItemLocal(selectProduct);
      });
    });
  } catch (err) {
    console.error("Error : ", err);
  }
}
function setItemLocal(selectProduct) {
  let itemCart = JSON.parse(localStorage.getItem("item-cart")) || [];
  itemCart.push({ quantity: 1, ...selectProduct });
  document.querySelector("header .icons .cart span").innerHTML =
    itemCart.length;
  localStorage.setItem("item-cart", JSON.stringify(itemCart));
}
updateItem();

const shopCartContainer = document.querySelector(
  "#shop-cart .container .shop-cart-boxs"
);
if (shopCartContainer) {
  displayItemCart();
}
function displayItemCart() {
  let itemCart = JSON.parse(localStorage.getItem("item-cart")) || [];
  let total = 0;
  let counter = 0;
  shopCartContainer.innerHTML = "";
  itemCart.forEach((item, index) => {
    counter += item.quantity;
    total += item.price * item.quantity;
    shopCartContainer.innerHTML += `
        <div class="box">
          <div class="image"><img src="${item.image}" alt="" /></div>
          <div class="content">
            <h5>${item.description}</h5>
            <span class="price">$${item.price * item.quantity}</span>
            <div class="quatity-container">
              <span class="quatity-desc" data-index="${index}">-</span>
              <span class="quatity">${item.quantity}</span>
              <span class="quatity-inc" data-index="${index}">+</span>
            </div>
          </div>
          <button class="remove-item-cart" data-index="${index}">Delete</button>
        </div>
    `;
  });
  document.querySelector("header .icons .cart span").innerHTML = counter;
  const totalPrice = document.querySelector(
    ".shop-cart .container .checkout .total-price span"
  );
  totalPrice.innerHTML = `$${total.toFixed(2)}`;
  const allButtonDec = document.querySelectorAll(".quatity-desc");
  allButtonDec.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const index = parseInt(btn.dataset.index);
      if (itemCart[index].quantity > 1) {
        itemCart[index].quantity--;
        localStorage.setItem("item-cart", JSON.stringify(itemCart));
        displayItemCart();
      }
    });
  });
  const allButtoninc = document.querySelectorAll(".quatity-inc");
  console.log(allButtonDec);
  allButtoninc.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const index = parseInt(btn.dataset.index);
      console.log(itemCart[index]);
      console.log(index);
      if (itemCart[index].quantity < 10) {
        itemCart[index].quantity++;
        localStorage.setItem("item-cart", JSON.stringify(itemCart));
        console.log(itemCart[index]);
        displayItemCart();
      }
    });
  });
  const allButtonDelete = document.querySelectorAll(".remove-item-cart");
  allButtonDelete.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const index = parseInt(btn.dataset.index);
      itemCart.splice(index, 1);
      localStorage.setItem("item-cart", JSON.stringify(itemCart));
      displayItemCart();
    });
  });
}
