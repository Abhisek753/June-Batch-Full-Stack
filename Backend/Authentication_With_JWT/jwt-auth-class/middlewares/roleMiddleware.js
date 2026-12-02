
module.exports=function roleAllowed(...allowRoles){

    return (req,res,next)=>{
        const user=req.user;
        console.log(user);
         if(!user){
        return res.status(400).json({message:"No user role found, Access denied"});
    }
    if(!allowRoles.includes(user.role)){
        return res.status(403).json({message:"don't have permission"});
    }
    next()
    }
   

}