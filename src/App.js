import { useEffect, useState } from "react";
import './App.css';

function App() {


  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("https://syswaybackend.onrender.com/api/message")
      .then((res) => res.json())
      .then((data) => setMessage(data.message));
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>React Frontend</h1>
      <h2>Message from backend:</h2>
      <p>{message}</p>
    </div>
  );
}

export default App;
