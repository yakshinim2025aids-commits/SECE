const jwt=require('jsonwebtoken')
const protect=(req,res,next)=>{
    try{
        const token=req.cookies.token;
        if(!token){
            return res.status(400).json({msg:"please login"})
        }
        const decoded=jwt.verify(token,process.env.JWT_SECRET)
        req.user=decoded;
        console.log(decoded);
        
        next();
    }catch(error){
        res.status(401).json({msg:"Invalid Token"})
    }
}
module.exports={protect}