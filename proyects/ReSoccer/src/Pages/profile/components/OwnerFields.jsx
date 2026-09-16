import { useState, useEffect } from "react";
import {useAuth} from "../../../Context/useAuth.jsx";

import { getOwnerFields } from "../services/ownerFields";

import { RxPeople } from "react-icons/rx";
import { GrMapLocation } from "react-icons/gr";
import { TbClockHour9 } from "react-icons/tb";
import { RiMoneyEuroBoxLine } from "react-icons/ri";

import { useNavigate } from "react-router-dom";

export function OwnerFields() {

    const [ownerFields, setOwnerFields] = useState([]);
    const {token} = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        if (token) {
            getOwnerFields(token)
                .then(data => {
                    console.log("Fetched owner fields:", data);
                    setOwnerFields(data);
                })
                .catch(error => console.error(error));
        }
    }, [token]);

    return (
        <div className="owner-fields-container">
            <div className="owner-fields-header">
                <h1>Mis Campos</h1>
                <p>Aquí puedes ver y gestionar todos los campos que posees.</p>
                <hr></hr>
            </div>

            <div className="owner-fields-list">
                {ownerFields.map((field) => {
                const teams = field.players / 2; 
                const horario = field.hora_ini + " - " + field.hora_fin;
                return(
                    <div key={field.id} className="owner-field-card">
                        <img src={field.img_url} alt={field.name} />
                        <div className="owner-field-card-body">

                            <h3>Fútbol {teams} - {field.field_type}</h3>
                            <h2>{field.name}</h2>
                            <p className="owner-field-card-description">{field.description}</p>

                            <div className="owner-field-card-details">
                                <p className="logo"><RxPeople style={{ width: '20px', height: '20px',color: '#6EC1E4' }} /> {field.players} jugadores </p>
                                <p className="logo"><GrMapLocation style={{ width: '20px', height: '20px',color: '#6EC1E4' }} />{field.location}</p>
                                <p className="logo"><RiMoneyEuroBoxLine style={{ width: '20px', height: '20px',color: '#6EC1E4' }} /> {field.price} €</p>
                                <p className="logo"><TbClockHour9 style={{ width: '20px', height: '20px',color: '#6EC1E4' }} /> {horario}</p>
                            </div>
                            <hr />
                        </div>
                        <button onClick={() => {navigate(`/fields/edit/${field.field_id}`, {
                            state: field
                        });
                        }}>Editar</button>
                    </div>
                )}
                )}
            </div>
        </div>
    );
}






