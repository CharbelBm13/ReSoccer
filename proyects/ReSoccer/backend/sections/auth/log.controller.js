import {logUser} from "./log.services.js";
import jwt from "jsonwebtoken";


export function login(req, res) {

    const SECRET = process.env.JWT_SECRET;

    logUser(req.body) //datos que manda el frontend hacia el backend,por medio de express
        .then(results => 
        {
            const token = 
            jwt.sign({ id: results.id, 
                email: results.email, 
                role: results.role }
                , SECRET, { expiresIn: "1h" });


            res.json({ token, user: results })})

        .catch(err => {
        console.error(err);

        res.status(401).json({
            error: err.message
        });
    });
} 