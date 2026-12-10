
export const obtenerReservas = () => {
    return fetch("http://192.168.0.83:3000/reserves")
        .then(res => res.json())
        .then(data => {
            return data;
        })
}