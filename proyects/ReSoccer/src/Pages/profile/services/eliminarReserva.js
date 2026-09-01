
export function eliminarReserva(id ){

  
            return fetch(`http://192.168.0.17:3000/reserves/${id}`,{
                method : "DELETE",    
            }).then(res => {
            if (!res.ok) {
                throw new Error("Error eliminando la reserva"); //controlar que realmente opueda hacerse bien el reistro en el backend antes de que se haga el alert de exito y te lleve al inicio
            }
                return res.json();
            })

}