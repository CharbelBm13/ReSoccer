import { useState, useEffect } from "react";
import { getUsers } from "../services/getUsers.js";
import { useAuth } from "../../../Context/useAuth.jsx";

import { useNavigate } from "react-router-dom";



import { Header } from "../../../components/Header.jsx";
import { Footer } from "../../../components/Footer.jsx";
import { ListOfUsers } from "./ListOfUsers.jsx";
import { HeaderProfile } from "./HeaderProfile.jsx";
import { useProfileData } from "../hooks/useProfileData.jsx";

export function AdminProfile() {
    
    const { token, logout } = useAuth();
    const [usuarios, setUsuarios] = useState([]);
    const navigate = useNavigate();
    const { proximasReservasTotales, pasadasReservasTotales } = useProfileData();

    useEffect(() => {
            getUsers(token).then(users => setUsuarios(users)).catch(err => {
                if (err.message === "Unauthorized") {
                    logout();
                    navigate("/");
                }
            });
    
        }, []); 


    return (
                <div className="page">
                    <Header />
                   
                    <main className="profile">

                         <HeaderProfile reservasProximas={proximasReservasTotales} reservasPasadas={pasadasReservasTotales} />
                       <ListOfUsers users={usuarios} setUsuarios={setUsuarios}/>
                    </main>
                    <Footer/>
                </div>
            )


}