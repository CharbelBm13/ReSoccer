import {Header} from "../../components/Header.jsx";
import {Footer} from "../../components/Footer.jsx";
import { useAuth } from "../../Context/useAuth.jsx";

import {AdminProfile} from "./components/AdminProfile.jsx";
import {UserProfile} from "./components/UserProfile.jsx";

import { useNavigate } from "react-router-dom";
import "../../Css/profile.css";


export function Profile() {
    
    const { user } = useAuth();
    
    const navigate = useNavigate()


    if (!user) {
        navigate("/");
    }


    if ( user && user.role === 1 ){
        return (
            <AdminProfile />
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
    if ( user && user.role === 3 ){
        return (
            <UserProfile/>
        )
    }
}