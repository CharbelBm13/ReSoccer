import { useAuth } from "../../Context/useAuth.jsx";

import {AdminProfile} from "./components/AdminProfile.jsx";
import {UserProfile} from "./components/UserProfile.jsx";
import {OwnerProfile} from "./components/OwnerProfile.jsx";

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
            <OwnerProfile/>
        )
    }
    if ( user && user.role === 3 ){
        return (
            <UserProfile/>
        )
    }
}