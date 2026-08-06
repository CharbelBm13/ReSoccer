import { deleteReserve } from "./delete-reserve.services.js";

export function deleteReserveController(req, res) {
    const { id } = req.params;

    deleteReserve(id)
        .then(results => res.json(results))
        .catch(err => res.status(500).json({
            message: err.message
        }));
}