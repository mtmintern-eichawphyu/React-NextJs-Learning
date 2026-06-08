import { useState, useEffect } from "react";

export function QuoteBox() {
  const [quote, setQuote] = useState("Loading...");
  const [author, setAuthor] = useState("");
  const [count, setCount] = useState(0); 
 
  useEffect(() => {
    
    fetch("https://dummyjson.com/quotes/random")
      .then((res) => res.json())
      .then((data) => {
        setQuote(data.quote);
        setAuthor(data.author);
      })
      .catch((err) => console.log("Error: ", err));
  }, [count]); 

  return (
    <div style={{
      padding: "20px", 
      backgroundColor: "#b7b6b0", 
      border: "2px solid #e0ca3c", 
      borderRadius: "8px",
      maxWidth: "400px",
      margin: "20px auto"
    }}>
      <h3 style={{color:"#000000"}}>💡 Daily Quote (useEffect Test)</h3>
      <hr />
      
      <p style={{ fontStyle: "italic", fontSize: "16px" ,color:"#000000"}}>"{quote}"</p>
      <p style={{ textAlign: "right", fontWeight: "bold", color:"#000000" }}>- {author}</p>
      
      <button 
        onClick={() => setCount(count + 1)} 
        style={{ padding: "6px 12px", cursor: "pointer", marginTop: "10px" }}
      >
        🔄 Quote {count}
      </button>
    </div>
  );
}