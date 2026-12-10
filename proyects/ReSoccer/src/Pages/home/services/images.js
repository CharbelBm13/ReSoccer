

export const getImages = () => {
    return fetch("http://192.168.0.83:3000/images")
        .then(res => res.json())
        .then(data => {
            return data;
        })
}