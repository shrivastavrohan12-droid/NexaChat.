import Sidebar from "../../components/Sidebar/Sidebar.jsx";
import ChatWindow from "../../components/ChatWindow/ChatWindow.jsx";
import "./Home.css";

export const Home = () => {
  return (
    <div className="home-layout">
      <Sidebar />
      <ChatWindow />
    </div>
  );
};

export default Home;
