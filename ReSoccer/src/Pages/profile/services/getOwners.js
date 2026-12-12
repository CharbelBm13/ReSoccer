
export function getOwners(token) {
    return fetch(`${import.meta.env.VITE_API_URL}/users/owners`, {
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
            return data;
        })

        
}