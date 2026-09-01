
export const getFields = () => {
    return fetch("http://192.168.0.17:3000/fields")
        .then(res => res.json())
        .then(data => {
            return data;
        })
}