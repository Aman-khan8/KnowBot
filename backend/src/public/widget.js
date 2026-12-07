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
  button.textContent = "Chat";
  Object.assign(button.style, {
    position: "fixed",
    right: "20px",
    bottom: "20px",
    zIndex: "2147483647",
    padding: "12px 18px",
    cursor: "pointer",
  });

  const panel = document.createElement("div");
  Object.assign(panel.style, {
    display: "none",
    position: "fixed",
    right: "20px",
    bottom: "75px",
    width: "340px",
    height: "440px",
    zIndex: "2147483647",
    background: "white",
    border: "1px solid #ccc",
    borderRadius: "12px",
    boxShadow: "0 4px 20px #0002",
    font: "14px sans-serif",
  });

  const messages = document.createElement("div");
  Object.assign(messages.style, {
    height: "380px",
    overflowY: "auto",
    padding: "12px",
  });

  const form = document.createElement("form");
  Object.assign(form.style, {
    display: "flex",
    gap: "8px",
    padding: "8px",
  });

  const input = document.createElement("input");
  input.placeholder = "Ask a question...";
  input.required = true;
  input.style.flex = "1";

  const send = document.createElement("button");
  send.textContent = "Send";
  send.type = "submit";

  function addMessage(role, text) {
    const line = document.createElement("p");
    line.textContent = `${role === "user" ? "You" : "Bot"}: ${text}`;
    messages.appendChild(line);
    messages.scrollTop = messages.scrollHeight;
  }

  button.addEventListener("click", () => {
    panel.style.display = panel.style.display === "none" ? "block" : "none";
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const question = input.value.trim();
    if (!question) return;

    input.value = "";
    addMessage("user", question);
    history.push({ role: "user", content: question });
    send.disabled = true;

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
      input.focus();
    }
  });

  form.append(input, send);
  panel.append(messages, form);
  document.body.append(panel, button);
})();