const productGrid = document.getElementById('productGrid');
const reloadProductsBtn = document.getElementById('reloadProductsBtn');

const getStockClass = (stock) => (stock > 5 ? 'stock-ok' : 'stock-low');
const getStockLabel = (stock) => (stock > 5 ? `Stock: ${stock}` : `Pocas unidades: ${stock}`);

const renderProducts = (products) => {
  if (!products.length) {
    productGrid.innerHTML = '<div class="product-empty">No hay productos disponibles en este momento.</div>';
    return;
  }

  productGrid.innerHTML = products.map((product) => `
    <article class="product-card">
      <img class="product-image" src="${product.image_url || 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80'}" alt="${product.name}" />
      <div class="product-body">
        <small>${product.category || 'General'}</small>
        <h3>${product.name}</h3>
        <p>${product.description || 'Producto destacado del catálogo.'}</p>
        <div class="product-meta">
          <span class="product-price">${formatCurrency(product.price)}</span>
          <span class="stock-pill ${getStockClass(product.stock)}">${getStockLabel(product.stock)}</span>
        </div>
        <button class="btn btn-primary" onclick="setProductIdInForm(${product.id})">Obtener información</button>
      </div>
    </article>
  `).join('');
};

const loadProducts = async () => {
  try {
    reloadProductsBtn.disabled = true;
    reloadProductsBtn.textContent = 'Cargando...';

    const data = await request('/products?featured=true');
    renderProducts(data.products);
  } catch (error) {
    productGrid.innerHTML = `<div class="product-empty">${error.message}</div>`;
  } finally {
    reloadProductsBtn.disabled = false;
    reloadProductsBtn.textContent = 'Actualizar catálogo';
  }
};

reloadProductsBtn.addEventListener('click', loadProducts);
loadProducts();
