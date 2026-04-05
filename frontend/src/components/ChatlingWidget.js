import { useEffect } from "react";

function ChatlingWidget() {
  useEffect(() => {
    // Chatling config
    window.chtlConfig = { chatbotId: "2698386716" };

    // Script create
    const script = document.createElement("script");
    script.id = "chtl-script";
    script.src = "https://chatling.ai/js/embed.js";
    script.async = true;
    script.type = "text/javascript";

    document.body.appendChild(script);

    // Cleanup: component unmount hone par script remove ho jaye
    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return null; // koi visible element nahi, Chatling popup khud show karega
}

export default ChatlingWidget;