import {editUser} from "./edit-users.services.js";

export function editUsersController(req, res) {

    const { id } = req.params;

    editUser(id, req.body)
        .then(results => res.json(results))
        .catch(err => res.status(500).json({
            message: err.message
        }));
} 