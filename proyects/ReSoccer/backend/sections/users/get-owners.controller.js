import {getOwners} from "./get-owners.services.js";

export function getOwnersController(req, res) {
    getOwners()
        .then(results => res.json(results))
        .catch(err => res.status(500).json(err));
} 