import db from "../../config/db.js";


export async function uniqueReserves(id){

        const sql = `SELECT * FROM reservas WHERE user_id = ? `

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
