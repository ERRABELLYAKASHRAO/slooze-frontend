let products = [
  { id: "p1", name: "Wheat", category: "Grains", qty: 120, price: 20 },
  { id: "p2", name: "Rice", category: "Grains", qty: 200, price: 45 },
  { id: "p3", name: "Sugar", category: "Sweeteners", qty: 75, price: 35 },
];

export function getProducts() {
  return new Promise((resolve) => {
    setTimeout(() => resolve([...products]), 300);
  });
}

export function getProductById(id) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(products.find((p) => p.id === id) || null);
    }, 200);
  });
}

export function addProduct(data) {
  return new Promise((resolve) => {
    const id = "p" + Math.random().toString(36).substr(2, 5);
    const newProduct = { id, ...data };
    products.push(newProduct);
    setTimeout(() => resolve(newProduct), 200);
  });
}

export function updateProduct(id, data) {
  return new Promise((resolve) => {
    const index = products.findIndex((p) => p.id === id);
    if (index !== -1) {
      products[index] = { ...products[index], ...data };
      setTimeout(() => resolve(products[index]), 200);
    } else {
      resolve(null);
    }
  });
}
