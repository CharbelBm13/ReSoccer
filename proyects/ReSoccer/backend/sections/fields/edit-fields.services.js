import db from "../../config/db.js";

export function editField(data,field_id) {

    const { description,
        field_type,
        hora_ini,
        hora_fin,
        price,
        img_url,
        location,
        name,
        players,
        user_id
    } = data;

    const sql = `UPDATE campos
                SET
                    description = ?,
                    field_type = ?,
                    hora_ini = ?,
                    hora_fin = ?,
                    price = ?,
                    img_url = ?,
                    location = ?,
                    name = ?,
                    players = ?,
                    user_id = ?
                WHERE field_id = ? `

    return new Promise((resolve, reject) => {
        db.query(sql, [description, field_type, hora_ini, hora_fin, price, img_url, location, name, players, user_id, field_id], 
            (err, result) => {
            if (err) {
                        console.log("ERROR QUERY:", err);
                        return reject(err);
                    }
                    resolve(result);
        });
    });


}