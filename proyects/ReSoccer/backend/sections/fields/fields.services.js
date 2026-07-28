import db from "../../config/db.js";

export function getFields(){
    return new Promise((resolve, reject) => {
        db.query("SELECT * FROM campos", (err, results) => {
            if (err) {
                console.log("ERROR QUERY:", err);
                reject(err);
            }
            resolve(results);
        }
        );
    });
}