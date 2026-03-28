# Proyecto base: Landing + Node.js + MySQL + n8n + WhatsApp + IA

Este proyecto está pensado como una base profesional y modular para una tienda de tennis o ropa que necesita:

- mostrar productos en una landing page
- recibir leads mediante un formulario
- guardar los datos en MySQL
- disparar una automatización en n8n
- enviar un primer mensaje por WhatsApp
- responder consultas de stock con IA sin inventar inventario

---

## Arquitectura

```text
Frontend (landing page)
      |
      | POST /api/leads
      v
Backend Express
      |--- guarda lead en MySQL
      |--- envía webhook a n8n
      |
      +--- expone endpoint interno para stock
                |
                v
              n8n
      |--- envía WhatsApp inicial
      |--- recibe mensajes entrantes
      |--- usa IA para interpretar intención
      |--- consulta backend si pregunta por stock
                |
                v
          WhatsApp del cliente
```

---

## Estructura

```text
proyecto-n8n-whatsapp/
├── backend/
├── frontend/
├── database/
└── n8n/
```

### Backend
Arquitectura en capas:
- `routes/`: define endpoints
- `controllers/`: maneja request/response
- `services/`: lógica del negocio
- `models/`: acceso a base de datos
- `validators/`: validación de datos
- `middlewares/`: manejo de errores y validación

### Frontend
Landing estática con JavaScript modular:
- `api.js`: helper para consumir la API
- `ui.js`: utilidades visuales
- `products.js`: carga y renderiza productos
- `form.js`: envía el formulario

### Base de datos
- `schema.sql`: crea tablas y carga productos de ejemplo

### n8n
- `lead-to-whatsapp.json`: flujo inicial para el primer mensaje
- `inbound-whatsapp-ai.json`: flujo conversacional con IA + consulta de stock

---

## Cómo levantar el backend

### 1. Crear la base de datos
Importa `database/schema.sql` en MySQL.

### 2. Configurar variables
Copia `.env.example` a `.env` dentro de `backend/`.

### 3. Instalar dependencias
```bash
cd backend
npm install
```

### 4. Ejecutar
```bash
npm run dev
```

Servidor esperado:
```text
http://localhost:3000
```

---

## Cómo levantar el frontend
Puedes abrir `frontend/index.html` directamente con Live Server en VS Code.

Asegúrate de que en `frontend/js/api.js` la URL del backend sea correcta:

```js
const API_CONFIG = {
  baseUrl: 'http://localhost:3000/api',
};
```

---

## Endpoints principales

### Salud
- `GET /api/health`

### Categorías
- `GET /api/categories`

### Productos
- `GET /api/products`
- `GET /api/products?featured=true`
- `GET /api/products/:id`
- `POST /api/products`
- `PUT /api/products/:id`
- `DELETE /api/products/:id`

### Leads
- `POST /api/leads`
- `GET /api/leads`
- `GET /api/leads/:id`

### Webhooks internos para n8n
- `POST /api/webhooks/n8n/stock`
- `POST /api/webhooks/n8n/whatsapp-log`

---

## Flujo recomendado de implementación

### Fase 1
- levantar MySQL
- correr backend
- abrir landing
- probar `GET /api/products`
- enviar formulario

### Fase 2
- levantar n8n
- importar `lead-to-whatsapp.json`
- configurar credenciales de WhatsApp
- agregar la URL del webhook en `.env`
- confirmar que el lead dispara el mensaje inicial

### Fase 3
- importar `inbound-whatsapp-ai.json`
- conectar modelo de IA
- probar consulta de stock por WhatsApp

---

## Decisiones técnicas del proyecto

### 1. Se separó WhatsApp del backend
El backend no envía directamente la lógica conversacional. Solo guarda datos y dispara un webhook a n8n. Esto evita mezclar negocio con automatización y facilita cambios futuros.

### 2. La IA no consulta la base de datos por su cuenta
La IA interpreta la intención, pero el stock real sale del backend. Así se reduce el riesgo de respuestas inventadas o inconsistentes.

### 3. El frontend se dejó en HTML/CSS/JS modular
Para este MVP, usar frontend estático es más rápido, claro y suficiente. Luego puedes migrarlo a React si conviertes el proyecto en e-commerce más grande.

### 4. Se usó MySQL
Es una opción sólida, conocida y muy apropiada para inventario, leads y consultas relacionales simples.

### 5. Se organizó por capas
La estructura modular hace que el proyecto sea más mantenible, escalable y fácil de defender en una presentación o proyecto universitario.

---

## Siguiente mejora recomendada
Después de validar este MVP, el paso natural es crear un pequeño panel administrativo para:

- ver leads
- editar stock
- activar o desactivar productos destacados
- revisar métricas de consultas por WhatsApp

