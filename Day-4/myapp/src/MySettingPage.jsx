import { useContext } from "react";
import { ThemeContext } from "./ThemeContext";

export function MySettingPage(){
    const {theme,toggleTheme} = useContext(ThemeContext);

    return(
        <div>
            <button 
  onClick={toggleTheme}
  className={`p-3 font-bold text-sm rounded-full shadow-sm border transition-all duration-300 active:scale-95 ${
    theme === "Light" 
      ? "bg-zinc-900 text-white border-transparent hover:bg-zinc-800" 
      : "bg-amber-100 text-amber-950 border-amber-200 hover:bg-amber-200"
  }`}
>
  {theme === "Light" ? "☀️" : "🌙"}
</button>
        </div>
    )
}