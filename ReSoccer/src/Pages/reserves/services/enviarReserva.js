

export function enviarReserva(reserva,token){

  
            return fetch(`${import.meta.env.VITE_API_URL}/reserves`,{
                method : "POST",
                headers:{
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify(reserva)
            }).then(res => {

                if (res.status === 409) {
                    throw new Error("Otro usuario acaba de reservar este horario.");
                }
                if (!res.ok) {
                    throw new Error("Error enviando la reserva"); //controlar que realmente opueda hacerse bien el reistro en el backend antes de que se haga el alert de exito y te lleve al inicio
                }
                return res.json();
            })

}