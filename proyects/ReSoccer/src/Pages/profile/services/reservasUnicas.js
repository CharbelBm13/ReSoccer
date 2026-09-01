
export const reservasUnicas = (id, token) => {
    return fetch(`http://192.168.0.17:3000/reserves/${id}`,{
        headers: {
             "Authorization": `Bearer ${token}`
        }
    })
        .then(res => res.json())
        .then(data => {
            return data;
        })
}