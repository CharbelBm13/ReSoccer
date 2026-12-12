export function checkAdmin(req, res, next){

    if(req.user.role !== 1){
        return res.status(401).json({message: "No es Admin"});
    }

    next();

}