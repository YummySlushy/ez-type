// Replace this with your Stripe Payment Link, for example:
// https://buy.stripe.com/your-payment-link
const STRIPE_PAYMENT_LINK = "";

const dialog = document.querySelector("#checkout-dialog");
const checkoutLink = document.querySelector("#checkout-link");

for (const button of document.querySelectorAll(".buy-button")) {
  button.addEventListener("click", () => dialog.showModal());
}

document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());

dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

checkoutLink.addEventListener("click", (event) => {
  if (!STRIPE_PAYMENT_LINK) {
    event.preventDefault();
    alert("Add your Stripe Payment Link to script.js before publishing a checkout.");
  }
});

if (STRIPE_PAYMENT_LINK) {
  checkoutLink.href = STRIPE_PAYMENT_LINK;
}

document.querySelector("#year").textContent = new Date().getFullYear();
