const checkout = document.getElementById("checkout");

checkout.addEventListener("click", (e) => {
  runForm();
  cancelFrom();
});

function runForm() {
  const overlay = document.createElement("div");
  overlay.className = "b-overlay";
  document.body.appendChild(overlay);

  const form = document.createElement("form");
  form.id = "checkout-form";
  form.setAttribute("method", "post");

  form.appendChild(createInput("email", "email"));
  form.appendChild(createInput("name", "text"));
  form.appendChild(createInput("address", "text"));
  form.appendChild(createInput("phone", "text"));

  const controlDiv = document.createElement("div");
  controlDiv.className = "control";

  const placeOrder = document.createElement("button");
  const placeOrderTxt = document.createTextNode("place order");
  placeOrder.appendChild(placeOrderTxt);
  placeOrder.className = "place-order";
  placeOrder.type = "submit";

  const cancel = document.createElement("button");
  const cancelTxt = document.createTextNode("cancel");
  cancel.appendChild(cancelTxt);
  cancel.className = "cancel";

  controlDiv.appendChild(placeOrder);
  controlDiv.appendChild(cancel);

  form.appendChild(controlDiv);

  document.body.appendChild(form);
}

function cancelFrom() {
  document
    .querySelector("form .control .cancel")
    .addEventListener("click", (e) => {
      document.querySelector(".b-overlay").remove();
      document.getElementById("checkout-form").remove();
    });
}
function createInput(nameInput, typeInput) {
  const div = document.createElement("div");
  const label = document.createElement("label");
  const labelTxt = document.createTextNode(nameInput);
  label.appendChild(labelTxt);
  label.setAttribute("for", nameInput);

  const input = document.createElement("input");
  input.type = typeInput;
  input.name = nameInput;
  input.id = nameInput;
  input.required = true;
  input.placeholder = `Enter Your ${nameInput}`;

  div.appendChild(label);
  div.appendChild(input);
  return div;
}
