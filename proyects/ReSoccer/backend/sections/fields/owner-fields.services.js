import db from "../../config/db.js";

export function getOwnerFields(id){

    const sql = "SELECT * FROM campos where user_id = ?";

    return new Promise((resolve, reject) => {
        db.query(sql, [id], (err, results) => {
            if (err) {
                console.log("ERROR QUERY:", err);
                reject(err);
            }
            resolve(results);
        }
        );
    });
}