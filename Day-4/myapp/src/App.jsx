import { useContext } from "react";
import { ThemeProvider } from "./ThemeProvider";
import { ThemeContext } from "./ThemeContext";
import { MySettingPage } from "./MySettingPage"; 
import { Quote } from "./Quote";
import { OrderForm } from "./CakeOrderForm";

function MainLayout() {
  const { theme } = useContext(ThemeContext);

  return (
    <div style={{
      
      backgroundColor: theme === "Light" ? "#faf8c2" : "#000000",
      color: theme === "Light" ? "#000000" : "#f8d183",
      minHeight: "100vh", 
      padding: "20px",
      transition: "0.3s all"
    }}>
      <h1 style={{color: theme === "Light" ? "#000000" : "#cecccc",}}>🍰 Cake Order Records</h1>
      
      <MySettingPage /> 
      <Quote/>
      <OrderForm/>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <MainLayout />
    </ThemeProvider>
  );
}
