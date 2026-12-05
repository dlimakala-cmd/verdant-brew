const order = [];
const orderItemsEl = document.getElementById("order-items");
const orderTotalEl = document.getElementById("order-total");
const placeOrderBtn = document.getElementById("place-order-btn");
const orderStatusEl = document.getElementById("order-status");

function renderOrder() {
  orderItemsEl.innerHTML = "";
  let total = 0;

  order.forEach((item, index) => {
    total += item.price * item.qty;
    const li = document.createElement("li");
    li.textContent = `${item.name} × ${item.qty} — $${(item.price * item.qty).toFixed(2)} `;

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.textContent = "Remove";
    removeBtn.addEventListener("click", () => {
      order.splice(index, 1);
      renderOrder();
    });

    li.appendChild(removeBtn);
    orderItemsEl.appendChild(li);
  });

  orderTotalEl.textContent = total.toFixed(2);
}

document.querySelectorAll(".add-to-order").forEach((btn) => {
  btn.addEventListener("click", () => {
    const name = btn.dataset.name;
    const price = parseFloat(btn.dataset.price);
    const existing = order.find((item) => item.name === name);

    if (existing) {
      existing.qty += 1;
    } else {
      order.push({ name, price, qty: 1 });
    }

    orderStatusEl.textContent = "";
    renderOrder();
  });
});

placeOrderBtn.addEventListener("click", () => {
  if (order.length === 0) {
    orderStatusEl.textContent = "Your order is empty.";
    return;
  }
 orderStatusEl.textContent = 'Order confirmed! Total: $${orderTotalEl.textContent}';
  order.length = 0;
  renderOrder();
});

