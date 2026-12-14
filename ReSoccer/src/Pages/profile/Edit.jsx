import "../../Css/editform.css";
import { useNavigate } from "react-router-dom";

import {Header} from "../../components/Header.jsx";
import {Footer} from "../../components/Footer.jsx";

import Swal from "sweetalert2";

import { EditForm } from "./components/EditForm";
import { useAuth } from "../../Context/useAuth.jsx";
import {editar} from "./services/editar.js"
import { useParams,useLocation } from "react-router-dom";


export function Edit() {

    const { state: usuario } = useLocation(); //para recoger los valores del usuario que se enviaron desde la lista de usuarios
    const {token,user} = useAuth()
    const { id } = useParams()
    const navigate = useNavigate()

    function onSubmit(data) {
    Swal.fire({
        title: "¿Estás seguro de querer editar este usuario?",
        showCancelButton: true,
        icon: "warning",
        confirmButtonText: "Sí",
        cancelButtonText: "No"
    }).then((result) => {
        if (result.isConfirmed) {
            editar(id, data, token)
                .then(() => {
                    navigate("/profile");

                    Swal.fire({
                        title: "¡Editado!",
                        text: "El usuario ha sido editado correctamente.",
                        icon: "success"
                    });
                })
                .catch(error => {
                    console.error("Error al editar el usuario:", error);

                    Swal.fire({
                        title: "Error",
                        text: "Hubo un error al editar el usuario.",
                        icon: "error"
                    });
                });
        }
    });
}

    if(user.role === 1){
       return (
        <div className="page">
                    <Header />
                    <main className="edit">
                        <div className="edit-content">
                               <div className="edit-card">
                                    <h1>Editar Usuario</h1>
                                    <EditForm 
                                    usuario={usuario}
                                    onSubmit={onSubmit}/>
                               </div>
                        </div>
                    </main>
                    <Footer />
                </div>
    ) 
    }else{
        navigate ("/")
    }
    
}