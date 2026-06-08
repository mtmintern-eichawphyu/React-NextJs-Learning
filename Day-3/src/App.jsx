import { useState } from "react";
import { BrowserRouter,Routes, Route, Link } from "react-router-dom";
import { AddItem } from "./component";
import ZodForm from "./zodsimpleform"; 
import { SurveyForm } from "./surveyform"; 
import { QuoteBox } from "./QuoteBox";

export default function App() {

  const [itemList, setItemList] = useState([
    { id: 1, name: 'premier', qty: '3' },
    { id: 2, name: 'sunday', qty: '5' }
  ]);

  const handleNewitemtolist = (newItem) => {
    setItemList([...itemList, newItem]);
  };

  return (
    <BrowserRouter>
     <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      
      <nav>
        <Link to="/" style={{margin: "0 20px", fontSize:"20px",textDecoration:"none"}}>Stock List</Link>
         <Link to="/survey" style={{margin: "0 20px", fontSize:"20px",textDecoration:"none"}}>Survey Form</Link>
         <Link to="/quotebox" style={{margin: "0 20px", fontSize:"20px",textDecoration:"none"}}>Quote</Link>
          <Link to="/zod-simple" style={{margin: "0 20px", fontSize:"20px",textDecoration:"none"}}>Zod Simple Form</Link>
      </nav>

      <hr />

        <main style={{ marginTop: "20px" }}>
          <Routes>
            
            <Route path="/" element={
              <div>
                <header>
                  <h1>Stock Management</h1>
                </header>
                
                  <AddItem onAddItem={handleNewitemtolist} />
                
                <div style={{ marginTop: "20px" }}>
                  <h2>Stock list</h2>
                  <table border={1} cellPadding={8} style={{ borderCollapse: "collapse", width: "100%" }}>
                    <thead>
                      <tr style={{ backgroundColor: "#d7d7d7" }}>
                        <th>Item</th>
                        <th>Quantity</th>
                      </tr>
                    </thead>
                    <tbody>
                      {itemList.map((item) => (
                        <tr key={item.id}>
                          <td>{item.name}</td>
                          <td>{item.qty} Packs</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            } />

            <Route path="/survey" element={
              <section style={{ padding: "20px", border: "2px dashed #666", borderRadius: "8px" }}>
                <SurveyForm />
              </section>
            } />

             <Route path="/quotebox" element={
              <section style={{ padding: "20px", border: "2px dashed #666", borderRadius: "8px" }}>
                <QuoteBox />
              </section>
            } />

            <Route path="/zod-simple" element={
              <section style={{ padding: "20px", border: "2px dashed #666", borderRadius: "8px" }}>
                <ZodForm />
              </section>
            } />

          </Routes>
        </main>

    </div>
    </BrowserRouter>
  );
}