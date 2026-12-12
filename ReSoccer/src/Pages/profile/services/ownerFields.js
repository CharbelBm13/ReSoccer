export function getOwnerFields(token) {

    return fetch(`${import.meta.env.VITE_API_URL}/fields/owner`, {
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