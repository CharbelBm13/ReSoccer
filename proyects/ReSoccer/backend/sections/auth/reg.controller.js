import {regisUser} from "./reg.services.js";

export function register(req, res) {
    regisUser(req.body) //datos que manda el frontend hacia el backend,por medio de express
        .then(results => res.json(results))
        .catch(err => res.status(500).json(err));
} 