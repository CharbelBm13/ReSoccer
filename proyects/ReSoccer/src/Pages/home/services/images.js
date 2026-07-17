

export const getImages = () => {
    return fetch("http://localhost:3000/images")
        .then(res => res.json())
        .then(data => {
            return data;
        })
}