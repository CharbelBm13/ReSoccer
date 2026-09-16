import "../Css/footer.css";
import { GiSoccerBall } from "react-icons/gi";
import { GrMapLocation } from "react-icons/gr";
import { FiPhone } from "react-icons/fi";
import { MdMailOutline } from "react-icons/md";


export function Footer (){


    return (

        <footer className="footer">

            <div className="footer-sections">

                <div className="footer-mid">
                    <h2>Horarios</h2>
                    <p>
                        Lunes a Viernes: 8:00-23:00
                    </p>
                    <p>
                        Sábados: 9:00-00:00
                    </p>
                    <p>
                        Domingos: 10:00-22:00
                    </p>
                </div>

                <div className="footer-drch">
                    <h2>Contacto</h2>
                    <div className="footer-logo">
                        <GrMapLocation style={{ width: '20px', height: '20px',color: '#6EC1E4' }} />
                        <p>C/Medina nº69 4</p>
                    </div>
                    <div className="footer-logo">
                        <FiPhone style={{ width: '20px', height: '20px',color: '#6EC1E4' }} />
                        <p>+34 622656657</p>
                    </div>
                    <div className="footer-logo">
                        <MdMailOutline style={{ width: '20px', height: '20px',color: '#6EC1E4' }} />
                        <p>charbelboueri123@gmail.com</p>
                    </div>
                </div>

                <div className="footer-izq">
                    <div className="footer-logo">
                        <GiSoccerBall style={{ width: '40px', height: '40px',color: '#6EC1E4' }} />
                        <h2>ReSoccer</h2>
                    </div>
                    <p>Tu lugar de confianza para reservar tus campos favoritos de Jerez, juega cuando y donde quieras.</p>
                </div>

            </div>
            <hr></hr>
            <div className="footer-copy">
                <p>&copy; 2026 ReSoccer. Todos los derechos reservados.</p>
            </div>
        </footer>

    )

}