// app.tsx
// ၁။ အပြင်က MyButton ဖိုင်ကို လှမ်းယူလိုက်တာပါ (ဖိုင်နောက်ပိတ်ဆုံး .tsx ထည့်ရေးစရာမလိုပါဘူး)

"use client";
import { useState, useEffect } from 'react';
import MyButton from './Component';
import {LightBulb} from './Component';  ////need {} if not default
import {Stocklist} from './Component';
import {LoginForm} from './Component';


export default function App() {
const [isLoggedin,setIsloggedin] = useState(false);

  if(!isLoggedin){
    return <LoginForm onLoginSuccess={()=>setIsloggedin(true)}/>;
  }

  return (
    <div>
      <h1>React ခရီးစဉ်မှ ကြိုဆိုပါတယ် Erin!</h1>
      
      {/* ၂။ မိမိဆောက်ထားတဲ့ Lego တုံးလေးကို Component အဖြစ် ဒီလို ယူသုံးလိုက်ရုံပါပဲ */}
      <MyButton text="save" />
      <MyButton text="delete"/>
      <MyButton text="like"/>
      {/* call home to show*/}
      <Home/> 
      <StockManager/>
      <AddItem/>
    </div>
  );
}


export function Home(){

  useEffect(()=>{
    alert("Mounting is working...");
  },[]);
  return(
    <div>
      <h1>This is my Home</h1>
    <LightBulb color="White"/>
    <LightBulb color="Yellow"/>
    <LightBulb color="Blue"/>
    </div>

  )
}

////parent <=> child
export function StockManager(){
  const [purchase,setPurchase]=useState(0);
  const [use,setUse]=useState(0);

  const stockleft = purchase - use;

  useEffect(()=>{
    if(stockleft<3){
      alert(`!!!!Low Stock : ${stockleft}`);
    }
  },[use]);

  return(
    <div>
    <h2>Stock List</h2>
    <p>Purchase Amount: {purchase}</p>
    <p>Use Amount: {use}</p>
    <p>Stock Left: {stockleft}</p>

    <Stocklist text="Coffee Buy" amount={5} onAction={(qty) => setPurchase(purchase+qty)}/>
      <Stocklist text="Coffee Use" amount={2} onAction={(qty) => setUse(use+qty)}/>
    </div>
  )

}

///////event handling
export function AddItem(){
  const [itemName,setItemname]=useState("");
  const [quantity,setQuantity]=useState("0");

const [itemList,setItemlist]=useState([
  {id:1,name:"Premier 3 in 1",qty:3}
])

 const onSubmit=(e: React.FormEvent)=>{
        e.preventDefault();

        if(itemName === ""){
          alert("Add item first!");
          return;
        }

        const newItem = {
          id:Date.now(),
          name:itemName,
          qty:quantity
        };

        setItemsList([...itemsList, newItem]);

        alert(`Successfully Saved => ${itemName} / ${quantity} packs`);
        setItemname("");
        setQuantity("");
      };

      return(
      <div>
        <h2>Adding new item</h2>
        <form onSubmit={onSubmit}>
        <label>Item name:</label>
        <input type="text" value={itemName} onChange={(e) => setItemname(e.target.value)} placeholder='eg: premier'/>
        <input type="number" value={quantity} onChange={(e) => setQuantity(e.target.value)} placeholder="qty"/>
        <button type="submit">Save</button>
      </form>

      <h3>Product list</h3>
      <table border={1} cellPadding={8} style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
        <thead>
          <tr style={{ backgroundColor: '#eee' }}>
            <th>ပစ္စည်းအမည်</th>
            <th>အရေအတွက် (ထုပ်)</th>
          </tr>
        </thead>
        <tbody>
          {/* .map() ကို သုံးပြီး Array ထဲက ဒေတာတွေကို Table Row (tr) အဖြစ် အစီအရီ ပြောင်းလဲပေးနေပါတယ် */}
          {itemList.map((item) => (
            <tr key={item.id}> {/* 🔑 ဒီမှာ key Prop ကို သေသေချာချာ ထည့်ပေးထားပါတယ်ဗျာ */}
              <td>{item.name}</td>
              <td>{item.qty} Packs</td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>
  
  )

}
