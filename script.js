// spinner for all cards
const manageSpinnerAll = (status) => {
  if (status == true) {
    document.getElementById("spinner").classList.remove("hidden");
    document.getElementById("mainSection").classList.add("hidden");
  } else {
    document.getElementById("mainSection").classList.remove("hidden");
    document.getElementById("spinner").classList.add("hidden");
  }
};

// spinner for catagories
const manageCatagorySpinner = (status) => {
  if (status == true) {
    document.getElementById("spinner2").classList.remove("hidden");
    document.getElementById("tree_Cards").classList.add("hidden");
  } else {
    document.getElementById("tree_Cards").classList.remove("hidden");
    document.getElementById("spinner2").classList.add("hidden");
  }
};

const loadCatagories = () => {
  const url = "https://openapi.programming-hero.com/api/categories";
  fetch(url)
    .then((res) => res.json())
    .then((data) => {
      const cataData = data.categories;
      showCatagories(cataData);
    });
};

const showCatagories = (cataArray) => {
  const sidebar = document.getElementById("sidebar");
  for (catagories of cataArray) {
    const nameCatagory = catagories.category_name;
    const idCatagory = catagories.id;

    const perCatagory = document.createElement("div");
    perCatagory.innerHTML = `
      <li><a id="btn-catagory-${idCatagory}" onclick="filterCatagory(${idCatagory})" 
      class="hover:bg-[#15803D] hover:text-white text-[#1F2937] font-semibold text-[16px] class_active mb-2">
      ${nameCatagory}</a></li>`;
    sidebar.appendChild(perCatagory);
  }
};
loadCatagories();


//  Balance, charges, and coupon system 
let userBalance = 1000;
let deliveryCharge = 50;
let shippingCost = 30;
let discountPercent = 0;

//  update balance 
const updateBalance = () => {
  document.getElementById("user_balance").innerText = userBalance;
};

//  add money 
const addMoney = (amount = 1000) => {
  userBalance += amount;
  updateBalance();
  alert(`Balance Added! New Balance: ${userBalance} BDT`);
};

//  coupon  function
const applyCoupon = () => {
  const code = document.getElementById("coupon_input").value.trim();
  if (code === "FRUITY10") {
    discountPercent = 10;
    alert("Coupon Applied! You got 10% discount.");
    document.getElementById("coupon_input").value = ""; // Clear input
  } else {
    discountPercent = 0;
    alert("Invalid Coupon Code.");
  }
  calculateFinalTotal();
};

// 🔥   calculation function
const calculateFinalTotal = () => {
  const subtotal =
    parseInt(document.getElementById("cart_span").innerText) || 0;
  const totalBeforeDiscount = subtotal + deliveryCharge + shippingCost;
  const discountAmount = (totalBeforeDiscount * discountPercent) / 100;
  const finalTotal = totalBeforeDiscount - discountAmount;

  // Update all the display elements with CORRECT IDs from HTML
  document.getElementById("cart_span").innerText = subtotal;
  document.getElementById("delivery_charge").innerText = deliveryCharge;
  document.getElementById("shipping_cost").innerText = shippingCost;
  document.getElementById("discount_amount").innerText =
    discountAmount.toFixed(2);
  document.getElementById("final_total").innerText = finalTotal.toFixed(2);

  //  Check balance limit
  if (finalTotal > userBalance) {
    document.getElementById("balance_warning").classList.remove("hidden");
  } else {
    document.getElementById("balance_warning").classList.add("hidden");
  }
};


// onclick filter cards by catagory function
const filterCatagory = (catId) => {
  manageCatagorySpinner(true);
  const url = `https://openapi.programming-hero.com/api/category/${catId}`;
  fetch(url)
    .then((res) => res.json())
    .then((data) => {
      const clickedCat = data.plants;
      const mainCardDiv = document.getElementById("tree_Cards");
      mainCardDiv.innerHTML = "";
      showCards(clickedCat);
      removeClass();
      const buttonCatagory = document.getElementById(`btn-catagory-${catId}`);
      buttonCatagory.classList.add("activeNow");
    });
};

// remove activeNow class
const removeClass = () => {
  const buttonClass = document.getElementsByClassName("class_active");
  for (btn of buttonClass) {
    btn.classList.remove("activeNow");
  }
};

const allTree = () => {
  const mainCardDiv = document.getElementById("tree_Cards");
  mainCardDiv.innerHTML = "";
  loadCards();
  removeClass();
  const allTreeClass = document.getElementById("allTreeId");
  allTreeClass.classList.add("activeNow");
};

// load All Cards
const loadCards = () => {
  manageSpinnerAll(true);
  const url = "https://openapi.programming-hero.com/api/plants";
  fetch(url)
    .then((res) => res.json())
    .then((data) => {
      const plantData = data.plants;
      showCards(plantData);
    });

  const cart = document.getElementById("carts");
  if (cart.children.length == 0) {
    const totDiv = document.getElementById("total_price");
    totDiv.classList.add("hidden");
  }
};

const showCards = (cardData) => {
  const cardDiv = document.getElementById("tree_Cards");
  for (plants of cardData) {
    const card = document.createElement("div");
    card.innerHTML = `
            <div class="card bg-base-100 shadow-lg h-[500px]">
                <figure class="rounded-lg">
                    <img class="p-5 w-full h-full object-cover" src="${plants.image}"/>
                </figure>
                <div class="card-body">
                    <h2 onclick ="plantDetails(${plants.id})" class="card-title cursor-pointer">${plants.name}</h2>
                    <p>${plants.description}</p>
                    <div class="flex justify-between items-center mb-3">
                        <button class="bg-[#DCFCE7] p-2 rounded-xl text-[#15803D] font-semibold">${plants.category}</button>
                        <h3><i class="fa-solid fa-bangladeshi-taka-sign"></i><span class="font-bold text-[17px]">${plants.price}</span></h3>
                    </div>
                    <div class="card-actions justify-end">
                        <button onclick="loadCart(${plants.id})" class="btn text-white bg-[#15803D] w-full rounded-[300px]">Add to Cart</button>
                    </div>
                </div>
            </div>`;
    cardDiv.appendChild(card);
  }
  manageSpinnerAll(false);
  manageCatagorySpinner(false);

  const cart = document.getElementById("carts");
  if (cart.children.length == 0) {
    const totDiv = document.getElementById("total_price");
    totDiv.classList.add("hidden");
  }
};
loadCards();

//  CART FUNCTIONS 
const loadCart = (cartId) => {
  const url = `https://openapi.programming-hero.com/api/plant/${cartId}`;
  fetch(url)
    .then((res) => res.json())
    .then((data) => {
      const cartData = data.plants;

      const cartdiv = document.getElementById("carts");
      const cartChild = document.createElement("div");
      cartChild.innerHTML = `
        <div class="bg-[#F0FDF4] p-2 flex items-center justify-between w-[95%] m-auto rounded-lg">
            <div>
                <h3 class="font-semibold">${cartData.name}</h3>
                <h4><span><i class="fa-solid fa-bangladeshi-taka-sign"></i></span>${cartData.price} <span> x 1</span></h4>
            </div>
            <i id="${cartData.id}" onclick="removeCart(${cartData.id})" class="fa-solid fa-xmark cursor-pointer"></i>
        </div>`;
      cartdiv.appendChild(cartChild);
      totalCart(cartData.id);
    });
};

const totalCart = (value) => {
  async function getTotal() {
    const res = await fetch(
      `https://openapi.programming-hero.com/api/plant/${value}`
    );
    const data = await res.json();
    const cartValue = data.plants.price;

    const cart = document.getElementById("carts");
    if (cart.children.length > 0) {
      const totDiv = document.getElementById("total_price");
      totDiv.classList.remove("hidden");
    }

    const cartTotalSpan = document.getElementById("cart_span");
    const num = parseInt(cartTotalSpan.innerText);
    cartTotalSpan.innerText = `${num + cartValue}`;

    calculateFinalTotal();
  }
  getTotal();
};

const removeCart = (cartDataId) => {
  const specificCart = document.getElementById(cartDataId);
  specificCart.parentElement.remove();
  minusTotal(cartDataId);
};

const minusTotal = (id) => {
  const url = `https://openapi.programming-hero.com/api/plant/${id}`;
  fetch(url)
    .then((res) => res.json())
    .then((data) => {
      const priceData = data.plants.price;
      const cartSpan = document.getElementById("cart_span");
      const cartInnerText = parseInt(cartSpan.innerText);
      cartSpan.innerText = `${cartInnerText - priceData}`;
      calculateFinalTotal(); //  update totals again
    });
};

// MODAL FUNCTION 
const plantDetails = (details) => {
  const url = `https://openapi.programming-hero.com/api/plant/${details}`;
  fetch(url)
    .then((res) => res.json())
    .then((data) => {
      const modalData = data.plants;
      const modalShow = document.getElementById("my_modal_1");
      const detailsContainer = document.getElementById("modal_Show");
      detailsContainer.innerHTML = `
        <div class="space-y-2">
            <div class="font-bold text-xl"><h2>${modalData.name}</h2></div>
            <div><img class="w-full h-[250px] object-cover" src="${modalData.image}"/></div>
            <div><h3 class="font-bold">Category:</h3><span>${modalData.category}</span></div>
            <div><h3 class="font-bold">Price:<i class="fa-solid fa-bangladeshi-taka-sign"></i></h3>
            <span>${modalData.price}</span></div>
            <div><h3 class="font-bold">Description:</h3><span>${modalData.description}</span></div>
        </div>`;
      modalShow.showModal();
    });
};


////back to top btn

const backToTopBtn = document.getElementById('backToTopBtn');

// Show button when user scrolls down 100px from top
window.addEventListener('scroll', () => {
  if (window.scrollY > 300) {
    backToTopBtn.classList.remove('hidden');
  } else {
    backToTopBtn.classList.add('hidden');
  }
});

// Scroll smoothly back to top when button is clicked
backToTopBtn.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth',
  });
});





// fetching review data and adding

fetch("./reviews.json")
  .then((response) => response.json())
  .then((data) => {
    displayReviews(data.reviews);
  })
  .catch((error) => console.error("Error loading reviews:", error));

function displayReviews(reviews) {
  // console.log(reviews)
  const container = document.getElementById("reviewsData");
  container.innerHTML = "";

  reviews.forEach((review) => {
    const div = document.createElement("div");
    // div.classList.add('review-card');

   div.innerHTML = `
  <div class="card bg-base-100 shadow-lg w-64 min-h-[220px] flex flex-col justify-between p-4 rounded-md snap-start">
    <div>
      <i class="fa-solid fa-user-tie text-2xl text-[#14532D] mb-2"></i>

      <h2 class="card-title text-lg font-semibold mb-2">${review.user}</h2>
      <h3 class="text-sm text-black text-left  mb-3 italic">${review.plantName}</h3>
      <div class="flex mb-3">
        <i class="fa-solid fa-star text-yellow-400"></i>
        <i class="fa-solid fa-star text-yellow-400"></i>
        <i class="fa-solid fa-star text-yellow-400"></i>
        <i class="fa-solid fa-star text-yellow-400"></i>
        <i class="fa-solid fa-star text-yellow-400"></i>
      </div>
      <p class="text-left text-sm text-gray-800">${review.comment}</p>
    </div>
  </div>`;


    container.appendChild(div);
  });
}


