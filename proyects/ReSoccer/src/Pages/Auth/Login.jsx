import "../../Css/login.css";
import "@fontsource/geist-sans";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

import {LoginForm} from "./components/LoginForm.jsx";

//import { CgProfile } from "react-icons/cg";
import { GiSoccerBall } from "react-icons/gi";


import { useAuth } from "../../Context/useAuth.jsx";
import { loguear } from "./services/login.js";

export function Login(){

    const navigate = useNavigate();
    const { login } = useAuth();

    function onSubmit(data){
        loguear(data).then(result => {
            login(result.user, result.token);
            Swal.fire({
                            icon: "success",
                            title: "¡Inicio de sesión correcto!",
                            text: "Bienvenido a ReSoccer",
                            showConfirmButton: false,
                            timer: 1500
                        }).then(() => {    
                             navigate("/")});
                }).catch(error => 
                    Swal.fire({
                icon: "error",
                title: "Error al iniciar sesión",
                text: error.message,
                confirmButtonText: "Aceptar",
                confirmButtonColor: "#22C55E"
            }));
}

    
    
    return (
    
        <div className="page">
            <main className="login">

                <div className="login-background">
                        <div className="logo">
                            <Link to="/" className="logo-link"><GiSoccerBall style={{ width: '40px', height: '40px',color: '#6EC1E4' }} />
                            <h2>ReSoccer</h2></Link>
                        </div>

                        <div className="login-description"> 
                            <h1>Realiza tu reserva de campo en un instante</h1>

                            <p>Se partícipe de este gran proyecto para reservar tus campos de fútbol de una manera más rapida</p>
                        </div>
                </div>

                <div className="login-content">
                       <div className="login-card">

                        <div className="logo hidden">
                            <Link to="/" className="logo-link"><GiSoccerBall style={{ width: '70px', height: '70px',color: '#22C55E' }} />
                            </Link>
                        </div>

                            <h1>Inicia Sesión</h1>

                             <p style={{marginBottom: "2rem", color: "#64748b"}}>Accede a tu cuenta para poder reservar nuestros campos</p>

                            <LoginForm onSubmit={onSubmit}/>

                        <div className="login-end">
                            <p>¿No tienes cuenta aún? </p>
                            <Link to="/register" style={{color:"#22C55E",textDecoration:"none"}}>Registrate ahora</Link>
                        </div>

                       </div>
                </div>
            </main>
        
        </div>

)

}