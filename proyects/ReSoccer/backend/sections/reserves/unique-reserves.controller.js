import {uniqueReserves} from "./unique-reserves.services.js";

export function uniqueReservesController(req, res) {
    const { id } = req.params;
    uniqueReserves(id)
        .then(results => res.json(results))
        .catch(err => res.status(500).json(err));
} 