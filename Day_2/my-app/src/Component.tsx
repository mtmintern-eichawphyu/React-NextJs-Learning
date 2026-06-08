// MyButton.tsx
import { useState } from 'react';



interface ButtonProps{
    text:string;
}


///parent to child
export default function MyButton({text}:ButtonProps) {

const [count,setCount] = useState(0);

const handleclick = () =>{
    if(text === 'delete'){
        const result = confirm("Do you want to delete this?");
        if(result){
            alert("Successfully Deleted!")
        }else{
            alert("Cancel delete!");
        }
    }

else if(text ==='like'){
    setCount(count + 1);
}

else{
    alert('Successfully Saved!');
}
}
  return (
    <button onClick={handleclick} style={{ margin:'20px',padding: '10px 20px', backgroundColor: 'skyblue', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
      {text}
      {text === 'like' && `(${count})`}
    </button>
  );
}

/////////////lightbulb
interface BulbProps{
    color:string;
}

export function LightBulb({color}:BulbProps){
return(
    <div style={{backgroundColor:color, width:'50px',height:'50px',borderRadius:'50%'}}></div>
);
}

////event handling
interface StockProps{
    text:string;
    amount:number;
    onAction:(qty:number) => void;
}

export function Stocklist({text,amount,onAction}:StockProps){
    return(
        <button onClick={()=>onAction(amount)}>{text}(+{amount})</button>
    )
}

///////conditional rendering
interface LoginProps{
    onLoginSuccess:() => void; 
}

export function LoginForm({onLoginSuccess}:LoginProps){
const [username,setUsername] = useState("");
const [password,setPassword] = useState("");

    const handleLoginClick = () =>{
        if(username === "admin349" && password === "349!"){
            onLoginSuccess();
        }else{
            alert("WRONG USERNAME OR PASSWORD!!!!!")
        }
    };

    return(
        <div>
            <h2>Login</h2>
            <input type="text" value={username} onChange={(e)=> setUsername(e.target.value)} placeholder='Username'/>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder='Password'/>
            <button onClick={handleLoginClick}>Login</button>
        </div>
    )
}