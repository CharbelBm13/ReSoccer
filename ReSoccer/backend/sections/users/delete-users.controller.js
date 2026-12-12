import {deleteUser} from "./delete-users.services.js";

export function deleteUsersController(req, res) {

    const { id } = req.params;

    deleteUser(id)
        .then(results => res.json(results))
        .catch(err => res.status(500).json({
            message: err.message
        }));
} 