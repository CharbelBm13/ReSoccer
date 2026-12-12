

export const getImages = () => {
    return fetch(`${import.meta.env.VITE_API_URL}/images`)
        .then(res => res.json())
        .then(data => {
            return data;
        })
}