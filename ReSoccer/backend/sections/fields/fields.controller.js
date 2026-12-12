import {getFields} from "./fields.services.js";

export function getFieldsController(req, res) {
    getFields()
        .then(results => res.json(results))
        .catch(err => res.status(500).json(err));
} 