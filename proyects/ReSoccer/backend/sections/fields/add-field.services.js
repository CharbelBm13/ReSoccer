import db from "../../config/db.js";

export  function addField(data) {
    const {
        name,
        location,
        price,
        players,
        field_type,
        img_url,
        hora_ini,
        hora_fin,
        user_id,
        description
    } = data;
    const sql = `
        INSERT INTO campos ( name, location, price, players, field_type, img_url, hora_ini, hora_fin, user_id, description)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;
    
    return new Promise((resolve, reject) => {
        db.query(sql, [name, location, price, players, field_type, img_url, hora_ini, hora_fin, user_id, description], (err, results) => {
            if (err) {
                console.log("ERROR QUERY:", err);
                reject(err);
            }
            resolve(results);
        });   
    });  

}
