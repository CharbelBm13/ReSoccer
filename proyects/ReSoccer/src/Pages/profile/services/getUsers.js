
export function getUsers(token) {
    return fetch("http://localhost:3000/users", {
        headers: {
            "Authorization": `Bearer ${token}` // se hace uso del token por tema de seguridad y para asegurarse de que solo el admin es capaz de genera dicha consulta o recibir dichos datos.
        }
    })
        .then(res => res.json())
        .then(data => {
            console.log("DATA:", data);
            return data;
        })
}