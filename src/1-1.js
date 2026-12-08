import { useEffect, useRef, useState } from "react";
import { io } from "socket.io-client";

function App() {

    const socketRef = useRef(null);

    const [userId, setUserId] = useState("");
    const [receiver, setReceiver] = useState("");
    const [message, setMessage] = useState("");
    const [messages, setMessages] = useState([]);
    const [joined, setJoined] = useState(false);

    // Connect to server
    useEffect(() => {

        const socket = io("http://localhost:5000");

        socketRef.current = socket;

        socket.on("connect", () => {
            console.log("Connected:", socket.id);
        });

        // Receive private messages
        socket.on("private-message", (data) => {

            setMessages((prev) => [...prev, data]);

        });

        socket.on("user-offline", (user) => {
            alert(user + " is offline");
        });

        return () => {
            socket.disconnect();
        };

    }, []);

    // Register user
    const joinChat = (e) => {

        e.preventDefault();

        if (!userId.trim()) return;

        socketRef.current.emit("register-user", userId);

        setJoined(true);

    };

    // Send private message
    const sendMessage = (e) => {

        e.preventDefault();

        if (!message.trim() || !receiver.trim()) return;

        socketRef.current.emit("private-message", {

            from: userId,
            to: receiver,
            message: message

        });

        setMessage("");

    };

    return (
        <div style={{ padding: "30px" }}>

            <h2>Private Chat Application</h2>

            {!joined ? (

                <form onSubmit={joinChat}>

                    <input
                        placeholder="Enter your User ID (A or B)"
                        value={userId}
                        onChange={(e) => setUserId(e.target.value)}
                    />

                    <button type="submit">
                        Join Chat
                    </button>

                </form>

            ) : (

                <>

                    <h3>Logged in as: {userId}</h3>

                    <form onSubmit={sendMessage}>

                        <input
                            placeholder="Send to (A or B)"
                            value={receiver}
                            onChange={(e) => setReceiver(e.target.value)}
                        />

                        <input
                            placeholder="Enter message"
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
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

                </>

            )}

        </div>
    );
}

export default App;