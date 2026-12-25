import jwt from "jsonwebtoken";

export const TOKEN_LIFETIME = "7d";

export const verify=async(req,res,next)=>{
try{
    let token=req.header("Authorization");

    if(!token){
        return res.status(403).send("Access Denied");
    }
    if(token.startsWith("Bearer ")){
        token=token.slice(7,token.length).trimLeft();
    }
    // maxAge also rejects old tokens that were issued without an expiry
    const verified=jwt.verify(token, process.env.JWT_KEY, { maxAge: TOKEN_LIFETIME });
    req.user=verified;
    
    next();
}
catch(err){
    // Bad or expired tokens are 401; anything else is a server problem
    const status = err instanceof jwt.JsonWebTokenError ? 401 : 500;
    res.status(status).json({error:err.message});

}
}


