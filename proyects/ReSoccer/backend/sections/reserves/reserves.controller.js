import {createReserve} from "./reserves.services.js";

export function reserveController (req, res) {


    const data = {
        ...req.body,
        user_id: req.user.user_id,
        email: req.user.email
    };

    createReserve(data)
        .then(results => res.json(results))
        .catch(err => {
            if (err.code === "ER_DUP_ENTRY") {
                return res.status(409).json({
                    message: "Otro usuario acaba de reservar este horario."
                });
            }

            return res.status(500).json({
                message: "Error al realizar la reserva."
            });
        });
} 