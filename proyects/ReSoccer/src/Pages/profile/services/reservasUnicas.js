
export const reservasUnicas = (id, token) => {
    return fetch(`${import.meta.env.VITE_API_URL}/reserves/${id}`,{
        headers: {
             "Authorization": `Bearer ${token}`
        }
    })
        .then(res => res.json())
        .then(data => {
            return data;
        })
}