import { useEffect, useRef, useState } from "react";
import { io } from "socket.io-client";

function App() {

    const socketRef = useRef(null);

    const [message, setMessage] = useState("");
    const [messages, setMessages] = useState([]);

    // Establish connection
    useEffect(() => {
      console.log('first')
        const socket = io("http://localhost:5000");

        socketRef.current = socket;

        socket.on("connect", () => {
            console.log("Connected:", socket.id);
        });

        // Receive messages from server
        socket.on("chat-message", (data) => {

            setMessages((prev) => [...prev, data]);

        });

        return () => {
            socket.disconnect();
        };

    }, []);

    // Send message
    const sendMessage = (e) => {

        e.preventDefault();

        if (!message.trim()) return;

        socketRef.current.emit("chat-message", message);

        setMessage("");

    };

    return (
        <div style={{ padding: "30px" }}>

            <h2>Real Time Chat</h2>

            <form onSubmit={sendMessage}>

                <input
                    type="text"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Enter message"
                />

                <button type="submit">
                    Send
                </button>

            </form>

            <h3>Messages</h3>

            {messages.map((item, index) => (

                <div key={index}>

                    <p>
                        <b>{item.sender}:</b> {item.message}
                        <small> ({item.time})</small>
                    </p>

                </div>

            ))}

        </div>
    );
}

export default App;