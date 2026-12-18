import RobotProfileImage from "../assets/images/robot.png";
import UserProfileImage from "../assets/images/user.png";
// import dayjs from "dayjs"

// function to create a chat message component
function ChatMessage({ message, sender, time }) {



  // const { message, sender } = props;

  /*
        if(sender === "robot") {
          return (

            <div className="flex">
              <img src="robot.png" width="50" />
              {message}
            </div>

          );

        }
        */

  return (
    <div
      className={`flex items-start my-4 ${
        sender === "user"
          ? "chat-message-user justify-end"
          : "chat-message-robot"
      }`}
    >
      {sender === "robot" && <img src={RobotProfileImage} className="w-12" />}

      <div
        className={`chat-message-text ${
          sender === "user" ? "bg-gray-200 mr-2" : "bg-green-200 ml-2"
        } rounded-lg p-3 flex flex-col`}
      >
        {message}
        <span
          className="text-xs text-gray-600 mt-1"
        >
          {time}
        </span>
      </div>

      {sender === "user" && <img src={UserProfileImage} className="w-12" />}
    </div>
  );
}

export default ChatMessage;
