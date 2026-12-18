import { useState } from "react";
import {Chatbot} from "supersimpledev"
import LoadingSpinner from "../assets/images/loading-spinner.gif"
import dayjs from "dayjs"

// function to create a chat input component
function ChatInput({ chatMessages, setChatMessages }) {
  const [inputText, setInputText] = useState("");

  //const time = dayjs().valueOf()
  const currentTime = dayjs().format("hh:mm A")
  

  function saveInputText(event) {
    setInputText(event.target.value);
  }

  async function sendMessage() {
    const newChatMessages = [
      ...chatMessages,
      {
        message: inputText,
        sender: "user",
        id: crypto.randomUUID(),
        time: currentTime,
      },
    ];
    setChatMessages(newChatMessages);

    // Empty the input
    setInputText("");

    // Loading display of chatbot when waiting...
    setChatMessages([
      ...newChatMessages,
      {
        message: <img src={LoadingSpinner} className="h-8 w-8" />,
        sender: "robot",
        id: crypto.randomUUID(),
        time: currentTime,
      },
    ]);

    // Get response from chatbot
    const response = await Chatbot.getResponseAsync(inputText);

    setChatMessages([
      ...newChatMessages,
      {
        message: response,
        sender: "robot",
        id: crypto.randomUUID(),
        time: currentTime,
      },
    ]);
  }

  function controlInputWithKeys(event) {
    event.key === "Enter"
      ? sendMessage()
      : event.key === "Escape"
      ? setInputText("")
      : undefined;
  }

  return (
    <div className="flex items-center p-4 bg-white bg-gray-900">
      <input
        type="text"
        placeholder="Type your message..."
        className=" p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 flex-grow hover:border-blue-500 transition duration-200 bg-gray-700 focus:bg-gray-50"
        onChange={saveInputText}
        value={inputText}
        onKeyDown={controlInputWithKeys}
      />
      <button
        className="ml-2 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition duration-200 flex items-center justify-center space-x-2"
        onClick={sendMessage}
      >
        <i className="fas fa-paper-plane"></i>
        <span>Send</span>
      </button>
    </div>
  );
}

export default ChatInput