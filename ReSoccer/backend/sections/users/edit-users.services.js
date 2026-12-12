import db from "../../config/db.js";
import bcrypt from "bcrypt";

export async function editUser(id,data){


    const {
        role,
        nombre,
        apellido,
        mail,
        phone,
        age,
        pass
    }  = data


    if (pass){

        const hashedPassword =  await bcrypt.hash(pass, 10);

        const sql = `UPDATE users
                SET
                    role = ?,
                    name = ?,
                    lastname = ?,
                    email = ?,
                    phone = ?,
                    age = ?,
                    password = ?
                WHERE user_id = ? `

            return new Promise((resolve, reject) => {

    
                    db.query(sql,[
                        role,
                        nombre,
                        apellido,
                        mail,
                        phone,
                        age,
                        hashedPassword,
                        id
                    ], (err, results) => {
                        if (err) {
                            console.log("ERROR QUERY:", err);
                            return reject(err);
                        }
                        resolve(results);
                    }
                )}
            );
            
    }else{
        const sql = `UPDATE users
                SET
                    role = ?,
                    name = ?,
                    lastname = ?,
                    email = ?,
                    phone = ?,
                    age = ?
                WHERE user_id = ? `

                return new Promise((resolve, reject) => {

    
                    db.query(sql,[
                        role,
                        nombre,
                        apellido,
                        mail,
                        phone,
                        age,
                        id
                    ], (err, results) => {
                        if (err) {
                            console.log("ERROR QUERY:", err);
                            return reject(err);
                        }
                        resolve(results);
                    }
                )}
            );
    }


    

    
    }
