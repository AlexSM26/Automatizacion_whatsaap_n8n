const leadForm = document.getElementById('leadForm');
const submitBtn = document.getElementById('submitBtn');

leadForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  const formData = new FormData(leadForm);
  const payload = Object.fromEntries(formData.entries());

  if (!payload.product_id) {
    payload.product_id = null;
  }

  try {
    submitBtn.disabled = true;
    submitBtn.textContent = 'Enviando...';

    const data = await request('/leads', {
      method: 'POST',
      body: JSON.stringify(payload),
    });

    showFormMessage(data.message, 'success');
    leadForm.reset();
  } catch (error) {
    showFormMessage(error.message, 'error');
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = 'Obtener información';
  }
});
