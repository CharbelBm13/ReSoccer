import "../Css/header.css";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { SideMenu } from "./SideMenu";

import { GiSoccerBall } from "react-icons/gi";

import { useAuth } from "../Context/useAuth.jsx";

export function Header() {

    const { user, logout } = useAuth();
    const [menu,setMenu] = useState(false);

    useEffect (() =>{

        document.body.style.overflow = menu ? 'hidden': 'auto'; /* PARA QUE NO SEA POSIBLE SCROLLEAR HACIA ABAJO CUANDO ESTE EL MENU LATERAL */
 
    },[menu])

    return (
        <header className="header">

            <div className="logo">
               <GiSoccerBall style={{ width: '40px', height: '40px',color: '#6EC1E4' }} />
                <h1>ReSoccer</h1>
            </div>

            <nav className="nav-links">  
                    <Link to="/">Inicio</Link>
                    <Link to="/fields">Campos</Link>
                    <Link to="/reserves">Reservas</Link>
                    {user && (<Link to="/profile">Perfil</Link>)}
            </nav>

            <div className="login-button">
                {user ? (
                    <div>
                        <button onClick={logout}>Cerrar Sesión</button>
                    </div>
                ) : (
                    <Link to="/login"><button>Iniciar Sesión</button> </Link>
                )}
            </div>
            <button className="side-menu-button" onClick={() => setMenu(!menu)}> {/* CAMBIA EL ESTADO EN EL QUE ESTA EL MENU, SI ESTA O NO ACTIVO, AL PULSAR EL BOTON */}
                ☰
            </button>

            {menu && (<div className="overlay"/>)} {/* RENDERIZADO CONDICIONAL, SE ACTIVA EL OVERLAY OSCURO CUANDO ESTA EL MENU ACTIVO */}
            <SideMenu show = {menu} setShow = {setMenu}/> {/* LLAMADA AL COMPONENTE DEL MENU LATERAL */}
        </header>

        
    )
}