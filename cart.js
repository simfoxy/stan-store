var Cart = (function () {
  var STORAGE_KEY = "all-lies-cart";

  function getItems() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch (e) {
      return [];
    }
  }

  function saveItems(items) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    renderCount();
  }

  function addItem(item) {
    var items = getItems();
    var existing = items.find(function (i) {
      return i.id === item.id && i.size === item.size;
    });
    if (existing) {
      existing.qty += item.qty || 1;
    } else {
      items.push({
        id: item.id,
        name: item.name,
        price: item.price,
        size: item.size,
        qty: item.qty || 1
      });
    }
    saveItems(items);
    renderDrawer();
  }

  function removeItem(index) {
    var items = getItems();
    items.splice(index, 1);
    saveItems(items);
    renderDrawer();
  }

  function updateQty(index, qty) {
    var items = getItems();
    if (!items[index]) return;
    if (qty <= 0) {
      items.splice(index, 1);
    } else {
      items[index].qty = qty;
    }
    saveItems(items);
    renderDrawer();
  }

  function getCount() {
    return getItems().reduce(function (sum, i) {
      return sum + i.qty;
    }, 0);
  }

  function getSubtotal() {
    return getItems().reduce(function (sum, i) {
      return sum + i.qty * i.price;
    }, 0);
  }

  function renderCount() {
    var count = getCount();
    document.querySelectorAll(".cart-count").forEach(function (el) {
      el.textContent = String(count);
    });
    document.querySelectorAll(".cart-action").forEach(function (el) {
      el.setAttribute("aria-label", "Cart, " + count + " item" + (count === 1 ? "" : "s"));
    });
  }

  function renderDrawer() {
    var body = document.getElementById("cart-drawer-body");
    var footer = document.getElementById("cart-drawer-footer");
    if (!body || !footer) return;

    var items = getItems();

    if (items.length === 0) {
      body.innerHTML =
        '<div class="cart-empty">' +
        "<p>Your cart is empty.</p>" +
        '<a class="btn btn-dark" href="shop.html">Continue Shopping</a>' +
        "</div>";
      footer.innerHTML = "";
      footer.hidden = true;
      return;
    }

    footer.hidden = false;

    body.innerHTML = items
      .map(function (item, index) {
        return (
          '<div class="cart-line">' +
          '<div class="cart-line-media" aria-hidden="true"></div>' +
          '<div class="cart-line-info">' +
          '<p class="cart-line-name">' + item.name + "</p>" +
          '<p class="cart-line-size">Size: ' + item.size + "</p>" +
          '<div class="cart-line-qty">' +
          '<button type="button" class="qty-btn" data-action="dec" data-index="' + index + '" aria-label="Decrease quantity">-</button>' +
          '<span class="qty-value">' + item.qty + "</span>" +
          '<button type="button" class="qty-btn" data-action="inc" data-index="' + index + '" aria-label="Increase quantity">+</button>' +
          "</div>" +
          "</div>" +
          '<div class="cart-line-end">' +
          '<p class="cart-line-price">$' + (item.price * item.qty) + "</p>" +
          '<button type="button" class="cart-line-remove" data-index="' + index + '" aria-label="Remove ' + item.name + '">Remove</button>' +
          "</div>" +
          "</div>"
        );
      })
      .join("");

    footer.innerHTML =
      '<div class="cart-subtotal"><span>Subtotal</span><span>$' + getSubtotal() + "</span></div>" +
      '<button type="button" class="btn btn-dark cart-checkout">Checkout</button>';

    body.querySelectorAll(".qty-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var index = Number(btn.dataset.index);
        var current = getItems()[index];
        if (!current) return;
        var qty = current.qty + (btn.dataset.action === "inc" ? 1 : -1);
        updateQty(index, qty);
      });
    });

    body.querySelectorAll(".cart-line-remove").forEach(function (btn) {
      btn.addEventListener("click", function () {
        removeItem(Number(btn.dataset.index));
      });
    });
  }

  function openDrawer() {
    var drawer = document.getElementById("cart-drawer");
    if (!drawer) return;
    renderDrawer();
    drawer.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeDrawer() {
    var drawer = document.getElementById("cart-drawer");
    if (!drawer) return;
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function init() {
    renderCount();

    document.querySelectorAll(".cart-action").forEach(function (el) {
      el.addEventListener("click", function (e) {
        e.preventDefault();
        openDrawer();
      });
    });

    var closeBtn = document.getElementById("cart-drawer-close");
    if (closeBtn) closeBtn.addEventListener("click", closeDrawer);

    var overlay = document.getElementById("cart-drawer-overlay");
    if (overlay) overlay.addEventListener("click", closeDrawer);

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeDrawer();
    });
  }

  document.addEventListener("DOMContentLoaded", init);

  return {
    addItem: addItem,
    getCount: getCount,
    getSubtotal: getSubtotal,
    openDrawer: openDrawer,
    closeDrawer: closeDrawer,
    renderCount: renderCount
  };
})();
