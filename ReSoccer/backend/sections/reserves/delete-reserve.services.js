import db from "../../config/db.js";

export async function deleteReserve(id){

        const sql = `Delete FROM reservas WHERE reserve_id = ? `
            return new Promise((resolve, reject) => {
                    db.query(sql,[id], 
                        (err, results) => {
                        if (err) {
                            console.log("ERROR QUERY:", err);
                            return reject(err);
                        }
                        resolve(results);
                    }
                )}
            );
}