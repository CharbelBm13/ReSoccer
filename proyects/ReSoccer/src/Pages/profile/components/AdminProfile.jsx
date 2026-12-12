import { useState, useEffect } from "react";
import { getUsers } from "../services/getUsers.js";
import { useAuth } from "../../../Context/useAuth.jsx";

import { useNavigate } from "react-router-dom";



import { Header } from "../../../components/Header.jsx";
import { Footer } from "../../../components/Footer.jsx";
import { ListOfUsers } from "./ListOfUsers.jsx";
import { AddField } from "./AddField.jsx";
import { HeaderProfile } from "./HeaderProfile.jsx";
import { useProfileData } from "../hooks/useProfileData.jsx";
import {addField} from "../services/addField.js";

import Swal from "sweetalert2";

import { FiUsers } from "react-icons/fi";
import { MdOutlineAddBox } from "react-icons/md";



export function AdminProfile() {
    
    const { token, logout } = useAuth();
    const [usuarios, setUsuarios] = useState([]);
    const [showUsers, setShowUsers] = useState(true);
    const navigate = useNavigate();
    const { proximasReservasTotales, pasadasReservasTotales } = useProfileData();


    function onSubmit(data){
            addField(data, token).then (() =>{
                Swal.fire({
                icon: "success",
                title: "¡Campo añadido con éxito!",
                text: "El campo ha sido añadido correctamente",
                showConfirmButton: false,
                timer: 1500
            }).then(() => {
                window.location.reload();
            });
            })
            .catch(error => {
                console.log(error);
            });
        }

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
                        <div className="reserves-active-buttons"> 
                            <button className={`logo ${showUsers ? "active" : ""}`} onClick={() => setShowUsers(true)}><FiUsers style={{width: '15px', height: '15px',color: ' #1E293B'}} /> Usuarios </button>
                            <button className={`logo ${!showUsers ? "active" : ""}`} onClick={() => setShowUsers(false)}><MdOutlineAddBox style={{width: '15px', height: '15px',color: ' #1E293B'}} /> Añadir Campo</button>
                        </div>
                        {showUsers ? (
                            <ListOfUsers users={usuarios} setUsuarios={setUsuarios}/>
                        ) : (
                            <AddField onSubmit={onSubmit} />
                        )}

                    </main>
                    <Footer/>
                </div>
            )


}