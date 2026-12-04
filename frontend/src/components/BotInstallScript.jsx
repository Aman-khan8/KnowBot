
import { useState } from "react";

export default function BotInstallScript({ botId }) {
  const [copied, setCopied] = useState(false);

  // Set this environment variable to your widget's public URL.
  const widgetUrl = import.meta.env.VITE_PUBLIC_URL+"/widget.js";

  if (!botId) {
    return <p>No bot selected. Please select a bot first.</p>;
  }

  if (!widgetUrl) {
    return <p>Widget URL is not configured.</p>;
  }

  const script = `<script src="${widgetUrl}" data-bot-id="${botId}" async></script>`;

  async function copyScript() {
    try {
      await navigator.clipboard.writeText(script);
      setCopied(true);
    } catch (error) {
      console.error("Failed to copy installation script:", error);
      setCopied(false);
    }
  }

  return (
    <section className="bot-install">
      <h2>Install your chatbot</h2>

      <p>
        Copy this code and paste it into your website's HTML,
        just before the closing body tag.
      </p>

      <pre>
        <code>{script}</code>
      </pre>

      <button onClick={copyScript}>
        {copied ? "Copied!" : "Copy installation script"}
      </button>
    </section>
  );
}
