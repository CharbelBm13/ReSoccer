export function addField(data,token){
    return fetch("http://192.168.0.17:3000/fields/add",{
                method : "POST",
                headers:{
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify(data)
            }).then(res => {
            if (!res.ok) {
                alert("Error añadiendo el campo");
                throw new Error("Error añadiendo el campo"); //controlar que realmente opueda hacerse bien el reistro en el backend antes de que se haga el alert de exito y te lleve al inicio
            }
                return res.json();
            })

        }