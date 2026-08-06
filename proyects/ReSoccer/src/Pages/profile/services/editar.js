

export function editar(id, data, token ){

  
            return fetch(`http://192.168.0.22:3000/users/${id}`,{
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

        