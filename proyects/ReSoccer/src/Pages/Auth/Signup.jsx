import "../../Css/register.css";
import { useNavigate } from "react-router-dom";

import { RegisterForm } from "./components/RegisterForm";
import {insertar} from "./services/register.js";


export function Register(){

    const navigate = useNavigate();



    function onSubmit(data){
        insertar(data).then (() =>{
            alert("Registro realizado con éxito");
            navigate("/");
        })
        .catch(error => {
            console.log(error);
        });
    }

    

    
    
    return (
    
        <div className="page">
            <main className="register">
                <div className="register-content">
                       <div className="register-card">
                            <h1>register</h1>
                            <RegisterForm onSubmit={onSubmit}/>
                       </div>
                </div>
            </main>
        
        </div>

)

}