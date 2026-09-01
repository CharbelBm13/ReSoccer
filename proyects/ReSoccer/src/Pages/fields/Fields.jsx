import {Header} from "../../components/Header.jsx";
import {Footer} from "../../components/Footer.jsx";
import {getFields} from "../home/services/getFields.js";
import { useNavigate } from "react-router-dom";

import { GrMapLocation } from "react-icons/gr";
import { RxPeople } from "react-icons/rx";

import "../../Css/fields.css";

import {useEffect, useState} from "react";


export function Fields() {

    const navigate = useNavigate();
    const [fields, setFields] = useState([]);

    useEffect(() => {
        getFields().then((data) => {
            setFields(data);
        });
    }, []);

    function handleField(fields){
        navigate("/reserves",{
            state: {fields}
        })
    }

return (
    <div className="page">
        <Header />
        <main className="fields">
            <h1 className="text-5xl font-bold text-red-500">
                Campos de Futbol
            </h1>
            <p>Bienvenido a la página de campos.</p>

            <div className="fields-container">
                {fields.map((field,index) => {
                    const teams = field.players / 2;
                    return (
                        <div key={field.id} className={`field-card ${index % 2 === 0 ? '' : 'reverse'}`}>
                            <div className="field-image">
                                <img src={field.img_url} alt={field.name} />
                            </div>
                            <div className="field-info">
                                <h3>Fútbol {teams} - {field.field_type}</h3>
                                <h1>{field.name}</h1>
                                <p>{field.description}</p>
                                <p className="logo" style={{color:'#1E293B'}}><GrMapLocation style={{ width: '20px', height: '20px',color: '#6EC1E4' }} /> {field.location}</p>
                                <p className="logo" style={{color:'#1E293B'}}><RxPeople style={{ width: '20px', height: '20px',color: '#6EC1E4' }} /> {field.players} jugadores</p>

                                <div className="field-reserve">
                                    <p className="price">{field.price}€<span className="price-unit">/hora</span></p>
                                    <button className="reserve-button" onClick={() => handleField(field)}>Reservar Campo</button>
                                </div>
                            </div>
                            
                        </div>
                    );
                })}
            </div>
        </main>
        <Footer/>
    </div>
)

}