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
            console.log(err);
            res.status(500).json({
                message: err.message
            });
        });
} 