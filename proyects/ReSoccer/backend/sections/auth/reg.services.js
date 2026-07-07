import db from "../../config/db.js";
import bcrypt from "bcrypt";

export async function regisUser(data){


    const {
        nombre,
        apellido,
        mail,
        phone,
        age,
        pass
    }  = data

    const hashedPassword =  await bcrypt.hash(pass, 10);

    const sql = `INSERT INTO users( name, lastname, email, phone, age, password) 
    VALUES (?,?,?,?,?,?) `

    return new Promise((resolve, reject) => {
        db.query(sql,[
            nombre,
            apellido,
            mail,
            phone,
            age,
            hashedPassword
        ], (err, results) => {
            if (err) {
                console.log("ERROR QUERY:", err);
                reject(err);
            }
            resolve(results);
        }
        );
    });
}