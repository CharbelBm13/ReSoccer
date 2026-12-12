
export function editField( data, token,field_id ){

  
            return fetch(`${import.meta.env.VITE_API_URL}/fields/${field_id}`,{
                method : "PUT",
                headers:{
                    "Content-Type": "application/json",
                     "Authorization": `Bearer ${token}` // se hace uso del token por tema de seguridad 
                },
                body: JSON.stringify(data)
            }).then(res => {
            if (!res.ok) {
                alert("Error editando el campo ");
                throw new Error("Error editando el campo"); //controlar que realmente opueda hacerse bien el reistro en el backend antes de que se haga el alert de exito y te lleve al inicio
            }
                return res.json();
            })

}
