import { useAuth } from "../../../Context/useAuth.jsx";

export function HeaderProfile({ reservasProximas, reservasPasadas }) {
    const { user } = useAuth();
    const reservasProximasCount = reservasProximas.length;
    const reservasCount = reservasPasadas.length + reservasProximas.length;

    const initials = user.name.charAt(0).toUpperCase() + user.lastname.charAt(0).toUpperCase();

    
    return (
        <div className="header-profile">
            <div className="header-profile-information">
                <div className="header-profile-initials">
                    <h1>{initials}</h1>
                </div>
                <div className="header-profile-name">
                    <h2>{user.name} {user.lastname}</h2>
                    <p>{user.email}</p>
                </div>
                <div className="header-profile-reserves">
                    <div>
                        <h2 style={{color:'#22C55E'
                        }}>{reservasProximasCount}</h2>
                        <p>Próximas</p>
                    </div>
                    <div>
                        <h2>{reservasCount}</h2>
                        <p>Totales</p>
                    </div>
                    
                </div>    
                
            </div>
            
            
        </div>
    )

}