


export function loguear(data) {

    return fetch("http://localhost:3000/auth/login",{
            method : "POST",
            headers:{   
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        })
        .then(res => {
        if (!res.ok) {
            throw new Error("Credenciales incorrectas");
        }

        return res.json();
    })
 
}