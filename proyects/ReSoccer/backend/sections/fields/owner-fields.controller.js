import { getOwnerFields } from "./owner-fields.services.js";

export function getOwnerFieldsController(req, res) {
    const ownerId = req.user.user_id;

    getOwnerFields(ownerId)
        .then(results => res.json(results))
        .catch(err => res.status(500).json(err));

}