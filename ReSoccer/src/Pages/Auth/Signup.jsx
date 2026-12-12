import "../../Css/register.css";
import "@fontsource/geist-sans";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

import { RegisterForm } from "./components/RegisterForm";
import {insertar} from "./services/register.js";

import { GiSoccerBall } from "react-icons/gi";

export function Register(){

    const navigate = useNavigate();



    function onSubmit(data){
        insertar(data).then (() =>{
            alert("Registro realizado con éxito");
            navigate("/");
        })
        .catch(error => {
            console.log(error);
        });
    }

    

    
    
    return (
    
        <div className="page">
            <main className="register">
                <div className="register-background">
                        <div className="logo">
                            <Link to="/" className="logo-link"><GiSoccerBall style={{ width: '40px', height: '40px',color: '#6EC1E4' }} />
                            <h2>ReSoccer</h2></Link>
                        </div>

                        <div className="register-description"> 
                            <h1>Realiza tu reserva de campo en un instante</h1>

                            <p>Se partícipe de este gran proyecto para reservar tus campos de fútbol de una manera más rapida</p>
                        </div>
                </div>
                <div className="register-content">
                       <div className="register-card">

                            <div className="logo hidden">
                                <Link to="/" className="logo-link"><GiSoccerBall style={{ width: '30px', height: '30px',color: '#22C55E' }} />
                                <h2>ReSoccer</h2></Link>
                            </div>

                            
                            <h1>Crea tu Cuenta</h1>
                            <p style={{marginBottom: "2rem", color: "#64748b", fontWeight:"475"}}>Registrate totalmente gratis y reserva tus campos</p>
                            <RegisterForm onSubmit={onSubmit}/>

                            <div className="register-end">
                                <p>¿Tienes ya una cuenta? </p>
                                <Link to="/login" style={{color:"#22C55E",textDecoration:"none"}}>Inicia sesión</Link>
                            </div>

                       </div>
                </div>
            </main>
        
        </div>

)

}