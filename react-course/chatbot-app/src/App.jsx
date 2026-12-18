import { useState, useEffect } from "react";
import { Chatbot } from "supersimpledev";
import ChatInput from "./components/ChatInput";
import ChatMessages from "./components/ChatMessages";
import "./App.css";
//import dayjs from "dayjs";

// The app component that renders all components
function App() {
  const [chatMessages, setChatMessages] = useState([
    // {
    //   message: "Hello, Chatbot",
    //   sender: "user",
    //   id: "id1",
    //   time: dayjs().format("hh:mm A")
    // },
    // {
    //   message: "Hello, User",
    //   sender: "robot",
    //   id: "id2",
    //   time: dayjs().format("hh:mm A")
    // },
    // {
    //   message: "How are you?",
    //   sender: "user",
    //   id: "id3",
    //   time: dayjs().format("hh:mm A")
    // },
    // {
    //   message: "I am good",
    //   sender: "robot",
    //   id: "id4",
    //   time: dayjs().format("hh:mm A")
    // },
  ]);
  // const chatMessages = array[0];
  // const setChatMessages = array[1];

  useEffect(() => {
    Chatbot.addResponses({
      "what is a verb" :
        "A verb is a state of being. In other words, a verb is a doing word or action word",
      "I am fine" : "We are thankful for that. How may I help you?",
      "I want you to help me with something" :
        "Go ahead and ask me what you need help of.",
      "Good evening" : "Good evening, how may I help you?",
      "Good afternoon" : "Good afternoon, how may I help you?",
      "Good morning" : "Good morning, how may I help you?",
      "Good night" : "Good night! See you another time.",
    });
  }, []);

  return (
    <div className="app-container flex flex-col mx-auto h-screen">
      <p className="mx-auto text-xl text-gray-50 rounded mt-1 py-1 px-6 bg-blue-500 bg-opacity-30 border-l-4 border-blue-500">
        Talk to the chatbot
      </p>
      <ChatMessages chatMessages={chatMessages} />
      <ChatInput
        chatMessages={chatMessages}
        setChatMessages={setChatMessages}
        //currentTime={currentTime}
      />
    </div>
  );
}

export default App;
