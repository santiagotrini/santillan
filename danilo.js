let cart  = JSON.parse(localStorage.getItem('cart')) || [];
updateTotalItems();

const url = 'https://danilo.com/findlay';

fetch(url)
  .then(res => res.json())
  .then(data => {
    let container = document.querySelector('.container');
    for (let product of data) {
      let { nombre, precio, img } = product;
      let imgElement = document.createElement('img');
      let h2   = document.createElement('h2');
      let p    = document.createElement('p');
      let card = document.createElement('div');
      imgElement.src = img;
      h2.textContent = nombre;
      p.textContent  = '$ ' + precio;
      card.append(imgElement, h2, p);
      card.classList.add('productCard');
      card.onclick = handleClick;
      container.append(card);
    }
  })
  .catch(err => console.error(err));

function handleClick(event) {
  let card = event.currentTarget;
  let productName = card.children[1].textContent;
  let found = false; 
  for (let product of cart) {
    if (product.nombre == productName) {
      product.qty += 1;
      found = true;
    } 
  }
  if (!found) 
    cart.push({ nombre: productName, qty: 1 });
  updateTotalItems();
  localStorage.setItem('cart', JSON.stringify(cart));
}

function updateTotalItems() {
  let total = 0;
  for (let product of cart) {
    total += product.qty;
  }
  document.querySelector('#total-items').textContent = total;
}
