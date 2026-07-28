
export const obtenerReservas = () => {
    return fetch("http://localhost:3000/reserves")
        .then(res => res.json())
        .then(data => {
            return data;
        })
}