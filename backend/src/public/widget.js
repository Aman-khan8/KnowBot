(() => {
  const script = document.currentScript;
  const botId = script?.dataset.botId;

  if (!botId) {
    console.error("Chat widget: missing data-bot-id");
    return;
  }

  // Change this to your API's public URL.
  const apiUrl = "http://localhost:3000/api/bots/question";

  // This history belongs to this page/widget instance.
  // It is not saved in your database or browser storage.
  const history = [];

  const button = document.createElement("button");
  button.type = "button";
  button.setAttribute("aria-expanded", "false");
  const chatIcon = document.createElement("span");
  chatIcon.setAttribute("aria-hidden", "true");
  Object.assign(chatIcon.style, {
    width: "18px",
    height: "14px",
    border: "2px solid currentColor",
    borderRadius: "6px 6px 6px 1px",
    boxSizing: "border-box",
  });
  const buttonLabel = document.createElement("span");
  buttonLabel.textContent = "Chat";
  button.append(chatIcon, buttonLabel);
  Object.assign(button.style, {
    position: "fixed",
    right: "20px",
    bottom: "20px",
    zIndex: "2147483647",
    display: "inline-flex",
    alignItems: "center",
    gap: "9px",
    minHeight: "48px",
    padding: "0 20px",
    border: "0",
    borderRadius: "999px",
    background: "linear-gradient(135deg, #4338ca, #6d28d9)",
    color: "#fff",
    boxShadow: "0 6px 18px #4338ca55",
    font: "600 15px system-ui, sans-serif",
    cursor: "pointer",
  });

  const panel = document.createElement("div");
  panel.setAttribute("role", "region");
  panel.setAttribute("aria-label", "Chat assistant");
  Object.assign(panel.style, {
    display: "none",
    position: "fixed",
    right: "20px",
    bottom: "80px",
    width: "min(380px, calc(100% - 40px))",
    height: "min(500px, calc(100% - 100px))",
    boxSizing: "border-box",
    flexDirection: "column",
    overflow: "hidden",
    zIndex: "2147483647",
    background: "white",
    border: "1px solid #e2e8f0",
    borderRadius: "18px",
    boxShadow: "0 12px 40px #0f172a26",
    font: "14px/1.5 system-ui, sans-serif",
    color: "#1e293b",
  });

  const header = document.createElement("div");
  header.textContent = "Chat assistant";
  Object.assign(header.style, {
    padding: "14px 16px",
    borderBottom: "1px solid #e2e8f0",
    fontSize: "16px",
    fontWeight: "650",
  });

  const messages = document.createElement("div");
  messages.setAttribute("role", "log");
  messages.setAttribute("aria-label", "Conversation");
  Object.assign(messages.style, {
    flex: "1",
    minHeight: "0",
    overflowY: "auto",
    padding: "16px",
    background: "#f8fafc",
  });

  const form = document.createElement("form");
  Object.assign(form.style, {
    display: "flex",
    gap: "8px",
    padding: "12px",
    margin: "0",
    borderTop: "1px solid #e2e8f0",
  });

  const input = document.createElement("input");
  input.placeholder = "Ask a question...";
  input.required = true;
  input.setAttribute("aria-label", "Your question");
  Object.assign(input.style, {
    flex: "1",
    minWidth: "0",
    padding: "9px 12px",
    border: "1px solid #cbd5e1",
    borderRadius: "12px",
    background: "#fff",
    color: "#1e293b",
    font: "inherit",
  });

  const send = document.createElement("button");
  send.textContent = "Send";
  send.type = "submit";
  Object.assign(send.style, {
    padding: "8px 14px",
    border: "0",
    borderRadius: "12px",
    background: "#4338ca",
    color: "#fff",
    font: "inherit",
    fontWeight: "600",
    cursor: "pointer",
  });

  function addMessage(role, text) {
    const isUser = role === "user";
    const message = document.createElement("div");
    Object.assign(message.style, {
      display: "flex",
      flexDirection: "column",
      alignItems: isUser ? "flex-end" : "flex-start",
      gap: "3px",
      marginBottom: "12px",
    });
    const sender = document.createElement("span");
    sender.textContent = isUser ? "You" : "Assistant";
    sender.style.fontSize = "12px";
    sender.style.color = "#475569";

    const bubble = document.createElement("div");
    bubble.textContent = text;
    Object.assign(bubble.style, {
      boxSizing: "border-box",
      maxWidth: "85%",
      padding: "9px 12px",
      borderRadius: isUser ? "14px 14px 4px 14px" : "14px 14px 14px 4px",
      background: isUser ? "#4338ca" : "#e8edf5",
      color: isUser ? "#fff" : "#1e293b",
      whiteSpace: "pre-wrap",
      overflowWrap: "anywhere",
    });
    message.append(sender, bubble);
    messages.appendChild(message);
    messages.scrollTop = messages.scrollHeight;
  }

  function setChatOpen(isOpen) {
    panel.style.display = isOpen ? "flex" : "none";
    button.setAttribute("aria-expanded", String(isOpen));
    buttonLabel.textContent = isOpen ? "Close chat" : "Chat";
    if (isOpen) {
      messages.scrollTop = messages.scrollHeight;
      input.focus();
    }
  }

  button.addEventListener("click", () => setChatOpen(panel.style.display === "none"));
  panel.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      setChatOpen(false);
      button.focus();
    }
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const question = input.value.trim();
    if (!question || send.disabled) return;

    input.value = "";
    addMessage("user", question);
    history.push({ role: "user", content: question });
    send.disabled = true;
    send.textContent = "Sending…";

    try {
      const response = await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          botId,
          question,
          history: history.slice(-10),
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "The request failed");
      }

      // Adjust this line if your ApiResponse uses a different data shape.
      const answer = result.data;

      addMessage("assistant", answer);
      history.push({ role: "assistant", content: answer });
    } catch (error) {
      addMessage("assistant", "Sorry, I couldn't get an answer. Please try again.");
      console.error("Chat widget request failed:", error);
    } finally {
      send.disabled = false;
      send.textContent = "Send";
    }
  });

  form.append(input, send);
  panel.append(header, messages, form);
  document.body.append(panel, button);
})();
