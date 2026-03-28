const formatCurrency = (value) => {
  return new Intl.NumberFormat('es-CR', {
    style: 'currency',
    currency: 'CRC',
    maximumFractionDigits: 0,
  }).format(Number(value));
};

const showFormMessage = (message, type = 'success') => {
  const formMessage = document.getElementById('formMessage');
  formMessage.textContent = message;
  formMessage.className = `form-message ${type === 'success' ? 'text-success' : 'text-error'}`;
};

const setProductIdInForm = (productId) => {
  const productInput = document.getElementById('product_id');
  productInput.value = productId;
  document.getElementById('contacto').scrollIntoView({ behavior: 'smooth' });
};
