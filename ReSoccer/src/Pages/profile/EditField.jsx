import { useAuth } from "../../Context/useAuth.jsx";
import { useParams,useLocation,useNavigate } from "react-router-dom";
import {Header} from "../../components/Header.jsx";
import {Footer} from "../../components/Footer.jsx";
import { HeaderProfile } from "./components/HeaderProfile.jsx";
import { useProfileData } from "./hooks/useProfileData.jsx";
import { EditFieldForm } from "./components/EditFieldForm.jsx";
import {editField} from "./services/editField.js";
import Swal from "sweetalert2"; //libreria simple para un mensaje de alerta cunaod se quiera eliminar a un usuario
import { Navigate } from "react-router-dom";

import "../../Css/profile.css";
import "../../Css/editfield.css";



export function EditField() {
    
    const { reservasProximasDueño, reservasPasadasDueño } = useProfileData();
    const { field_id } = useParams();
    const { state: field } = useLocation(); //para recoger los valores del campo que se enviaron desde la lista de campos del dueño
    const { token,user } = useAuth();
    const navigate = useNavigate();


    if (!user || user.role !== 2) {
      return <Navigate to="/" replace />;
    }
    
    function onSubmit(data){
          Swal.fire({
            title: "¿Estas seguro de querer editar este campo?",
            showCancelButton: true,
            icon: "warning",
            confirmButtonText: "Si",
            cancelButtonText: `No`
          }).then((result)=>{
            if (result.isConfirmed){
            editField(data, token, field_id)
              .then(() => {
                navigate(`/profile`);
                Swal.fire({
                  title: "¡Editado!",
                  text: "El campo ha sido editado correctamente.",
                  icon: "success"
                });
              })
              .catch(error => {
                console.error("Error updating field:", error);
                Swal.fire({
                  title: "Error",
                  text: "Hubo un error al editar el campo.",
                  icon: "error"
                });
              });
            }
          });
       
      }
  return (
    <div className="page">
      <Header />
        <main className="edit-field">
            <HeaderProfile reservasProximas={reservasProximasDueño} reservasPasadas={reservasPasadasDueño} />
            <h1>Editar Campo</h1>
            <EditFieldForm field={field} onSubmit={onSubmit} />
        </main>
      <Footer />
    </div>
  );
}