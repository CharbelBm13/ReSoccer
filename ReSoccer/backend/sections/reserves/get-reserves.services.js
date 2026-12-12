import db from "../../config/db.js";

export function getReserves(){
    return new Promise((resolve, reject) => {
        db.query("SELECT * FROM reservas", (err, results) => {
            if (err) {
                console.log("ERROR QUERY:", err);
                reject(err);
            }
            resolve(results);
        }
        );
    });
}