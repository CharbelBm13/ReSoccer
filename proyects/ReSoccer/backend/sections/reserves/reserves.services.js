import db from "../../config/db.js";
import sendEmail from "../../email_services.js";

export async function createReserve(data) {

    const {
        field_id,
        user_id,
        date,
        hour,
        email
    } = data;

    const sql = `INSERT INTO reservas (field_id, user_id, date, hour)
                 VALUES (?, ?, ?, ?)`;

    const OwnerSql = `SELECT users.email FROM users 
                      INNER JOIN campos ON users.user_id = campos.user_id 
                      WHERE campos.field_id = ?`;

    return new Promise((resolve, reject) => {
        db.query(sql, [
            field_id,
            user_id,
            date,
            hour
        ], (err, results) => {

            if (err) {
                console.log("ERROR QUERY:", err);
                return reject(err);
            }

            db.query(OwnerSql, [field_id], async (err, ownerResults) => {

                if (err) {
                    console.log("ERROR QUERY:", err);
                    return resolve(results);
                }

                try {
                    const ownerEmail = ownerResults[0].email;

                    await sendEmail(
                        email,
                        "Reserva confirmada",
                        `Su reserva para el campo con ID ${field_id} el día ${date} a las ${hour} ha sido confirmada.`
                    );

                    await sendEmail(
                        ownerEmail,
                        "Nueva reserva",
                        `Se ha realizado una nueva reserva para el campo con ID ${field_id} el día ${date} a las ${hour}.
                        Reserva realizada por el usuario con email ${email}.`
                    );

                } catch (error) {
                    console.log("ERROR SENDING EMAIL:", error);
                }

                resolve(results);
            });
        });
    });
}