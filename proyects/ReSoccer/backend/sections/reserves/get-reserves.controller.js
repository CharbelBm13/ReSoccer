import {getReserves} from "./get-reserves.services.js";

export function getReservesController(req, res) {
    getReserves()
        .then(results => res.json(results))
        .catch(err => res.status(500).json(err));
} 