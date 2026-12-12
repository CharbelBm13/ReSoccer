

export function insertar({ repass, ...data }){

    if (data.pass !== repass) {
        console.log("No coinciden");
        return;
    }

            return fetch(`${import.meta.env.VITE_API_URL}/auth/register`,{
                method : "POST",
                headers:{
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(data)
            }).then(res => {
            if (!res.ok) {
                alert("Error registrando usuario o usuario ya registrado");
                throw new Error("Error registrando usuario"); //controlar que realmente opueda hacerse bien el reistro en el backend antes de que se haga el alert de exito y te lleve al inicio
            }
                return res.json();
            })

}

        