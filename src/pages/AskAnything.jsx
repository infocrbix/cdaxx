import ChatbotWindow from "../components/ChatbotWindow";

export default function AskAnything() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-white
                    flex items-center justify-center p-4">
      <div className="w-full max-w-lg h-[680px] flex flex-col">
        <ChatbotWindow />
      </div>
    </div>
  );
}
