
export const getFields = () => {
    return fetch("http://localhost:3000/fields")
        .then(res => res.json())
        .then(data => {
            return data;
        })
}