const socket = io();
const messagesDiv = document.getElementById("messages");
const messageInput = document.getElementById("messageInput");

let username = prompt("Enter your username:");
if (!username) {
  username = "Guest" + Math.floor(Math.random() * 1000);
}

socket.emit("join", username);

function sendMessage() {
  const message = messageInput.value.trim();

  if (message !== "") {
    socket.emit("chatMessage", message);
    messageInput.value = "";
  }
}

socket.on("chatMessage", (data) => {
  const div = document.createElement("div");

  if (data.username === username) {
    div.classList.add("my-message");
    div.innerHTML = `<strong>You:</strong> ${data.message}`;
  } else {
    div.classList.add("other-message");
    div.innerHTML = `<strong>${data.username}:</strong> ${data.message}`;
  }

  messagesDiv.appendChild(div);
  messagesDiv.scrollTop = messagesDiv.scrollHeight;
});

socket.on("systemMessage", (msg) => {
  const div = document.createElement("div");
  div.classList.add("system-message");
  div.innerText = msg;
  messagesDiv.appendChild(div);
});