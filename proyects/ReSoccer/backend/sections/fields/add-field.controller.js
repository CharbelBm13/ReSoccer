import {addField} from "./add-field.services.js";

export function addFieldController(req, res) {
    console.log("BODY RECIBIDO:", req.body);
    addField(req.body) //datos que manda el frontend hacia el backend,por medio de express
        .then(results => res.json(results))
        .catch(err => res.status(500).json(err));
} 