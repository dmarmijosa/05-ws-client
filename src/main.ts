import { connectToServer, sendMessage } from "./socket-client";
import "./style.css";

document.querySelector<HTMLDivElement>("#app")!.innerHTML = `
  <div>
    <h2>Websocket - Client</h2>
    <input id="jwt-token" placeholder="Json Web Token"/>
    <button id="btn-connect">Connect</button>
    <hr/>
    <span id='server-status' role='status'>offline</span>
    <ul id='clients-ul'>
    </ul>

    <form id="message-form" autocomplete='off'>
      <input type='text' id='message-input' placeholder='message' />
    </form>

    <h3>Messages</h3>
    <ul id='messages-ul'></ul>
  </div>
`;
const tokenInput = document.querySelector<HTMLInputElement>("#jwt-token")!;
const connectButton = document.querySelector<HTMLButtonElement>("#btn-connect")!;
connectButton.addEventListener("click", () => {
  const token = tokenInput.value.trim();
  if (!token) return;
  connectToServer(token);
});

const messageForm = document.querySelector<HTMLFormElement>("#message-form")!;
const messageInput = document.querySelector<HTMLInputElement>("#message-input")!;
messageForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (sendMessage(messageInput.value)) messageInput.value = "";
});
