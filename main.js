let productos = [
  {nombre: 'Telefono', precio: 65000, stock: true },
  {nombre: 'Manzanas', precio: 5000, stock: false },
  {nombre: 'Bicicleta', precio: 265000, stock: true },
  {nombre: 'Pelopincho', precio: 165000, stock: true }
];

let productosFiltrados = [];

for (let producto of productos) {
  if (producto.stock) {
    producto.precio *= 0.9;
    productosFiltrados.push(producto);
  }
}

let div = document.querySelector('#app');
let ul = document.createElement('ul');
for (let producto of productosFiltrados) {
  let li = document.createElement('li');
  li.textContent = `Nombre: ${producto.nombre}, precio: \$ ${producto.precio}`;
  ul.append(li);
  if (producto.precio > 50000) 
    li.classList.add('destacado');
  li.onclick = event => event.target.remove(); 
}
div.append(ul);
