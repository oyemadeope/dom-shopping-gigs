const totalElement = document.querySelector('.total');
const products = document.querySelectorAll('.list-products .card');

function getUnitPrice(card) {
  const price = card.querySelector('.unit-price').textContent.match(/[\d.]+/);
  return price ? parseFloat(price[0]) : 0;
}

function getQuantity(card) {
  const quantity = parseInt(card.querySelector('.quantity').textContent, 10);
  return Number.isNaN(quantity) ? 0 : quantity;
}

function updateTotal() {
  const total = Array.from(document.querySelectorAll('.list-products .card')).reduce(
    (sum, card) => sum + getUnitPrice(card) * getQuantity(card),
    0
  );

  totalElement.textContent = total + ' $';
}

products.forEach((card) => {
  const quantityElement = card.querySelector('.quantity');
  const plusButton = card.querySelector('.fa-plus-circle');
  const minusButton = card.querySelector('.fa-minus-circle');
  const deleteButton = card.querySelector('.fa-trash-alt');
  const likeButton = card.querySelector('.fa-heart');

  plusButton.addEventListener('click', () => {
    quantityElement.textContent = getQuantity(card) + 1;
    updateTotal();
  });

  minusButton.addEventListener('click', () => {
    if (getQuantity(card) > 0) {
      quantityElement.textContent = getQuantity(card) - 1;
      updateTotal();
    }
  });

  deleteButton.addEventListener('click', () => {
    const item = card.parentElement.classList.contains('card-body')
      ? card.parentElement
      : card;

    item.remove();
    updateTotal();
  });

  likeButton.addEventListener('click', () => {
    likeButton.style.color = likeButton.style.color === 'red' ? 'black' : 'red';
  });
});

updateTotal();
