import {Header} from "../../components/Header.jsx";
import {Footer} from "../../components/Footer.jsx";
import { useAuth } from "../../Context/useAuth.jsx";
export function Profile() {
    
    const { user } = useAuth();

    return (
        <div className="page">
            <Header />
            <main className="profile">
                {user.role === 1 ? (<h1>Bienvenido Administrador</h1>) : (<h1>Bienvenido Usuario</h1>)}
                <p>Bienvenido a la página de perfil.</p>
                <p>Nombre: {user.name}</p>
                <p>Apellido: {user.lastname}</p>
                <p>Correo: {user.email}</p>
            </main>
            <Footer/>
        </div>
    )
}