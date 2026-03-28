# Workflows incluidos

## 1) `lead-to-whatsapp.json`
Recibe el lead desde el backend mediante un Webhook, construye un mensaje inicial y lo envía por WhatsApp.

## 2) `inbound-whatsapp-ai.json`
Escucha mensajes entrantes de WhatsApp, registra el mensaje, usa un agente de IA para interpretar la intención y consulta el backend cuando el cliente pregunta por stock.

## Antes de importar
- Crea las credenciales de WhatsApp Business Cloud en n8n.
- Reemplaza `REPLACE_WITH_CREDENTIAL_ID` por la credencial real o selecciónala manualmente dentro de n8n.
- Configura las URLs del backend según tu entorno local o productivo.
- Si usas OpenAI o un modelo externo, conecta el modelo al nodo `AI Agent`.

## Recomendación práctica
Primero prueba `lead-to-whatsapp.json`, porque es el flujo más simple. Luego, cuando ya veas mensajes saliendo correctamente, activas `inbound-whatsapp-ai.json` para responder consultas del cliente.
