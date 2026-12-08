
import { useEffect, useRef, useState } from "react";
import { io } from "socket.io-client";
// import axios from "axios";
import dotenv, { config } from 'dotenv'

function App() {
    let a=import.meta.env.VITE_HELLO
    alert(a)
    const socketRef = useRef(null);

    const [userId, setUserId] = useState("");
    const [password, setPassword] = useState("");

    const [token, setToken] = useState("");

    const [receiver, setReceiver] = useState("");
    const [message, setMessage] = useState("");
    const [messages, setMessages] = useState([]);

    const [joined, setJoined] = useState(false);

    // 1. LOGIN USING AXIOS
    const login = async (e) => {

        e.preventDefault();

        try {

            const response = await axios.post(
                "http://localhost:5000/login",
                {
                    userId,
                    password
                }
            );

            // Get JWT token
            setToken(response.data.token);

            setJoined(true);

        } catch (error) {

            alert(
                error.response?.data?.message || "Login failed"
            );

        }

    };

    // 2. CONNECT TO SERVER USING JWT
    useEffect(() => {

        if (!token) return;

        const socket = io("http://localhost:5000", {

            auth: {
                token: token
            }

        });

        socketRef.current = socket;

        socket.on("connect", () => {

            console.log("Connected:", socket.id);

        });

        socket.on("connect_error", (error) => {

            console.log("Authentication failed:", error.message);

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

    }, [token]);

    // 3. SEND PRIVATE MESSAGE
    const sendMessage = (e) => {

        e.preventDefault();

        if (!message.trim() || !receiver.trim()) return;

        socketRef.current.emit("private-message", {

            to: receiver,
            message: message

        });

        setMessage("");

    };

    return (

        <div style={{ padding: "30px" }}>

            <h2>Private  Application</h2>

            {!joined ? (

                <form onSubmit={login}>

                    <input
                        placeholder="Enter User ID (A or B)"
                        value={userId}
                        onChange={(e) => setUserId(e.target.value)}
                    />

                    <input
                        type="password"
                        placeholder="Enter Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />

                    <button type="submit">
                        Login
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

                    <h3>Messages ggg</h3>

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
