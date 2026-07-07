import "../../Css/login.css";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

import {LoginForm} from "./components/LoginForm.jsx";

import { CgProfile } from "react-icons/cg";


import { useAuth } from "../../Context/useAuth.jsx";
import { loguear } from "./services/login.js";

export function Login(){

    const navigate = useNavigate();
    const { login } = useAuth();

    function onSubmit(data){
        loguear(data).then(result => {
            login(result.user, result.token);
            navigate("/");
        })
}

    
    
    return (
    
        <div className="page">
            <main className="login">
                <div className="login-content">
                       <div className="login-card">

                            <h1>Login</h1>

                             <CgProfile style={{ width: '60px', height: '60px' }}/>

                            <LoginForm onSubmit={onSubmit}/>

                        <Link to="/register">Registrate ahora</Link>

                       </div>
                </div>
            </main>
        
        </div>

)

}