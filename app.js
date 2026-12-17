const products = [
  { name: "Ceramic mug", price: 18 },
  { name: "Linen tote", price: 32 },
  { name: "Desk lamp", price: 64 },
  { name: "Notebook", price: 12 },
];

document.getElementById("products").innerHTML = products
  .map(p => `<div class="card"><h2>${p.name}</h2><div class="price">$${p.price}</div></div>`)
  .join("");
