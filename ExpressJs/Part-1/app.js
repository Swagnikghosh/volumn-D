//core modules
//const http=require('http')


//External Module
const express=require('express')
const bodyParser=require('body-parser')
const userRouter=require('./routes/userRouter')
const app=express();
const rootDir=require('./utils/pathUtil.js')
const path=require('path')
//const server=http.createServer(app)
const PORT=3000


app.use(userRouter)



app.use(bodyParser.urlencoded())

app.use((req,res,next)=>{
    res.status(404).sendFile(rootDir,views,'404.html')
})


app.listen(PORT,()=>{
    console.log(`Server running at port= ${PORT}`)
})
