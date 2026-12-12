import { RxPeople } from "react-icons/rx";
import { GrMapLocation } from "react-icons/gr";
import { TbClockHour9 } from "react-icons/tb";
import { CiCalendarDate } from "react-icons/ci";

import {useAuth} from "../../../Context/useAuth.jsx";

import { useNavigate } from "react-router-dom";

export function ReserveCardPasadas({ reserva, field }) {
    const teams = field.players / 2;
    const { user } = useAuth();

    const navigate = useNavigate();
    function handleField(fields){
        navigate("/reserves",{
            state: {fields}
        })
    }

    return (
                    <div className="reserves-card" key={reserva.reserve_id}>
                        <div className="reserves-image">
                            <img src={field.img_url} alt={field.name} />
                        </div>
                        <div className="reserves-card-body">
    
                            <div className="reserves-card-header">
                                <h3>{field.name}</h3>
                                <p>Fútbol {teams} · {field.field_type}</p>
                            </div>
                            <div className="reserves-card-details">
                                <p className="logo"><RxPeople style={{ width: '20px', height: '20px',color: '#6EC1E4' }} /> {field.players} jugadores </p>
                                <p className="logo"><GrMapLocation style={{ width: '20px', height: '20px',color: '#6EC1E4' }} />{field.location}</p>
                                <p className="logo"><CiCalendarDate style={{ width: '20px', height: '20px',color: '#6EC1E4' }} /> {reserva.date}</p>
                                <p className="logo"><TbClockHour9 style={{ width: '20px', height: '20px',color: '#6EC1E4' }} /> {reserva.hour}</p>
                        </div>
    
                            <div className="reserves-card-footer">
                                <p> {field.price}€</p>
                                <button className={`reserve-button logo ${user.role === 2 ? "button-occupied" : ""}`} onClick={() => handleField(field)}
                                    disabled={user.role === 2}
                                    > Volver a Reservar</button> 
    
                            </div>
                                                
                        </div>
                                            
                    </div>
                )
}
    