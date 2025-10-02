import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ChatRoom } from "./pages/ChatRoom";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/room/:roomId" element={<ChatRoomWrapper />} />
      </Routes>
    </BrowserRouter>
  );
}

// warpper to extract roomId
import { useParams } from "react-router-dom";
const ChatRoomWrapper = () => {
  const { roomId } = useParams<{ roomId: string }>();
  if (!roomId) return <div>Room not found</div>;
  return <ChatRoom roomId={roomId} />;
};

export default App;
