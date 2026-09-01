import { useAuth } from "../../../Context/useAuth.jsx";
import {useEffect, useState} from "react";
import { useNavigate } from "react-router-dom";
import { reservasUnicas } from "../services/reservasUnicas.js";
import { getFields } from "../../home/services/getFields.js";
import { reservasUnicasDueño } from "../services/reservasUnicasDueño.js";
import { obtenerReservas } from "../../reserves/services/obtenerReservas.js";



const fecha = new Date();
const fechaActual = fecha.toISOString().split('T')[0];


export function useProfileData() {
    const { user, token, logout } = useAuth();
    const [proximasReservas, setProximasReservas] = useState([]);
    const [pasadasReservas, setPasadasReservas] = useState([]);
    const[reservasProximasDueño, setReservasProximasDueño] = useState([]);
    const[reservasPasadasDueño, setReservasPasadasDueño] = useState([]);
    const [proximasReservasTotales, setProximasReservasTotales] = useState([]);
    const [pasadasReservasTotales, setPasadasReservasTotales] = useState([]);
    const [fields, setFields] = useState([]);
    const navigate = useNavigate();


    useEffect(() => {
            getFields().then(fields => setFields(fields))
        }, []); 
    
    useEffect(() => {
            reservasUnicas(user.user_id, token).then(reservas => 
                {
                    const proximas = reservas
                    .filter(reserva => reserva.date >= fechaActual)
                    .sort((a, b) => a.date.localeCompare(b.date));
    
                    const pasadas = reservas.filter(reserva => reserva.date < fechaActual);
                    setProximasReservas(proximas);
                    setPasadasReservas(pasadas);
            })
            .catch(err => {
                if (err.message === "Unauthorized") {
                    logout();
                    navigate("/");
                }
            });
    }, []);

    useEffect(() => {
        reservasUnicasDueño(token).then(reservas => {
            if (reservas.length === 0) {
                console.log("No hay reservas");
            } else {
                console.log("Hay", reservas.length, "reservas");
            }
            const proximas = reservas.filter(reserva => reserva.date >= fechaActual);

            const pasadas = reservas.filter(reserva => reserva.date < fechaActual);
            setReservasProximasDueño(proximas);
            setReservasPasadasDueño(pasadas);
        })
        .catch(err => {
            if (err.message === "Unauthorized") {
                logout();
                navigate("/");
            }
        });
    }, []);

    useEffect(() => {
        obtenerReservas().then(reservas => {
            const proximas = reservas.filter(reserva => reserva.date >= fechaActual);
            const pasadas = reservas.filter(reserva => reserva.date < fechaActual);
            setProximasReservasTotales(proximas);
            setPasadasReservasTotales(pasadas);
        })
        .catch(err => {
            if (err.message === "Unauthorized") {
                logout();
                navigate("/");
            }
        });
    }, []);



    return {
        proximasReservas,
        setProximasReservas,
        pasadasReservas,
        setPasadasReservas,
        fields,
        reservasProximasDueño,
        setReservasProximasDueño,
        reservasPasadasDueño,
        setReservasPasadasDueño,
        proximasReservasTotales,
        setProximasReservasTotales,
        pasadasReservasTotales,
        setPasadasReservasTotales
    };
}