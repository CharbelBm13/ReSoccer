//import { useAuth } from "../../../Context/useAuth.jsx";


import { Header } from "../../../components/Header.jsx";
import { Footer } from "../../../components/Footer.jsx";
import { useProfileData } from "../hooks/useProfileData.jsx";
import { HeaderProfile } from "./HeaderProfile.jsx";
import {AllReserves} from "./AllReserves.jsx";
import {useState} from "react";
import { OwnerFields } from "./OwnerFields.jsx";

import { TbReservedLine } from "react-icons/tb";
import { GiSoccerField } from "react-icons/gi";


export function OwnerProfile() {

    const { reservasProximasDueño, reservasPasadasDueño, fields, setProximasReservas } = useProfileData();

    const [showReserves, setShowReserves] = useState(true);

    return (
                <div className="page">
                        <Header />
                        <main className="profile">
                            <HeaderProfile reservasProximas={reservasProximasDueño} reservasPasadas={reservasPasadasDueño} />

                            <div className="profile-buttons-container">
                                <div className="reserves-active-buttons"> 
                                    <button className={`logo ${showReserves ? "active" : ""}`} onClick={() => setShowReserves(true)}><TbReservedLine style={{width: '15px', height: '15px',color: ' #1E293B'}} /> Reservas </button>
                                    <button className={`logo ${!showReserves ? "active" : ""}`} onClick={() => setShowReserves(false)}><GiSoccerField style={{width: '15px', height: '15px',color: ' #1E293B'}} /> Mis Campos </button>
                                </div>
                            </div>
                                
                            {showReserves ? (
                                <AllReserves reservasProximas={reservasProximasDueño} reservasPasadas={reservasPasadasDueño} fields={fields} setProximasReservas={setProximasReservas} />
                            ) : (
                                <OwnerFields/>
                            )}
                        </main>
                        <Footer/>
                    </div>
            )
}