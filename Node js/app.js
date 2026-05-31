const http=require('http')
const fs=require('fs')
const requestHandler=require('./parsingreq')
const server=http.createServer(requestHandler)
const PORT=3000;
server.listen(PORT,()=>{
    console.log(`Server listening at port ${PORT}`)
})