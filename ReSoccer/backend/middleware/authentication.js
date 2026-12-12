import jwt from "jsonwebtoken";


export function authenticate(req, res, next) {
    // Authentication logic here
    const authHeader = req.headers.authorization;
    if (!authHeader) {
        return res.status(401).json({ message: "No Autorizado" });
    }

    const token = authHeader.split(" ")[1]; //Quita el Bearer de delante del token para solo quedarnos con la codificaciuon del toquen.

    try {
        const decodedToken = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decodedToken; // Agrega la información del usuario al objeto de solicitud para usarlos en middlewares posteriores
        next();
    } catch {
        return res.status(401).json({ message: "Token inválido" });
    }


} 