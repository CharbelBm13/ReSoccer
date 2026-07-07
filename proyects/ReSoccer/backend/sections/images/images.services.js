import db from "../../config/db.js";

export function getImages(){
    return new Promise((resolve, reject) => {
        db.query("SELECT * FROM images_", (err, results) => {
            if (err) {
                console.log("ERROR QUERY:", err);
                reject(err);
            }
            console.log("RESULTADOS:", results);
            resolve(results);
        }
        );
    });
}