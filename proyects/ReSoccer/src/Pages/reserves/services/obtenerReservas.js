
export const obtenerReservas = () => {
    return fetch(`${import.meta.env.VITE_API_URL}/reserves`)
        .then(res => res.json())
        .then(data => {
            return data;
        })
}