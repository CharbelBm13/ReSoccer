import { LuCalendarX2 } from "react-icons/lu";
import { LuCalendarCheck2 } from "react-icons/lu";

import { ReserveCard } from "./ReserveCard.jsx";
import { ReserveCardPasadas } from "./ReserveCardPasadas.jsx";

import { useState } from "react";
import { useAuth } from "../../../Context/useAuth.jsx";

export function AllReserves({ reservasProximas, reservasPasadas,fields, setProximasReservas }) {
    const [actuales, setActuales] = useState(true);
    const proximasReservas = reservasProximas;
    const pasadasReservas = reservasPasadas;
    const {user} = useAuth(); 

    return (
        <div className="reserves-container">
                                {user.role === 3 && (
                                    <div className="user-header">
                                        <h2>Mis Reservas</h2>
                                    </div> 
                                )}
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
    )
}