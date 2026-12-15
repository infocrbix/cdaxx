import { useState, useRef, useEffect, useCallback } from "react";
import { startChatbot, chatbotMessage } from "../services/chatbotApi";

const STEPS = ["Info", "Category", "Details", "Confirm"];

const STATE_STEP = {
  collect_name: 0, collect_phone: 0, collect_email: 0,
  category_selection: 1, sub_category: 1,
  course_selection: 2, experience: 2, mode: 2, schedule: 2,
  confirmation: 3, completed: 3,
};

function renderText(text) {
  return text.split("\n").map((line, i) => {
    const bold = line.replace(/\*\*(.*?)\*\*/g, (_, m) => `<strong>${m}</strong>`);
    return <p key={i} className="leading-relaxed" dangerouslySetInnerHTML={{ __html: bold || "&nbsp;" }} />;
  });
}

function BotAvatar() {
  return (
    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600
                    flex items-center justify-center text-white text-xs font-bold flex-shrink-0 shadow">
      CX
    </div>
  );
}

function TypingDots() {
  return (
    <div className="flex items-center gap-1 px-4 py-3 bg-white rounded-2xl rounded-bl-none
                    shadow-sm border border-gray-100 w-fit">
      {[0, 150, 300].map((d) => (
        <span key={d} className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"
              style={{ animationDelay: `${d}ms` }} />
      ))}
    </div>
  );
}

function StepBar({ state }) {
  const step = STATE_STEP[state] ?? 0;
  return (
    <div className="flex items-center gap-1 px-4 py-2 bg-gray-50 border-b border-gray-100">
      {STEPS.map((label, i) => (
        <div key={i} className="flex items-center gap-1 flex-1">
          <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold flex-shrink-0
            ${i < step ? "bg-blue-500 text-white" : i === step ? "bg-blue-600 text-white ring-2 ring-blue-200" : "bg-gray-200 text-gray-400"}`}>
            {i < step ? "✓" : i + 1}
          </div>
          <span className={`text-[10px] font-medium hidden sm:block
            ${i === step ? "text-blue-600" : i < step ? "text-blue-400" : "text-gray-400"}`}>
            {label}
          </span>
          {i < STEPS.length - 1 && (
            <div className={`flex-1 h-0.5 mx-1 rounded ${i < step ? "bg-blue-400" : "bg-gray-200"}`} />
          )}
        </div>
      ))}
    </div>
  );
}

function SummaryCard({ enquiry }) {
  const rows = [
    ["👤", "Name", enquiry.student_name],
    ["📧", "Email", enquiry.student_email],
    ["📱", "Phone", enquiry.student_phone],
    ["📚", "Category", enquiry.enquiry_category],
    ["🔖", "Sub-topic", enquiry.sub_category],
    enquiry.selected_course && ["🎓", "Course", enquiry.selected_course],
    ["💼", "Experience", enquiry.experience],
    ["💻", "Mode", enquiry.mode],
    ["🗓", "Schedule", enquiry.schedule],
  ].filter(Boolean);

  return (
    <div className="bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200
                    rounded-2xl rounded-bl-none p-4 text-sm shadow-sm">
      <p className="font-semibold text-green-800 mb-3 flex items-center gap-1">
        🎉 Enquiry Submitted!
      </p>
      <div className="space-y-1.5">
        {rows.map(([icon, label, val]) => val && (
          <div key={label} className="flex gap-2">
            <span className="text-base leading-none">{icon}</span>
            <span className="text-gray-500 w-20 flex-shrink-0">{label}:</span>
            <span className="text-gray-800 font-medium">{val}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ChatbotWindow() {
  const [sessionId, setSessionId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [inputType, setInputType] = useState("text");
  const [currentState, setCurrentState] = useState("collect_name");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [completed, setCompleted] = useState(false);
  const [enquiry, setEnquiry] = useState(null);
  const [retryFn, setRetryFn] = useState(null);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const addBot = useCallback((text, opts = [], extra = {}) => {
    setMessages((p) => [...p, { role: "bot", text, options: opts, ...extra }]);
  }, []);

  const addUser = useCallback((text) => {
    setMessages((p) => [...p, { role: "user", text }]);
  }, []);

  const applyResponse = useCallback((data) => {
    addBot(data.message, data.options || [], data.completed && data.enquiry ? { enquiry: data.enquiry } : {});
    setInputType(data.input_type);
    setCurrentState(data.state);
    setCompleted(data.completed || false);
    if (data.enquiry) setEnquiry(data.enquiry);
  }, [addBot]);

  const initializedRef = useRef(false);

  const initialize = useCallback(async () => {
    if (initializedRef.current) return;
    initializedRef.current = true;
    setLoading(true);
    setError("");
    try {
      const data = await startChatbot(null);
      setSessionId(data.session_id);
      applyResponse(data);
    } catch (err) {
      setError("Unable to connect. Please check your connection.");
      setRetryFn(() => initialize);
    } finally {
      setLoading(false);
    }
  }, [applyResponse]);

  useEffect(() => { initialize(); }, [initialize]);

  const send = useCallback(async (msg, opt) => {
    if (loading || !sessionId) return;
    setError("");
    setRetryFn(null);
    if (msg) { addUser(msg); setInput(""); }
    if (opt) addUser(opt);
    setLoading(true);
    try {
      const data = await chatbotMessage(sessionId, msg, opt);
      applyResponse(data);
    } catch (err) {
      setError("Something went wrong. Please try again.");
      setRetryFn(() => () => send(msg, opt));
      if (msg) setInput(msg);
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  }, [loading, sessionId, addUser, applyResponse]);

  const handleSend = (e) => {
    e?.preventDefault();
    const t = input.trim();
    if (t) send(t, undefined);
  };

  const handleRestart = async () => {
    initializedRef.current = false;
    setMessages([]);
    setInput("");
    setCompleted(false);
    setEnquiry(null);
    setError("");
    setRetryFn(null);
    await initialize();
  };

  const lastBotIdx = messages.reduce((acc, m, i) => m.role === "bot" ? i : acc, -1);

  return (
    <div className="flex flex-col h-full bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-200">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center text-white font-bold text-sm">
            CX
          </div>
          <div>
            <p className="text-white font-semibold text-sm leading-none">CDAX Assistant</p>
            <p className="text-blue-200 text-xs mt-0.5 flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-green-400 rounded-full inline-block" />
              Online · Typically replies instantly
            </p>
          </div>
        </div>
        <button onClick={handleRestart}
                className="text-white/70 hover:text-white text-xs px-2 py-1 rounded-lg
                           hover:bg-white/10 transition flex items-center gap-1">
          ↺ Restart
        </button>
      </div>

      {/* Step progress */}
      <StepBar state={currentState} />

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 bg-gray-50">
        {messages.map((msg, i) => (
          <div key={i} className={`flex gap-2 ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`}>
            {msg.role === "bot" && <BotAvatar />}

            <div className={`flex flex-col gap-2 max-w-[80%] ${msg.role === "user" ? "items-end" : "items-start"}`}>
              <div className={`px-4 py-3 rounded-2xl text-sm shadow-sm
                ${msg.role === "user"
                  ? "bg-blue-600 text-white rounded-br-none"
                  : "bg-white text-gray-800 rounded-bl-none border border-gray-100"}`}>
                {renderText(msg.text)}
              </div>

              {/* Enquiry summary card */}
              {msg.enquiry && <SummaryCard enquiry={msg.enquiry} />}

              {/* Option buttons — only on last bot message */}
              {msg.role === "bot" && msg.options?.length > 0 && i === lastBotIdx && !completed && (
                <div className="flex flex-wrap gap-2 mt-1">
                  {msg.options.map((opt, j) => (
                    <button key={j} onClick={() => send(undefined, opt)} disabled={loading}
                            className="px-3 py-2 rounded-xl text-sm font-medium border-2 border-blue-200
                                       text-blue-700 bg-white hover:bg-blue-600 hover:text-white
                                       hover:border-blue-600 disabled:opacity-40 disabled:cursor-not-allowed
                                       transition-all duration-150 shadow-sm">
                      {opt}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex gap-2 items-end">
            <BotAvatar />
            <TypingDots />
          </div>
        )}

        {error && (
          <div className="flex items-center justify-between bg-red-50 border border-red-200
                          text-red-600 text-xs px-3 py-2 rounded-xl">
            <span>⚠ {error}</span>
            <div className="flex gap-2 ml-3">
              {retryFn && (
                <button onClick={retryFn}
                        className="text-red-600 font-semibold hover:underline">Retry</button>
              )}
              <button onClick={() => setError("")} className="text-red-400 hover:text-red-600 font-bold">✕</button>
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Input bar */}
      {!completed && inputType === "text" && (
        <form onSubmit={handleSend}
              className="px-4 py-3 bg-white border-t border-gray-100 flex gap-2">
          <input ref={inputRef} type="text" value={input}
                 onChange={(e) => setInput(e.target.value)}
                 disabled={loading}
                 placeholder="Type your answer…"
                 className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 text-sm
                            focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent
                            disabled:bg-gray-50 disabled:text-gray-400 transition" />
          <button type="submit" disabled={loading || !input.trim()}
                  className="px-4 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-semibold
                             hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed
                             transition flex items-center gap-1">
            Send ➤
          </button>
        </form>
      )}

      {completed && (
        <div className="px-4 py-3 bg-white border-t border-gray-100 text-center">
          <button onClick={handleRestart}
                  className="px-6 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-semibold
                             hover:bg-blue-700 transition">
            Start New Enquiry
          </button>
        </div>
      )}
    </div>
  );
}
