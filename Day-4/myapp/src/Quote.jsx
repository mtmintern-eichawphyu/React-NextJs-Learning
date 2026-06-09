import { useEffect,useState } from "react";

export function Quote(){
    const [quote,setQuote] = useState("Loading...");
    const [author,setAuthor] = useState("");
    const [count,setCount] =useState (0);

    useEffect(()=> {
        fetch("https://dummyjson.com/quotes/random")
        .then((res)=>res.json())
        .then((data)=>{
            setQuote((data.quote));
            setAuthor((data.author));
        }).catch((err) => console.log("Error:",err));
    },[count])

    return(
        <div style={{padding: "20px", 
      backgroundColor: "#fffdeb", 
      border: "2px solid #785503", 
      borderRadius: "8px",
      maxWidth: "400px",
      margin: "20px auto"}}>
            <p style={{ fontStyle: "italic", fontSize: "16px" ,color:"#67390b"}}>"{quote}"</p>
      <p style={{ textAlign: "right", fontWeight: "bold", color: "#67390b" }}>- {author}</p>
            <button onClick={()=>setCount(count+1)}>Quote:{count}</button>
        </div>
    )
}