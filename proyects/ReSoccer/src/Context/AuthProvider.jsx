import {useState,useEffect} from "react";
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

    useEffect(() => {

        if (!token){
            return;
        }

        const payload = JSON.parse(atob(token.split(".")[1])); // se decodifica el token para obtener el payload, que contiene la informacion del usuario y la fecha de expiracion del token
        const expirationTime = payload.exp * 1000 - Date.now(); // se multiplica por 1000 porque exp esta en segundos y Date.now() esta en milisegundos
        
        if (expirationTime <= 0){
            setTimeout(logout, 0); // si el token ya expiro, se ejecuta logout de inmediato, ademas con setTimeout se asegura que se ejecute despues de que se renderice el componente, para evitar errores de renderizado
            return;
        }
    

        const timer = setTimeout(() => {
            logout();
        }, expirationTime);

        return () => clearTimeout(timer); // se limpia el timer cuando el componente se desmonta o cuando el token cambia, para evitar que se ejecute logout despues de que el componente se haya desmontado y asi evitar que si un usuario se loguea y luego se desloguea, el timer de logout del primer login no afecte al segundo login
    }, [token]);


    return (
        <AuthContext.Provider value={{user, token, login, logout}}>
            {children}
        </AuthContext.Provider>
    )

   
}