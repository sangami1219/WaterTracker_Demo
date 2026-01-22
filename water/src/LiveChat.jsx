import React, { useState } from "react";
import "./LiveChat.css";

const LiveChat = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const toggleChat = () => setOpen(!open);

  const sendMessage = () => {
    if (!input.trim()) return;
    setMessages([...messages, { text: input, sender: "user" }]);
    setInput("");

    // auto reply
    setTimeout(() => {
      setMessages(prev => [...prev, { text: "Hello! How can we help you?", sender: "support" }]);
    }, 500);
  };

  return (
    <>
      <button className="live-chat-btn" onClick={toggleChat}>💬 Live Chat</button>

      {open && (
        <div className="chat-box">
          <div className="chat-header">
            <span>Live Chat</span>
            <button className="close-btn" onClick={toggleChat}>✖</button>
          </div>
          <div className="chat-messages">
            {messages.map((msg, i) => (
              <div key={i} className={msg.sender === "user" ? "user-msg" : "support-msg"}>
                {msg.text}
              </div>
            ))}
          </div>
          <div className="chat-input">
            <input
              type="text"
              placeholder="Type a message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && sendMessage()}
            />
            <button onClick={sendMessage}>Send</button>
          </div>
        </div>
      )}
    </>
  );
};

export default LiveChat;
