import {Header} from "../../components/Header.jsx";
import {Footer} from "../../components/Footer.jsx";
import "../../Css/reserves.css";
import { ReservesTable } from "./components/ReservesTable.jsx";

export function Reserves() {
    return (
        <div className="page">
            <Header />
            <main className="reserves">
                <h1>Reservas</h1>
                <p>Bienvenido a la página de reservas.</p>
                <ReservesTable />
            </main>
            <Footer/>
        </div>
    )
}