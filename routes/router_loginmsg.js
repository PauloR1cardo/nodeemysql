const express= require('express')
const app = express()
const router = express.Router()
router.get("/auth/login/status/:status",(req,res)=>{
    res.render("login", { status: req.params.status });

})
module.exports=router