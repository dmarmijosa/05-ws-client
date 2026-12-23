# WebSocket Client

![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)
![Socket.IO Client](https://img.shields.io/badge/Socket.IO_Client-4-010101?logo=socketdotio&logoColor=white)

Ejercicio de cliente Socket.IO escrito en TypeScript. Incluye una interfaz para proporcionar un token de prueba, mostrar el estado de conexión, listar clientes y enviar/recibir mensajes. El servidor no forma parte de este repositorio; el cliente está configurado para `localhost:3000` y eventos específicos en `src/socket-client.ts`.

## Desarrollo local

```bash
npm ci
npm run dev
```

`npm run build` comprueba TypeScript y genera la compilación. Se necesita un servidor local compatible para probar el intercambio de mensajes. No se ha validado esa integración aquí. Es un ejercicio local, no una aplicación preparada para exponer en una red pública: se deben revisar la conexión, autenticación y representación de mensajes antes de utilizarlo con datos reales.
