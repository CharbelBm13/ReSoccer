
import {Header} from "../../../components/Header.jsx";
import {Footer} from "../../../components/Footer.jsx";
import { HeaderProfile } from "./HeaderProfile.jsx";
import { ReserveCard } from "./ReserveCard.jsx";
import { ReserveCardPasadas } from "./ReserveCardPasadas.jsx";
import { LuCalendarX2 } from "react-icons/lu";
import { LuCalendarCheck2 } from "react-icons/lu";

import { useState } from "react";

import { useProfileData } from "../hooks/useProfileData.jsx";


export function UserProfile(){

    const [actuales, setActuales] = useState(true);


    const { proximasReservas, pasadasReservas, fields, setProximasReservas } = useProfileData();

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


}