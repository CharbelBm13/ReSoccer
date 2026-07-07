import {useState} from "react";
import { AuthContext } from "./AuthContext.jsx";


export function AuthProvider({children}) {

    const [user, setUser] = useState(JSON.parse(localStorage.getItem("user")||"null")); // json parse porque localstorage solo gaurda todo como string, por ello no podriamos ler el objeto del usuario como se deberia si no se hace JSON PARSE
    const [token, setToken] = useState(localStorage.getItem("token"));
    
    const login = (user,token) => {
        
        localStorage.setItem("user", JSON.stringify(user));
        localStorage.setItem("token", token);

        setUser(user);
        setToken(token);
    }

    const logout = () => {
        localStorage.removeItem("user");
        localStorage.removeItem("token");
        setUser(null);
        setToken(null);
    }

    return (
        <AuthContext.Provider value={{user, token, login, logout}}>
            {children}
        </AuthContext.Provider>
    )

   
}