// ==========================
// CART COUNTER
// ==========================

let cartCount = 0;

const cart = document.getElementById("cart-count");

const addButtons = document.querySelectorAll(".price button");

addButtons.forEach(button => {

    button.addEventListener("click", () => {

        cartCount++;

        cart.innerText = cartCount;

        alert("Item Added to Cart!");

    });

});


// ==========================
// SEARCH FOOD
// ==========================

const searchInput = document.querySelector(".search-box input");

const foodCards = document.querySelectorAll(".food-card");

searchInput.addEventListener("keyup", () => {

    let value = searchInput.value.toLowerCase();

    foodCards.forEach(card => {

        let foodName = card.querySelector("h3").innerText.toLowerCase();

        if(foodName.includes(value)){

            card.style.display = "block";

        }else{

            card.style.display = "none";

        }

    });

});


// ==========================
// ORDER NOW BUTTON
// ==========================

const orderBtn = document.querySelector(".order-btn");

orderBtn.addEventListener("click", () => {

    document.querySelector(".popular").scrollIntoView({

        behavior:"smooth"

    });

});


// ==========================
// EXPLORE MENU BUTTON
// ==========================

const menuBtn = document.querySelector(".menu-btn");

menuBtn.addEventListener("click", () => {

    document.querySelector(".categories").scrollIntoView({

        behavior:"smooth"

    });

});


// ==========================
// LOGIN BUTTON
// ==========================

const loginBtn = document.querySelector(".login-btn");

loginBtn.addEventListener("click", () => {

    alert("Login Page Coming Soon!");

});


// ==========================
// OFFER BUTTON
// ==========================

const offerBtn = document.querySelector(".offer button");

offerBtn.addEventListener("click", () => {

    alert("🎉 Congratulations!\nYou got 40% OFF.");

});


// ==========================
// NAVBAR ACTIVE LINK
// ==========================

const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(link => {

    link.addEventListener("click", function(){

        navLinks.forEach(item => item.classList.remove("active"));

        this.classList.add("active");

    });

});


// ==========================
// RESTAURANT CARD CLICK
// ==========================

const restaurantCards = document.querySelectorAll(".restaurant-card");

restaurantCards.forEach(card => {

    card.addEventListener("click", () => {

        alert("Restaurant Details Coming Soon!");

    });

});