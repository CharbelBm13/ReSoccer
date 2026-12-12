import {getUsers} from "./users.services.js";

export function getUsersController(req, res) {
    getUsers()
        .then(results => res.json(results))
        .catch(err => res.status(500).json(err));
} 