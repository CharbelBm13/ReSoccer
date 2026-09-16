
import {Header} from "../../../components/Header.jsx";
import {Footer} from "../../../components/Footer.jsx";

import { HeaderProfile } from "./HeaderProfile.jsx";

import {AllReserves} from "./AllReserves.jsx";



import { useProfileData } from "../hooks/useProfileData.jsx";


export function UserProfile(){




    const { proximasReservas, pasadasReservas, fields, setProximasReservas } = useProfileData();

    return (
        <div className="page">
                        <Header />
                        <main className="profile">
                            
                            <HeaderProfile reservasProximas={proximasReservas} reservasPasadas={pasadasReservas} />
                            
                            <AllReserves reservasProximas={proximasReservas} reservasPasadas={pasadasReservas} fields={fields} setProximasReservas={setProximasReservas} />
                        </main>
                        <Footer/>
                    </div>
    )


}