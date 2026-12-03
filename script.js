// Menu data typed from the café's printed menu: "Item|price"
var MENU = {
  "Drinks": [
    ["Beverage Bliss", "Hot Tea|30;Coffee|50;Cold Coffee|100;Lemon Tea|30;Elaichi Tea|30;Ginger Tea|30;Fresh Lime Soda|80;Masala Soda|100;Masala Cold Drink|100;Jaljeera Blast|80"],
    ["Shake It Up!", "Chocolate Shake|120;Oreo Overload|140;Kit-Kat Shake|140;Mango Shake|150;Banana Shake|120;Vanilla Shake|120;Butterscotch Shake|150"],
    ["Mocktail Mania", "Virgin Mojito|100;Blue Lagoon|120;Pineapple Punch|110;Watermelon Wave|120"]
  ],
  "Pasta and Pizza": [
    ["Pastalicious", "White Sauce Pasta|180;Red Sauce Pasta|180;Mix Sauce Pasta|180;Macaroni Cheese Pasta|200"],
    ["Pizza Parade", "Cheezy Classic|150;Corn Pizza|180;Onion Capsicum Pizza|180;Veg Loaded Pizza|250;Paneer Cheese Pizza|190;Mexican Pizza|240"]
  ],
  "Sandwiches and Burgers": [
    ["Sassy Sandwiches", "Veg Sandwich|100;Veg Cheese Sandwich|130;Corn Cheese Sandwich|130;Cheese Chutney Sandwich|120;Chocolate Nutella|120;Paneer Cheese Sandwich|150;Pasta Sandwich|150;Club Classic (Non-Grilled)|80"],
    ["Burger Delight", "Aloo Tikki Burger|80;Paneer Burger|120;Veg Cheese Burger|130"]
  ],
  "Maggi, Fries and Bites": [
    ["Maggi Mania", "Simple Maggi|50;Veg Maggi|100;Masala Maggi|120;Cheese Veg Maggi|130;Corn Cheese Maggi|150;Peri Peri Punch|120;Paneer Maggi|150;Schezwan Maggi|120"],
    ["Fantastic Fries", "Classic Fries|90;Masala Masti Fries|120;Peri Peri Fire|140;Cheezy Blaze Fries|160"],
    ["Small Bites, Big Taste", "Crispy Corn|170;Veg Cutlets (5 pcs)|120;Sweet Corn|150;Veg Roll|160"]
  ],
  "Chinese and Rice": [
    ["Chinese Charm", "Street Style Hakka|140;Garlic Zing Noodles|160;Veg Schezwan Noodles|170;Chinese Bhel|170;Honey Chilli Potato|170;Crispy Corn Chilli|180;Baby Corn Chilli|180;Mushroom Chilli|180;Paneer Chilli (Dry/Gravy)|180;Manchurian (Dry/Gravy)|170"],
    ["Fried Rice Bowl", "Veg Fried Rice|140;Veg Schezwan Rice|160;Paneer Fried Rice|200"],
    ["Healthy Soups", "Manchow Soup|120;Sweet Corn Soup|120"]
  ],
  "Combos": [
    ["Combos", "Combo 1: Veg Pizza + Coke|199;Combo 2: Corn Cheese Sandwich + Coffee|159;Combo 3: Veg Maggi + Tea|99;Combo 4: Veg Pizza + Coke + Classic Fries|249;Combo 5: Paneer Chilli + Veg Noodles + Coke|299;Combo 6: Manchurian + Veg Fried Rice + Coke|299"]
  ]
};
var BEST = ["Cold Coffee", "White Sauce Pasta"];

var PHOTOS = [
  ["seating", "Seating area with cushioned chairs and hanging plants"],
  ["counter", "Counter with a cake display and the Gogi sign"],
  ["interior", "Café interior with wooden slat walls and warm lights"],
  ["pizza", "A pizza and a cup of tea on a café table"],
  ["books", "Bookshelf, plant and a guitar in the café"],
  ["decal", "Window decal reading The secret ingredient is always love"],
  ["sandwich", "Grilled sandwiches with chutney and two cups of soup"],
  ["sign", "The glowing Gogi sign on a wooden wall"]
];

// ---- Menu tabs ----
var tabsEl = document.getElementById("tabs");
var panel = document.getElementById("menu-panel");

function showCategory(name) {
  Array.prototype.forEach.call(tabsEl.children, function (b) {
    b.setAttribute("aria-selected", b.textContent === name ? "true" : "false");
  });
  panel.innerHTML = "";
  MENU[name].forEach(function (cat) {
    var box = document.createElement("div");
    box.className = "cat";
    var h = document.createElement("h3");
    h.textContent = cat[0];
    var ul = document.createElement("ul");
    cat[1].split(";").forEach(function (entry) {
      var parts = entry.split("|");
      var li = document.createElement("li");
      var label = document.createElement("span");
      label.textContent = parts[0];
      if (BEST.indexOf(parts[0]) !== -1) {
        var tag = document.createElement("span");
        tag.className = "tag";
        tag.textContent = "Best seller";
        label.appendChild(tag);
      }
      var price = document.createElement("span");
      price.className = "price";
      price.textContent = "₹" + parts[1];
      li.appendChild(label);
      li.appendChild(price);
      ul.appendChild(li);
    });
    box.appendChild(h);
    box.appendChild(ul);
    panel.appendChild(box);
  });
}

Object.keys(MENU).forEach(function (name) {
  var b = document.createElement("button");
  b.className = "tab";
  b.setAttribute("role", "tab");
  b.textContent = name;
  b.addEventListener("click", function () { showCategory(name); });
  tabsEl.appendChild(b);
});
showCategory("Drinks");

// ---- Gallery and lightbox ----
var grid = document.getElementById("gallery-grid");
var box = document.getElementById("lightbox");
var boxImg = document.getElementById("lightbox-img");

PHOTOS.forEach(function (p) {
  var btn = document.createElement("button");
  btn.setAttribute("aria-label", "View larger: " + p[1]);
  var img = document.createElement("img");
  img.src = "images/" + p[0] + ".jpg";
  img.alt = p[1];
  img.loading = "lazy";
  btn.appendChild(img);
  btn.addEventListener("click", function () {
    boxImg.src = img.src;
    boxImg.alt = p[1];
    box.showModal();
  });
  grid.appendChild(btn);
});
document.getElementById("lightbox-close").addEventListener("click", function () { box.close(); });
box.addEventListener("click", function (e) { if (e.target === box) { box.close(); } });

// ---- Mobile navigation ----
var toggle = document.querySelector(".nav-toggle");
var nav = document.getElementById("nav");
toggle.addEventListener("click", function () {
  var open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", open ? "true" : "false");
});
nav.addEventListener("click", function (e) {
  if (e.target.tagName === "A") { nav.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); }
});
