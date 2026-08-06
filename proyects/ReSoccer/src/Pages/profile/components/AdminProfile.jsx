import { useState, useEffect } from "react";
import { getUsers } from "../services/getUsers.js";
import { useAuth } from "../../../Context/useAuth.jsx";

import { Header } from "../../../components/Header.jsx";
import { Footer } from "../../../components/Footer.jsx";
import { ListOfUsers } from "./ListOfUsers.jsx";

export function AdminProfile() {
    const { token } = useAuth();
    const [usuarios, setUsuarios] = useState([]);

    useEffect(() => {
            getUsers(token).then(users => setUsuarios(users))
    
        }, []); 


    return (
                <div className="page">
                    <Header />
                    <main className="profile">
                        <h1>Bienvenido Administrador</h1>
                       <ListOfUsers users={usuarios} setUsuarios={setUsuarios}/>
                    </main>
                    <Footer/>
                </div>
            )


}