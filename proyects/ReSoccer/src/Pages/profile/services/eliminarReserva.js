
export function eliminarReserva(id ){

  
            return fetch(`${import.meta.env.VITE_API_URL}/reserves/${id}`,{
                method : "DELETE",    
            }).then(res => {
            if (!res.ok) {
                throw new Error("Error eliminando la reserva"); //controlar que realmente opueda hacerse bien el reistro en el backend antes de que se haga el alert de exito y te lleve al inicio
            }
                return res.json();
            })

}