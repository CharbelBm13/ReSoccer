

export function eliminarUsuario(id,token ){

  
            return fetch(`http://192.168.0.22:3000/users/${id}`,{
                method : "DELETE",
                headers:{
                    "Content-Type": "application/json",
                     "Authorization": `Bearer ${token}` // se hace uso del token por tema de seguridad y para asegurarse de que solo el admin es capaz de genera dicha consulta o recibir dichos datos.
                },
            }).then(res => {
            if (!res.ok) {
                throw new Error("Error eliminando al usuario"); //controlar que realmente opueda hacerse bien el reistro en el backend antes de que se haga el alert de exito y te lleve al inicio
            }
                return res.json();
            })

}