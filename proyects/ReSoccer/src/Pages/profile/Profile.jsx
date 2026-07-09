import {Header} from "../../components/Header.jsx";
import {Footer} from "../../components/Footer.jsx";
import { useAuth } from "../../Context/useAuth.jsx";
import {useEffect, useState} from "react";
import { ListOfUsers } from "./components/ListOfUsers.jsx";

import {getUsers} from "./services/getUsers.js";



import "../../Css/profile.css";
export function Profile() {
    
    const { user,token } = useAuth();
    const [usuarios, setUsuarios] = useState([]);


    useEffect(() => {
        getUsers(token).then(users => setUsuarios(users))
    }, []); 



    if ( user && user.role === 1 ){
        return (
            <div className="page">
                <Header />
                <main className="profile">
                    <h1>Bienvenido Administrador</h1>
                   <ListOfUsers users={usuarios}/>
                </main>
                <Footer/>
            </div>
        )
    } if ( user && user.role === 1 ){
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