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
/* Order Summary Section Styling */
#order-items,
#order-total,
#place-order-btn,
#order-status {
  max-width: 680px;
  margin-left: auto;
  margin-right: auto;
}

#order-items {
  list-style: none;
  padding: 1rem 1.25rem;
  margin-top: 1rem;
  background-color: #f7f9f7;
  border: 1px solid #d6e0d7;
  border-radius: 10px;
}

#order-items li {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.75rem;
  padding: 0.65rem 0;
  border-bottom: 1px solid #e4ebe5;
  font-size: 1rem;
}

#order-items li:last-child {
  border-bottom: none;
}

#order-items button {
  padding: 0.35rem 0.75rem;
  border: 1px solid #c94a4a;
  background-color: transparent;
  color: #c94a4a;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.875rem;
}

#order-items button:hover {
  background-color: #c94a4a;
  color: #ffffff;
}

#order-total {
  margin-top: 1rem;
  font-size: 1.2rem;
  font-weight: 700;
}

#place-order-btn {
  display: block;
  margin-top: 0.85rem;
  padding: 0.7rem 1.4rem;
  background-color: #2f5d3a;
  color: #ffffff;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  cursor: pointer;
}

#place-order-btn:hover {
  background-color: #24482c;
}

#order-status {
  margin-top: 0.75rem;
  font-size: 0.95rem;
  font-weight: 600;
  color: #2f5d3a;
}
