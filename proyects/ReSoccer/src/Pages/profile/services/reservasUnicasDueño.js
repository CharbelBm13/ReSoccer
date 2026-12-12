
export const reservasUnicasDueño = (token) => {
    return fetch(`${import.meta.env.VITE_API_URL}/reserves/owner`,{
        headers: {
             "Authorization": `Bearer ${token}`
        }
    })
        .then(res => res.json())
        .then(data => {
            return data;
        })
}