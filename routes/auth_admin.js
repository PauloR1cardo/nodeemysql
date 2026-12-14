const express = require('express')
const authlogin = require('../controller/f_auth_admin')

const router = express.Router()
router.post("/auth/login",(req, res)=>{
    const{username, password} = req.body
    authlogin(username, password, (rescallback)=>{
        if(rescallback === 1){
        res.cookie("Isadmin", true,{ httpOnly: true })
       
        res.redirect("/admin")}
        else{
            res.cookie("Isadmin", false, { httpOnly: true })
            res.redirect("login/status/falha")
        }
    })

})

module.exports = router