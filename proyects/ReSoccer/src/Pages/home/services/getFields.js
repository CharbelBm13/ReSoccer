
export const getFields = () => {
    return fetch(`${import.meta.env.VITE_API_URL}/fields`)
        .then(res => res.json())
        .then(data => {
            return data;
        })
}