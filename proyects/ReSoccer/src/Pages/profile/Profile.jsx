import {Header} from "../../components/Header.jsx";
import {Footer} from "../../components/Footer.jsx";
import { useAuth } from "../../Context/useAuth.jsx";
import {useEffect, useState} from "react";

import { ListOfUsers } from "./components/ListOfUsers.jsx";
import {ReserveCard} from "./components/ReserveCard.jsx";
import {ReserveCardPasadas} from "./components/ReserveCardPasadas.jsx";
import { HeaderProfile } from "./components/HeaderProfile.jsx";



import { useNavigate } from "react-router-dom";

import {getUsers} from "./services/getUsers.js";
import {reservasUnicas} from "./services/reservasUnicas.js";
import {getFields} from "../home/services/getFields.js";

import { LuCalendarX2 } from "react-icons/lu";
import { LuCalendarCheck2 } from "react-icons/lu";


import "../../Css/profile.css";


export function Profile() {
    
    const { user,token,logout } = useAuth();
    const [usuarios, setUsuarios] = useState([]);
    const [proximasReservas, setProximasReservas] = useState([]);
    const [pasadasReservas, setPasadasReservas] = useState([]);
    const [actuales, setActuales] = useState(true);
    const [fields, setFields] = useState([]);
    const navigate = useNavigate()

    const fecha = new Date();
    const fechaActual = fecha.toISOString().split('T')[0];

    if (!user) {
        navigate("/");
    }

    useEffect(() => {
        getUsers(token).then(users => setUsuarios(users))
        getFields().then(fields => setFields(fields))
    }, []); 

    useEffect(() => {
        reservasUnicas(user.user_id, token).then(reservas => 
            {
                const proximas = reservas
                .filter(reserva => reserva.date >= fechaActual)
                .sort((a, b) => a.date.localeCompare(b.date));

                const pasadas = reservas.filter(reserva => reserva.date < fechaActual);
                setProximasReservas(proximas);
                setPasadasReservas(pasadas);
        })
        .catch(err => {
            if (err.message === "Unauthorized") {
                logout();
                navigate("/");
            }
        });
    }, []);




    if ( user && user.role === 1 ){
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
    } if ( user && user.role === 2 ){
        return (
            <div className="page">
                    <Header />
                    <main className="profile">
                        <h1>Bienvenido {user.name} {user.lastname}</h1>
                    </main>
                    <Footer/>
                </div>
        )
    }
    if ( user && user.role === 3 ){
        return (
            <div className="page">
                <Header />
                <main className="profile">
                    <HeaderProfile reservasProximas={proximasReservas} reservasPasadas={pasadasReservas} />
                    <div className="reserves-container">
                        <h2>Mis Reservas</h2>
                        <div className="reserves-filters">
                            <div className="reserves-active-buttons"> 
                                <button className={`logo ${actuales ? "active" : ""}`} onClick={() => setActuales(true)}><LuCalendarCheck2 style={{width: '15px', height: '15px',color: ' #1E293B'}} /> Próximas ({proximasReservas.length})</button>
                                <button className={`logo ${!actuales ? "active" : ""}`} onClick={() => setActuales(false)}><LuCalendarX2 style={{width: '15px', height: '15px',color: ' #1E293B'}} /> Pasadas ({pasadasReservas.length})</button>
                            </div>
                            
                        </div>
                        {actuales ? (
                            proximasReservas.length > 0 ? (
                                <div className="reserves-list">
                                    {proximasReservas.map(reserva =>{
                                        const field = fields.find(f => f.field_id === reserva.field_id);
                                        return <ReserveCard key={reserva.reserve_id} reserva={reserva} field={field} setProximasReservas={setProximasReservas} />
                                    })}
                                </div>
                            ) : (
                                <p>No tienes reservas próximas.</p>
                            )
                        ) : (
                            pasadasReservas.length > 0 ? (
                                <div className="reserves-list">
                                    {pasadasReservas.map(reserva =>{
                                        const field = fields.find(f => f.field_id === reserva.field_id);
                                        return <ReserveCardPasadas key={reserva.reserve_id} reserva={reserva} field={field} />
                                    })}
                                </div>
                            ) : (
                                <p>No tienes reservas pasadas.</p>
                            )
                        )}
                        
                    </div>
                </main>
                <Footer/>
            </div>
        )
    }else{
        return (
            <div className="page">
                <Header />
                <main className="profile">
                   <div className=""></div>
                </main>
                <Footer/>
            </div>
        )    
        
    }
}