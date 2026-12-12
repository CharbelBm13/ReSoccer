import db from "../../config/db.js";
import bcrypt from "bcrypt";

export async function logUser(data){

    const {
        mail,
        pass
    }  = data


    const sql = `SELECT * FROM users WHERE email = ?`;

    return new Promise((resolve, reject) => {
        db.query(sql,[mail], (err, results) => {

            if (err) {

                console.log("ERROR QUERY:", err);
                reject(err);
            }

            if (results.length === 0) {
                return reject(new Error("Usuario no encontrado"));
            }

            const usuario = results[0];



            const comparedPassword = bcrypt.compareSync(pass, usuario.password);

            if (!comparedPassword) {
                return reject(new Error("Contraseña incorrecta"));
            }

            const { password, ...userWithoutPassword } = usuario;
            console.log (password); // Unicamente para que Eslint no em ponga que no esoy usando la variable password, se que es una malisima practica
            resolve(userWithoutPassword);
        }

        );
    });
}