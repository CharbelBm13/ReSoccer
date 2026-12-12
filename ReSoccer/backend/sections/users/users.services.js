import db from "../../config/db.js";

export function getUsers(){
    return new Promise((resolve, reject) => {
        db.query("SELECT * FROM users", (err, results) => {
            if (err) {
                console.log("ERROR QUERY:", err);
                reject(err);
            }
            resolve(results);
        }
        );
    });
}