import { editField } from "./edit-fields.services.js";

export function editFieldController(req, res) {
    const field_id = req.params.field_id;

    editField(req.body, field_id)
        .then(result => {
            res.status(200).json(result);
        })
        .catch(err => {
            res.status(500).json({ error: err.message });
        });
}