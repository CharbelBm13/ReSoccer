export function getOwnerFields(token) {

    return fetch("http://192.168.0.17:3000/fields/owner", {
        headers: {
            "Authorization": `Bearer ${token}`
        }
    }).then(res => res.json())
        .then(data => {
            return data;
        })
        .catch(error => {
            console.error("Error fetching owner fields:", error);
            throw error;
        });


}