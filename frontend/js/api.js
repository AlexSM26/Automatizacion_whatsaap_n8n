const API_CONFIG = {
  baseUrl: 'http://localhost:3000/api',
};

const request = async (endpoint, options = {}) => {
  const response = await fetch(`${API_CONFIG.baseUrl}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Error en la solicitud');
  }

  return data;
};
