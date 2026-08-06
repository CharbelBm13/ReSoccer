
export const obtenerReservas = () => {
    return fetch("http://192.168.0.22:3000/reserves")
        .then(res => res.json())
        .then(data => {
            return data;
        })
}