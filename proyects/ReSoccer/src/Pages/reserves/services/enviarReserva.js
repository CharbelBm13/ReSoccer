

export function enviarReserva(reserva,token){

  
            return fetch(`http://192.168.0.17:3000/reserves`,{
                method : "POST",
                headers:{
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify(reserva)
            }).then(res => {
                if (!res.ok) {
                    throw new Error("Error enviando la reserva"); //controlar que realmente opueda hacerse bien el reistro en el backend antes de que se haga el alert de exito y te lleve al inicio
                }
                return res.json();
            })

}