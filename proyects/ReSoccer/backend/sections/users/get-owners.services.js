import db from "../../config/db.js";


const sql = "SELECT * FROM users where role = 2";

export function getOwners(){
    return new Promise((resolve, reject) => {
        db.query(sql, (err, results) => {
            if (err) {
                console.log("ERROR QUERY:", err);
                reject(err);
            }
            resolve(results);
        }
        );
    });
}