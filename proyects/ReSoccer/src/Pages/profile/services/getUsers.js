
export function getUsers(token) {
    return fetch("http://192.168.0.17:3000/users", {
        headers: {
            "Authorization": `Bearer ${token}` // se hace uso del token por tema de seguridad y para asegurarse de que solo el admin es capaz de genera dicha consulta o recibir dichos datos.
        }
    })
        .then(res => {
            if (res.status === 401) {
                // Unauthorized - reject so caller can handle (e.g., logout)
                return Promise.reject(new Error('Unauthorized'));
            }
            return res.json();
        })
        .then(data => {
            console.log("DATA:", data);
            return data;
        })

        
}