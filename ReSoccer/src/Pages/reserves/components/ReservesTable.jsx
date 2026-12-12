import { useAuth } from "../../../Context/useAuth.jsx";
//import { TbClockHour9 } from "react-icons/tb"

import Swal from "sweetalert2"; //libreria simple para un mensaje de alerta cunaod se quiera eliminar a un usuario

import { useState,useEffect } from "react";
import {getFields} from "../../home/services/getFields.js";
import {enviarReserva} from "../services/enviarReserva.js";
import {obtenerReservas} from "../services/obtenerReservas.js";
import { useNavigate } from "react-router-dom";

import { useLocation } from "react-router-dom";


export function ReservesTable() {
  
    const {token,user} = useAuth()
    const { state } = useLocation(); // Obtener el estado pasado desde la página anterior, para asi saber que campo se selecciono y asi mostrarlo en la tabla de reservas

    const navigate = useNavigate();
    const [selectedCell, setSelectedCell] = useState(null);
    const [fields, setFields] = useState([]);
    const [selectedField, setSelectedField] = useState(state?.fields|| null);
    const [reservas, setReservas] = useState([]);

    const todayDate = new Date();

    const tenDays = [];
    const hours = selectedField ? fieldsHours(selectedField.hora_ini, selectedField.hora_fin) : []; // Crear el array de las horas concreto de cada campo, del seleccionado en concreto y si no hay ninguno (que por norma general siempre hay 1), pues tener un array vacio

    function fieldsHours(begin, end){
        const hours = []

        const startHour = parseInt(begin.split(":")[0]); // Se hace para que se pueda hacer uso de las horas dentro del for, ya que de la base de datos viene como 08:00 y para poder usarlo debe ser un entero
        const endHour = parseInt(end.split(":")[0]);

        for (let i = startHour; i <= endHour; i++) {
            const hour = i.toString().padStart(2, "0") + ":00"; // esto es para volverlo a hacer string y el padStart para añadir caracteres al incioo de la cadena en caso de que no llegue al minimo que se le impone y en caso de no llegar, ponerle un 0
            hours.push(hour);
        }

        return hours;

    }

    useEffect(() => {
        getFields().then(data => {
            setFields(data);
            if (!selectedField && data.length > 0) {
                setSelectedField(data[0]);
            }
        });
    }, []);

    useEffect(() => {
            obtenerReservas().then(data => {
            setReservas(data);
        });
        
    }, []);

    for (let i = 0; i < 10; i++) {
        const date = new Date(todayDate);
        date.setDate(todayDate.getDate() + i);
        const weekDay = date.toLocaleDateString("es-ES", { weekday: "short" });
        const month = date.toLocaleDateString("es-ES", { month: "short" });

        tenDays.push({
            fullDate: new Date(date),
            date: date.toLocaleDateString("es-ES", { day: "2-digit" }),
            weekDay: weekDay.charAt(0).toUpperCase() + weekDay.slice(1),
            month: month.charAt(0).toUpperCase() + month.slice(1),
        });
    }


    function handleConfirmReservation({field_id, date, hour}) {
        if (!user || !token) {
        Swal.fire({ // Mensaje de alerta para que el usuario inicie sesión antes de poder hacer una reserva
            icon: "warning",
            title: "Debes iniciar sesión",
            text: "Para realizar una reserva necesitas acceder a tu cuenta.",
            showCancelButton: true,
            confirmButtonText: "Iniciar sesión",
            cancelButtonText: "Cancelar",
            confirmButtonColor: "#22C55E"
        }).then(result => {
            if (result.isConfirmed) {
                navigate("/login");
            }
        });

        return;
    } 
        const fullDate = date.fullDate; 
        const reserva = { // Se crea un objeto reserva con los datos necesarios para enviarlo al backend y que se haga la reserva
            field_id,
            date: fullDate.toISOString().split("T")[0],
            hour
        };

          Swal.fire({ // Mensaje de alerta para confirmar la reserva antes de enviarla al backend
            title: "¿Estás seguro de confirmar la reserva?",
            showCancelButton: true,
            icon: "warning",
            confirmButtonText: "Si",
            cancelButtonText: `No`
          }).then((result)=>{
            if (result.isConfirmed){
               
            enviarReserva(reserva,token).then(()=>{

                Swal.fire({ // Mensaje de alerta para informar al usuario que la reserva se ha realizado correctamente
                  title: "¡Reserva confirmada!",
                  text: "La reserva ha sido confirmada correctamente.",
                  icon: "success"
                });
                // Actualizar la lista de reservas después de confirmar
                obtenerReservas().then(data => {
                    setReservas(data);
                    setSelectedCell(null); // Reinicia la celda seleccionada después de confirmar la reserva
                });
              })
              .catch(error => {

                    Swal.fire({
                        title: "No se pudo realizar la reserva",
                        text: error.message,
                        icon: "error",
                        confirmButtonText: "Aceptar"
                    });

                    obtenerReservas().then(data => {
                        setReservas(data);
                        setSelectedCell(null);
                    });
            })}
          });
       
      }

     

    return (
    <div>
        <div className="header-reserves"> 
            <div className="select-fields">
                <label htmlFor="field-select">Selecciona un campo:</label>
                <select className ="select max-w-sm appearance-none"
                    id="field-select"
                    value={selectedField?.name || ""}
                    onChange={(e) => {
                        const fieldName = e.target.value;
                        const field = fields.find((f) => f.name === fieldName);
                        setSelectedField(field);
                        setSelectedCell(null); // Reinicia la celda seleccionada cuando se cambia el campo
                    }}
                >
                    {fields.map((field) => (
                        <option key={field.field_id} value={field.name}>
                            {field.name}
                        </option>
                    ))}
                </select>
            </div>

            <div className="header-legend">
                <p>🟢 Disponible </p>
                <p>🔴 Ocupado </p>
                <p>🔵 Seleccionado </p>
            </div>
        </div>
        
        <div className="relative overflow-x-auto rounded-2xl border box-shadow p-px">
            <table className="min-w-max text-sm text-left text-gray-600 border-collapse">
                <thead className="  text-gray-700">
                <tr>
                    <th className="px-8  font-semibold">
                        
                    </th>
                    <th className="px-8  font-semibold">
                        <div className="flex h-24 flex-col items-center justify-center">
                            <span>{tenDays[0].weekDay}</span> 
                            <p>{tenDays[0].date}</p> 
                            <span>{tenDays[0].month}</span>
                        </div>
                    </th>
                    <th className="px-8  font-semibold"><div className="flex h-24 flex-col items-center justify-center"><span>{tenDays[1].weekDay}</span> <p>{tenDays[1].date}</p> <span>{tenDays[1].month}</span></div></th>
                    <th className="px-8  font-semibold"><div className="flex h-24 flex-col items-center justify-center"><span>{tenDays[2].weekDay}</span> <p>{tenDays[2].date}</p> <span>{tenDays[2].month}</span></div></th>
                    <th className="px-8  font-semibold"><div className="flex h-24 flex-col items-center justify-center"><span>{tenDays[3].weekDay}</span> <p>{tenDays[3].date}</p> <span>{tenDays[3].month}</span></div></th>
                    <th className="px-8  font-semibold"><div className="flex h-24 flex-col items-center justify-center"><span>{tenDays[4].weekDay}</span> <p>{tenDays[4].date}</p> <span>{tenDays[4].month}</span></div></th>
                    <th className="px-8  font-semibold"><div className="flex h-24 flex-col items-center justify-center"><span>{tenDays[5].weekDay}</span> <p>{tenDays[5].date}</p> <span>{tenDays[5].month}</span></div></th>
                    <th className="px-8  font-semibold"><div className="flex h-24 flex-col items-center justify-center"><span>{tenDays[6].weekDay}</span> <p>{tenDays[6].date}</p> <span>{tenDays[6].month}</span></div></th>
                    <th className="px-8  font-semibold"><div className="flex h-24 flex-col items-center justify-center"><span>{tenDays[7].weekDay}</span> <p>{tenDays[7].date}</p> <span>{tenDays[7].month}</span></div></th>
                    <th className="px-8  font-semibold"><div className="flex h-24 flex-col items-center justify-center"><span>{tenDays[8].weekDay}</span> <p>{tenDays[8].date}</p> <span>{tenDays[8].month}</span></div></th>
                    <th className="px-8  font-semibold"><div className="flex h-24 flex-col items-center justify-center"><span>{tenDays[9].weekDay}</span> <p>{tenDays[9].date}</p> <span>{tenDays[9].month}</span></div></th>
                </tr>
                </thead>
            
                <tbody className=" divide-y divide-gray-200">
                    {hours.map((hour) => (
                        <tr
                        key={hour}
                        className="border-b border-gray-200 hover:bg-gray-50 transition-colors"
                        >
                        <td className="table-cell px-8 py-5">
                            {hour}
                        </td>
                        {tenDays.map((day) => {

                            const fullDate = day.fullDate.toISOString().split("T")[0];

                            const ocupada = reservas.some( //comprueba si esta la celda ocupada 
                                reserva =>
                                    reserva.date === fullDate && 
                                    reserva.hour === hour &&
                                    reserva.field_id === selectedField?.field_id
                            );
                            return (
                                <td key={`${day.date}-${hour}`} className="table-cell px-8 py-5">
                                    <button //dependiendo de si esa casilla tiene o no reserva previa, el boton tendra un comportamiento u otro
                                        disabled={ocupada} 
                                        className={`reserve-button ${ocupada ? "button-occupied " : selectedCell?.day?.date === day.date && selectedCell?.hour === hour ? "button-selected": "button-not-selected"}`}
                                        onClick={() => setSelectedCell({day, hour})}
                                    >{ocupada ? "Reservado" : selectedCell?.day?.date === day.date && selectedCell?.hour === hour ? "✓" : "Libre"}</button>
                                </td>
                            );
                        })}
                        
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>

         <div className="relative overflow-x-auto rounded-2xl border box-shadow p-px reserve-data">
            <div className="reserve-data-content">
                
                <div className="selected-cell-info">
                    {selectedCell ? ( //dependiendo del valor que tenga el estado, mostrará o no la información
                        <p>{selectedField?.name}: {selectedCell.day.weekDay} {selectedCell.day.date} {selectedCell.day.month} a las {selectedCell.hour}</p>
                    ) : (
                        <p>No has seleccionado ninguna celda</p>
                    )}
                </div>
                <button disabled={!selectedCell} className={`confirm-button ${selectedCell ? "": "disabled"}`} onClick={() => handleConfirmReservation({field_id: selectedField?.field_id, date: selectedCell?.day, hour: selectedCell?.hour})} >Confirmar Reserva</button>
            </div>
           
         </div>
    </div>
    

    
    )
        
}