import {Link} from "react-router-dom";

import { AiOutlineClose } from "react-icons/ai";
import { IoIosFootball } from "react-icons/io";
import { IoHomeOutline } from "react-icons/io5";
import { PiCalendarCheck } from "react-icons/pi";
import { IoCallOutline } from "react-icons/io5";
import { CiUser } from "react-icons/ci";


import { useAuth } from "../Context/useAuth.jsx";


export function SideMenu({ show,setShow }) {

    const { user, logout } = useAuth();

    return (
        <div className={`side-menu ${show ? "show" : ""}`}>

            <div className="side-menu-header">

                <span >
                    <IoIosFootball style={{ width: '6.0vw', height: '6.0vw',color: '#6EC1E4' }} />
                    ReSoccer 
                </span>


                <button className="close-button"  onClick={() => setShow(false)}>
                    <AiOutlineClose />
                </button>


            </div>
            

            <nav >
                <ul>
                    <li>
                        <Link to="/">
                            <IoHomeOutline />
                            Inicio
                        </Link>
                    </li>

                    <li>
                        <Link to="/fields">
                            <IoIosFootball /> 
                            Campos
                        </Link>
                    </li>

                    <li>
                        <Link to="/reserves">
                            <PiCalendarCheck />
                            Reservas
                        </Link>
                    </li>  

                    <li>
                        <Link to ="/">
                            <IoCallOutline/>
                            Contacto
                        </Link>
                    </li>     

                    {user && (
                        <li>
                            <Link to="/profile">
                                <CiUser />
                                Perfil
                            </Link>
                        </li>
                    )}
                </ul>

            </nav>

            <div className="side-menu-login">
                {user ? (
                    <Link to="/"><button onClick={logout}>Cerrar Sesión</button> </Link>
                ) : (
                    <Link to="/login"><button>Iniciar Sesión</button> </Link>
                )}
            </div>

        </div>
        
    )


}
