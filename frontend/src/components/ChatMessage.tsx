export interface ChatMessageProps {
  sender: string;
  message: string;
  // timestamp: number;
  isOwnMessage?: boolean;
}

export const ChatMessage = ({
  sender,
  message,
  // timestamp,
  isOwnMessage = false,
}: ChatMessageProps) => {
  // const time = new Date(timestamp).toLocaleTimeString();

  return (
    <div
      className={`w-full flex items-center mb-3 ${
        isOwnMessage ? "justify-end" : "justify-start"
      }`}
    >
      {/* Sender name (for others only) */}
      {!isOwnMessage && (
        <span className="mr-2 text-md text-green-400/75">{sender}:</span>
      )}

      {/* Bubble */}
      <div
        className={`max-w-sm text-xl
          ${isOwnMessage ? " text-purple-600" : " text-green-400"}`}
      >
        <p className="whitespace-pre-wrap break-words">{message}</p>

        {/* Timestamp bottom-right */}
        {/* <span className="text-xs opacity-50">{time}</span> */}
      </div>
    </div>
  );
};
