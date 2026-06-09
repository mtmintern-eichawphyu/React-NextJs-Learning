import { useContext } from "react";
import { ThemeContext } from "./ThemeContext";

export function MySettingPage(){
    const {theme,toggleTheme} = useContext(ThemeContext);

    return(
        <div>
            <p><b>{theme.toUpperCase()} MODE</b></p>
            <button onClick={toggleTheme}>Mode</button>
        </div>
    )
}