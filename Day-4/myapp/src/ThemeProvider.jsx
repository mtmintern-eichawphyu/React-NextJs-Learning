import { useState } from "react";
import { ThemeContext } from "./ThemeContext";

export function ThemeProvider({children}){
    const [theme,setTheme] = useState("Light");

    const toggleTheme = () => {
        setTheme((prev) => prev === "Light" ? "dark" : "Light"); 
    }

    return(
        <ThemeContext.Provider value={{theme,toggleTheme}}>
            {children}
        </ThemeContext.Provider>
    )
}