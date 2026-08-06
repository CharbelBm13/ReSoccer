
export const getFields = () => {
    return fetch("http://192.168.0.22:3000/fields")
        .then(res => res.json())
        .then(data => {
            return data;
        })
}