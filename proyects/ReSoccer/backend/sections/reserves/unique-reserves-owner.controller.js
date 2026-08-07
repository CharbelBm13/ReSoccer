import { uniqueReservesOwner } from "./unique-reserves-owner.services.js";

export function uniqueReservesOwnerController(req, res) {
    console.log("Entró al controlador");
    const ownerId = req.user.user_id;

    uniqueReservesOwner(ownerId)
        .then(results => res.json(results))
        .catch(err => res.status(500).json(err));

}