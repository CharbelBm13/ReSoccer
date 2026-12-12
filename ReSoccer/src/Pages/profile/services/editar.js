

export function editar(id, data, token ){

  
            return fetch(`${import.meta.env.VITE_API_URL}/users/${id}`,{
                method : "PUT",
                headers:{
                    "Content-Type": "application/json",
                     "Authorization": `Bearer ${token}` // se hace uso del token por tema de seguridad y para asegurarse de que solo el admin es capaz de genera dicha consulta o recibir dichos datos.
                },
                body: JSON.stringify(data)
            }).then(res => {
            if (!res.ok) {
                alert("Error editando al usuario ");
                throw new Error("Error editando al usuario"); //controlar que realmente opueda hacerse bien el reistro en el backend antes de que se haga el alert de exito y te lleve al inicio
            }
                return res.json();
            })

}

        