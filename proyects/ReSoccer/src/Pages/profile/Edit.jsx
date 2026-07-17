import "../../Css/editform.css";
import { useNavigate } from "react-router-dom";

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

        editar(id, data, token).then (() =>{
            alert("Cambio realizado con éxito");
            navigate("/profile");
            
        })
        .catch(error => {
            console.log(error);
        });
    }

    if(user.role === 1){
       return (
        <div className="page">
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
                
                </div>
    ) 
    }else{
        navigate ("/")
    }
    
}