(function () {
  "use strict";

  var params = new URLSearchParams(window.location.search);
  var requestedId = params.get("id") || (PRODUCTS[0] && PRODUCTS[0].id);
  var product = PRODUCTS.find(function (p) {
    return p.id === requestedId;
  }) || PRODUCTS[0];

  document.title = product.name + " — ALL LIES";

  document.getElementById("product-tag").textContent = product.tag;
  document.getElementById("product-title").textContent = product.name;
  document.getElementById("product-price").textContent = "$" + product.price;
  document.getElementById("product-color-line").textContent = "Color: " + product.color;

  var galleryPhoto = document.getElementById("gallery-photo");
  document.querySelectorAll(".gallery-thumb").forEach(function (thumb) {
    thumb.addEventListener("click", function () {
      document.querySelectorAll(".gallery-thumb").forEach(function (t) {
        t.classList.remove("is-active");
      });
      thumb.classList.add("is-active");
      galleryPhoto.textContent = thumb.dataset.view === "back" ? "Back" : "Front";
    });
  });

  var sizeOptions = document.querySelectorAll(".size-option");
  var sizeNote = document.getElementById("size-selected-note");

  function selectSize(size, updateUrl) {
    sizeOptions.forEach(function (btn) {
      var isMatch = btn.dataset.size === size;
      btn.classList.toggle("is-selected", isMatch);
      btn.setAttribute("aria-pressed", String(isMatch));
    });
    sizeNote.textContent = size ? "Selected: " + size : "";

    if (updateUrl) {
      var url = new URL(window.location.href);
      url.searchParams.set("id", product.id);
      url.searchParams.set("size", size);
      history.replaceState(null, "", url);
    }
  }

  sizeOptions.forEach(function (btn) {
    btn.addEventListener("click", function () {
      selectSize(btn.dataset.size, true);
    });
  });

  var requestedSize = params.get("size");
  if (requestedSize) {
    selectSize(requestedSize.toUpperCase(), false);
  }

  var addToBagBtn = document.getElementById("add-to-bag");
  var viewCartBtn = document.getElementById("view-cart-btn");

  viewCartBtn.addEventListener("click", function () {
    Cart.openDrawer();
  });

  addToBagBtn.addEventListener("click", function () {
    var selected = document.querySelector(".size-option.is-selected");
    if (!selected) {
      sizeNote.textContent = "Please select a size first.";
      return;
    }
    Cart.addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      size: selected.dataset.size,
      qty: 1
    });
    addToBagBtn.hidden = true;
    viewCartBtn.hidden = false;
    addToBagBtn.textContent = "Added";
    setTimeout(function () {
      addToBagBtn.textContent = "Add Item";
    }, 1500);
  });

  var relatedGrid = document.getElementById("related-grid");
  var related = PRODUCTS.filter(function (p) {
    return p.id !== product.id;
  }).slice(0, 4);

  related.forEach(function (p) {
    var li = document.createElement("li");
    li.innerHTML =
      '<a class="related-tile" href="product.html?id=' + p.id + '">' +
      '<div class="placeholder-tag" aria-hidden="true"></div>' +
      '<span class="related-tile-label">' + p.name.replace(" Tee", "") + "</span>" +
      "</a>";
    relatedGrid.appendChild(li);
  });
})();
