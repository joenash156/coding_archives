import { useEffect, useRef } from "react";
import ChatMessage from "./ChatMessage";
// import dayjs from "dayjs"

function ChatMessages({ chatMessages }) {
  const chatMessagesRef = useRef(null);

 

  
  useEffect(() => {
    const containerElem = chatMessagesRef.current;

    if (containerElem) {
      containerElem.scrollTop = containerElem.scrollHeight;
    }
  }, [chatMessages]);

  return (
    <div
      className="chat-messages-container flex-1 my-4 overflow-y-scroll"
      ref={chatMessagesRef}
    >
      {chatMessages.map((chatMessage) => {
        return (
          <ChatMessage
            message={chatMessage.message}
            sender={chatMessage.sender}
            key={chatMessage.id}
            time={chatMessage.time}
          />
        );
      })}
    </div>
  );
}

export default ChatMessages;
