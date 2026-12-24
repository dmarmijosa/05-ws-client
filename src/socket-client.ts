import { Manager, Socket } from "socket.io-client";

let activeSocket: Socket | undefined;

export const connectToServer = (token: string) => {
  activeSocket?.removeAllListeners();
  activeSocket?.disconnect();

  const manager = new Manager("http://localhost:3000", {
    autoConnect: false,
    extraHeaders: {
      hola: "mundo",
      authentication: token,
    },
  });
  const socket = manager.socket("/");
  activeSocket = socket;
  addListeners(socket);
  socket.connect();
};

export const sendMessage = (message: string): boolean => {
  if (!activeSocket?.connected || !message.trim()) return false;
  activeSocket.emit("message-from-client", {
    id: "John Doe",
    message,
  });
  return true;
};

const addListeners = (socket: Socket) => {
  const serverStatusLabel = document.querySelector<HTMLElement>("#server-status")!;
  const clientsList = document.querySelector<HTMLUListElement>("#clients-ul")!;
  const messagesList = document.querySelector<HTMLUListElement>("#messages-ul")!;

  serverStatusLabel.textContent = "connecting";
  clientsList.replaceChildren();
  messagesList.replaceChildren();

  const markOffline = () => {
    serverStatusLabel.textContent = "offline";
    clientsList.replaceChildren();
  };

  socket.on("connect", () => {
    serverStatusLabel.textContent = "online";
  });
  socket.on("disconnect", markOffline);
  socket.on("connect_error", markOffline);

  socket.on("clients-updated", (clients: unknown) => {
    if (!Array.isArray(clients) || !clients.every((clientId) => typeof clientId === "string")) return;
    const clientItems = clients.map((clientId) => {
      const clientItem = document.createElement("li");
      clientItem.textContent = clientId;
      return clientItem;
    });
    clientsList.replaceChildren(...clientItems);
  });

  socket.on("message-from-server", (payload: unknown) => {
    if (!payload || typeof payload !== "object" || !("fullName" in payload) ||
        !("message" in payload) || typeof payload.fullName !== "string" ||
        typeof payload.message !== "string") return;

    const messageItem = document.createElement("li");
    const senderName = document.createElement("strong");
    senderName.textContent = payload.fullName;
    const messageText = document.createElement("span");
    messageText.textContent = payload.message;
    messageItem.append(senderName, document.createTextNode(" "), messageText);
    messagesList.append(messageItem);
  });
};
