
import { eliminarReserva } from "../../profile/services/eliminarReserva.js";
import { RxPeople } from "react-icons/rx";
import { GrMapLocation } from "react-icons/gr";
import { TbClockHour9 } from "react-icons/tb";
import { CiCalendarDate } from "react-icons/ci";
import { MdOutlineCancel } from "react-icons/md";

import Swal from "sweetalert2";

export function ReserveCard({ reserva, field, setProximasReservas }) {
    const teams = field.players / 2;

    function handleDelete(reserve_id){
          Swal.fire({
            title: "¿Estas seguro de eliminar esta reserva?",
            showCancelButton: true,
            icon: "warning",
            confirmButtonText: "Si",
            cancelButtonText: `No`
          }).then((result)=>{
            if (result.isConfirmed){
            eliminarReserva(reserve_id).then(()=>{
                setProximasReservas(prev =>
                    prev.filter(reserva => reserva.reserve_id !== reserve_id)
                );
              
                Swal.fire({
                  title: "¡Eliminado!",
                  text: "La reserva ha sido eliminada correctamente.",
                  icon: "success"
                });
              })
            }
          });
       
      }


    return (
                    <div className="reserves-card" key={reserva.reserve_id}>
                        <div className="reserves-image">
                            <img src={field.img_url} alt={field.name} />
                        </div>
                        <div className="reserves-card-body">
    
                            <div className="reserves-card-header">
                                <h3>{field.name}</h3>
                                <p>Fútbol {teams} · {field.field_type}</p>
                            </div>
                            <div className="reserves-card-details">
                                <p className="logo"><RxPeople style={{ width: '20px', height: '20px',color: '#6EC1E4' }} /> {field.players} jugadores </p>
                                <p className="logo"><GrMapLocation style={{ width: '20px', height: '20px',color: '#6EC1E4' }} />{field.location}</p>
                                <p className="logo"><CiCalendarDate style={{ width: '20px', height: '20px',color: '#6EC1E4' }} /> {reserva.date}</p>
                                <p className="logo"><TbClockHour9 style={{ width: '20px', height: '20px',color: '#6EC1E4' }} /> {reserva.hour}</p>
                        </div>
    
                            <div className="reserves-card-footer">
                                <p> {field.price}€</p>
                                <button className="cancel-button logo" onClick={() => handleDelete(reserva.reserve_id)}><MdOutlineCancel style={{ width: '20px', height: '20px',color: 'red' }} /> Cancelar</button> 
    
                            </div>
                                                
                        </div>
                                            
                    </div>
                )
}
    