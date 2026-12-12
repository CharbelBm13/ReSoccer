import db from "../../config/db.js";


export async function uniqueReservesOwner(id){

        const sql = `SELECT reservas.* 
        from reservas
        JOIN campos ON reservas.field_id = campos.field_id
        WHERE campos.user_id = ?`;
      

            return new Promise((resolve, reject) => {

                    console.log("Owner ID:", id);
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
