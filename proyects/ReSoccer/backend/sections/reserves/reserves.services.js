import db from "../../config/db.js";

export async function createReserve(data){


    const {
        field_id,
        user_id,
        date,
        hour
    }  = data


    const sql = `INSERT INTO reservas( field_id, user_id, date, hour) 
    VALUES (?,?,?,?) `


    return new Promise((resolve, reject) => {
        console.log(field_id, user_id, date, hour);
        db.query(sql,[
            field_id,
            user_id,
            date,
            hour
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