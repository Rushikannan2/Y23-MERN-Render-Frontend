import { useEffect, useState } from "react";
import BirthdayCard from "./BirthdayCard";
import "./App.css";

function App() { 
  const [message, setMessage] = useState("Loading..."); 
  const [showBirthdayCard, setShowBirthdayCard] = useState(false);
  
  useEffect(() => { 
    fetch("https://y23-mern-renderbackend.onrender.com/api/hello") 
      .then((res) => { 
        if (!res.ok) throw new Error("Network response was not ok"); 
        return res.json(); 
      }) 
      .then((data) => setMessage(data.message)) 
      .catch((err) => setMessage("Error: " + err.message)); 
  }, []); 

  return ( 
    <div className="app">
      {!showBirthdayCard ? (
        <div style={{ textAlign: "center", marginTop: "50px" }}> 
          <h1>{message}</h1>
          <button 
            onClick={() => setShowBirthdayCard(true)}
            style={{
              padding: "15px 30px",
              fontSize: "1.2rem",
              background: "linear-gradient(45deg, #ff6b6b, #ffd93d)",
              color: "white",
              border: "none",
              borderRadius: "25px",
              cursor: "pointer",
              marginTop: "20px",
              boxShadow: "0 5px 15px rgba(0,0,0,0.2)"
            }}
          >
            🎂 Create Birthday Card 🎉
          </button>
        </div>
      ) : (
        <div>
          <button 
            onClick={() => setShowBirthdayCard(false)}
            style={{
              position: "fixed",
              top: "20px",
              left: "20px",
              padding: "10px 20px",
              background: "rgba(255,255,255,0.9)",
              border: "none",
              borderRadius: "20px",
              cursor: "pointer",
              zIndex: 1000,
              boxShadow: "0 5px 15px rgba(0,0,0,0.2)"
            }}
          >
            ← Back to API
          </button>
          <BirthdayCard />
        </div>
      )}
    </div>
  ); 
} 

export default App;