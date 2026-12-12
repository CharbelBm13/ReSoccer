import {Header} from "../../components/Header.jsx";
import {Footer} from "../../components/Footer.jsx";
import "../../Css/reserves.css";
import { ReservesTable } from "./components/ReservesTable.jsx";

export function Reserves() {
    return (
        <div className="page">
            <Header />
            <main className="reserves">
                <div className="reserves-header">
                    <h1>Reserva tu Campo</h1>
                    <p>Consulta la disponibilidad de nuestros campos de los proximos 10 días y realiza tu reserva de manera rápida y sencilla.</p>
                </div>
                
                <ReservesTable />
            </main>
            <Footer/>
        </div>
    )
}