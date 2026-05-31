const express=require('express')
const path=require('path')
const userRouter=express.Router()
const rootDir=require('../utils/pathUtil')

userRouter.get("/",(req,res,next)=>{
    console.log("First dummy middleware",req.path,req.method);
    next();
})
userRouter.get("/",(req,res,next)=>{
    console.log("second dummy  middleware",req.path,req.method);
    next();
})
userRouter.get("/",(req,res,next)=>{
    console.log("Third Middleware");
    res.sendFile(path.join(rootDir,'views','express.html'))
})
userRouter.get("/contact-us",(req,res,next)=>{
    console.log("welcome to contuct-us")
    res.sendFile(path.join(rootDir,'views','contactForm.html'))
    
})

userRouter.post("/contact-us",(req,res,next)=>{
    console.log(req.body)
   res.sendFile(path.join(rootDir,'views','contact.html'))
})

module.exports=userRouter