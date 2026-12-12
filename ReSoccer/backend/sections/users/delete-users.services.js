import db from "../../config/db.js";


export async function deleteUser(id){

        const sql = `Delete FROM users WHERE user_id = ? `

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
