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

`npm run build` comprueba TypeScript y genera la compilación. Se necesita un servidor local compatible para probar el intercambio de mensajes. El botón Connect sustituye la conexión anterior y evita duplicar los manejadores del formulario. Si no hay conexión, los mensajes pendientes permanecen en la entrada. Los identificadores y mensajes recibidos se muestran como texto, sin interpretar HTML.

La comprobación local utiliza un servidor Socket.IO 4 de prueba con los eventos `clients-updated`, `message-from-client` y `message-from-server`. El servidor original no está incluido. Se conserva la cabecera de autenticación del ejemplo; no se verifica un JWT real ni existe control de acceso en este cliente. Es un ejercicio local, no una aplicación preparada para exponer en una red pública.
