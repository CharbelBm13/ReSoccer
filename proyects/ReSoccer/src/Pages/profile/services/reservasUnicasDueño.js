
export const reservasUnicasDueño = (token) => {
    return fetch("http://192.168.0.83:3000/reserves/owner",{
        headers: {
             "Authorization": `Bearer ${token}`
        }
    })
        .then(res => res.json())
        .then(data => {
            return data;
        })
}