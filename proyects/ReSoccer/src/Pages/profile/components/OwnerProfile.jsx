//import { useAuth } from "../../../Context/useAuth.jsx";


import { Header } from "../../../components/Header.jsx";
import { Footer } from "../../../components/Footer.jsx";
import { useProfileData } from "../hooks/useProfileData.jsx";
import { HeaderProfile } from "./HeaderProfile.jsx";
import {AllReserves} from "./AllReserves.jsx";


export function OwnerProfile() {

    const { reservasProximasDueño, reservasPasadasDueño, fields, setProximasReservas } = useProfileData();

    return (
                <div className="page">
                        <Header />
                        <main className="profile">
                            <HeaderProfile reservasProximas={reservasProximasDueño} reservasPasadas={reservasPasadasDueño} />
                            <AllReserves reservasProximas={reservasProximasDueño} reservasPasadas={reservasPasadasDueño} fields={fields} setProximasReservas={setProximasReservas} />
                        </main>
                        <Footer/>
                    </div>
            )
}