

export const getImages = () => {
    return fetch("http://192.168.0.22:3000/images")
        .then(res => res.json())
        .then(data => {
            return data;
        })
}