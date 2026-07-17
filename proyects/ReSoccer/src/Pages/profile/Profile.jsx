import {Header} from "../../components/Header.jsx";
import {Footer} from "../../components/Footer.jsx";
import { useAuth } from "../../Context/useAuth.jsx";
import {useEffect, useState} from "react";
import { ListOfUsers } from "./components/ListOfUsers.jsx";

import { useNavigate } from "react-router-dom";

import {getUsers} from "./services/getUsers.js";




import "../../Css/profile.css";
export function Profile() {
    
    const { user,token,logout } = useAuth();
    const [usuarios, setUsuarios] = useState([]);
    const navigate = useNavigate()

    useEffect(() => {
        getUsers(token).then(users => setUsuarios(users))
        .catch(err => {

            if (err.message === "Unauthorized") {
                logout();
                navigate("/");
            }

        });
    }, []); 



    if ( user && user.role === 1 ){
        return (
            <div className="page">
                <Header />
                <main className="profile">
                    <h1>Bienvenido Administrador</h1>
                   <ListOfUsers users={usuarios} setUsuarios={setUsuarios}/>
                </main>
                <Footer/>
            </div>
        )
    } if ( user && user.role === 2 ){
        return (
            <div className="page">
                    <Header />
                    <main className="profile">
                        <h1>Bienvenido {user.name} {user.lastname}</h1>
                    </main>
                    <Footer/>
                </div>
        )
    }

        return (
            <div className="page">
                <Header />
                <main className="profile">
                   
                </main>
                <Footer/>
            </div>
        )        
}